"""Render the frozen study's accepted first/final proposals through the production AI Lab."""
import argparse
import hashlib
import json
import random
from collections import defaultdict
from pathlib import Path
from playwright.sync_api import sync_playwright

parser = argparse.ArgumentParser()
parser.add_argument("--base-url", default="http://127.0.0.1:3106")
parser.add_argument("--output", default="test-results/nextstage-phase4")
args = parser.parse_args()
out = Path(args.output)
protocol = json.loads(Path("docs/design-system/phase4/protocol.json").read_text())
tasks = {task["id"]: task for task in protocol["tasks"]}
runs = [run for run in json.loads((out / "runs.json").read_text()) if not run["pilot"] and not run.get("excluded")]
axe = sorted(Path("node_modules/.pnpm").glob("axe-core@*/node_modules/axe-core/axe.min.js"))[-1]
screens = out / "rendered"
screens.mkdir(exist_ok=True)
documents = {}
references = defaultdict(list)
final_hashes = set()
def digest(doc):
    return hashlib.sha256(json.dumps(doc, sort_keys=True, separators=(",", ":")).encode()).hexdigest()

for run in runs:
    for phase, round in [("first", run["rounds"][0]), ("final", run["rounds"][-1])]:
        if round["validation"]["ok"]:
            doc = round["validation"]["document"]
            key = digest(doc)
            documents[key] = doc
            references[key].append({"id": run["id"], "task": run["task"], "phase": phase})
            if phase == "final":
                final_hashes.add(key)

report = {"documents": references, "checks": [], "errors": [], "violations": [], "screenshots": []}
def record(scope, name, passed):
    report["checks"].append({"scope": scope, "name": name, "pass": bool(passed)})

def node_checks(page, preview, node, scope):
    component, props = node["component"], node["props"]
    if component == "Text":
        if props.get("as") in ("h3", "h4"):
            item = preview.get_by_role("heading", name=props["text"], exact=True, level=int(props["as"][1]))
        else:
            item = preview.get_by_text(props["text"], exact=True)
        record(scope, "visible text " + props["text"], item.first.is_visible())
    elif component == "Status":
        item = preview.locator(".ns-status--" + props.get("variant", "neutral")).get_by_text(props["text"], exact=True)
        record(scope, "status " + props["text"], item.first.is_visible())
    elif component == "Button":
        item = preview.get_by_role("button", name=props["text"], exact=True).first
        record(scope, "button enabled state " + props["text"], item.is_enabled() != props.get("disabled", False))
        if not props.get("disabled", False):
            item.focus()
            page.keyboard.press("Shift+Tab")
            page.keyboard.press("Tab")
            record(scope, "button keyboard focus", item.evaluate("el=>document.activeElement===el && getComputedStyle(el).outlineStyle!=='none'"))
            page.keyboard.press("Enter")
            record(scope, "local action", preview.get_by_role("status").filter(has_text="Local preview action: " + props["text"] + ". No changes were made.").is_visible())
    elif component == "Link":
        item = preview.get_by_role("link", name=props["text"], exact=True).first
        record(scope, "link destination", item.get_attribute("href") == props["href"])
        response = page.request.get(args.base_url + props["href"])
        record(scope, "link HTTP", response.ok)
    elif component == "Textarea":
        item = preview.get_by_role("textbox", name=props["label"], exact=True).first
        item.fill("Synthetic review")
        record(scope, "textarea accessible and editable", item.input_value() == "Synthetic review")
    elif component == "Select":
        item = preview.get_by_role("combobox", name=props["label"], exact=True).first
        record(scope, "select options", item.locator("option").all_text_contents() == props["options"])
        item.select_option(label=props["options"][-1])
        record(scope, "select editable", item.locator("option:checked").inner_text() == props["options"][-1])
    for child in node.get("children", []):
        node_checks(page, preview, child, scope)

try:
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for theme in ("vancouver", "editorial", "tokyo"):
            for mode in ("light", "dark"):
                for width in (320, 1440):
                    base = theme == "vancouver" and mode == "light"
                    context = browser.new_context(viewport={"width": width, "height": 900}, reduced_motion="reduce")
                    context.add_init_script("localStorage.setItem('nextstage.preferences.v1'," + json.dumps(json.dumps({"theme": theme, "mode": mode})) + ")")
                    page = context.new_page()
                    page.on("pageerror", lambda error: report["errors"].append(str(error)))
                    page.goto(args.base_url + "/design-system/lab", wait_until="networkidle")
                    page.add_script_tag(path=str(axe))
                    preview = page.locator(".ns-preview")
                    for key, doc in documents.items():
                        if not base and key not in final_hashes:
                            continue
                        scope = f"{key}/{theme}/{mode}/{width}"
                        page.get_by_label("Composition JSON").fill(json.dumps(doc))
                        page.get_by_role("button", name="Validate and preview").click()
                        record(scope, "accepted", page.get_by_role("status").filter(has_text="Accepted ·").is_visible())
                        record(scope, "preview mode and theme", preview.evaluate("el=>getComputedStyle(el).colorScheme") == mode and page.locator("html").get_attribute("data-theme") == theme)
                        record(scope, "no horizontal page overflow", page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"))
                        record(scope, "no preview overflow", preview.evaluate("el=>el.scrollWidth <= el.clientWidth+1"))
                        shot = screens / f"{key}-{theme}-{mode}-{width}.png"
                        # Remove the sticky site header from the element crop during capture only.
                        preview.screenshot(path=str(shot), animations="disabled", style="header.sticky { position: static !important; }")
                        report["screenshots"].append(shot.name)
                        if base:
                            try:
                                node_checks(page, preview, doc["root"], scope)
                                violations = page.evaluate("""async()=> (await axe.run(document.querySelector('.ns-preview'),{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)}))""")
                                report["violations"].extend({"scope": scope, **violation} for violation in violations)
                                record(scope, "selected axe checks", not violations)
                            except Exception as exc:
                                report["errors"].append({"scope": scope, "error": str(exc)})
                    context.close()
                    (out / "browser-report.json").write_text(json.dumps(report, indent=2))
                    print(theme, mode, width, "checks", len(report["checks"]), flush=True)
        browser.close()
finally:
    (out / "browser-report.json").write_text(json.dumps(report, indent=2))

# Only anonymous randomly ordered IDs, task briefs and composition screenshots appear in the review pack.
review = out / "review"
review.mkdir(exist_ok=True)
selected = [(key, ref) for key, refs in references.items() for ref in refs if ref["phase"] == "final"]
random.Random(protocol["randomSeed"] + 1).shuffle(selected)
mapping = []
import html
parts = ['<!doctype html><html lang="en"><meta charset="utf-8"><title>NextStage blind review</title><style>body{font:16px system-ui;max-width:1000px;margin:2rem auto;padding:1rem;color:#182321}article{border-block-start:1px solid #8b928d;padding:1.5rem 0}img{max-width:100%;height:auto;border:1px solid #b8c3be}label{display:block;margin:.4rem 0}textarea{width:95%}@media print{article{break-inside:avoid}}</style><h1>NextStage composition review</h1><p>For each proposal, score five dimensions from 0 to 2 (0 = absent or major defect, 1 = partial or minor issue, 2 = meets criterion). Review the task and images. Submit individual scores and optional notes using the download button.</p><form>']
for i, (key, ref) in enumerate(selected, 1):
    review_id = f"R{i:02}"
    mapping.append({"reviewId": review_id, **ref, "documentHash": key})
    parts.append(f'<article><h2>{review_id} · {html.escape(tasks[ref["task"]]["title"])}</h2><p>{html.escape(tasks[ref["task"]]["brief"])}</p>')
    for width in (1440, 320):
        original = screens / f"{key}-vancouver-light-{width}.png"
        # Copy to neutral filenames, preventing condition information in image URLs.
        dest = review / f"{review_id}-{width}.png"
        dest.write_bytes(original.read_bytes())
        parts.append(f'<h3>{width}px viewport</h3><img src="{dest.name}" alt="Rendered composition {review_id} at {width}px">')
    for dimension in ("Task intent and information hierarchy", "Semantic appropriateness", "Usability of controls", "Visual consistency and readability", "Clarity of human review"):
        parts.append(f'<label>{dimension} <select name="{review_id}: {dimension}" required><option value="">Choose score</option><option>0</option><option>1</option><option>2</option></select></label>')
    parts.append(f'<label>Notes <textarea name="{review_id}: notes" rows="2"></textarea></label></article>')
parts.append('<button type="submit">Download scores as JSON</button></form><script>document.querySelector("form").addEventListener("submit",e=>{e.preventDefault();const blob=new Blob([JSON.stringify(Object.fromEntries(new FormData(e.target)),null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="nextstage-review-scores.json";a.click();URL.revokeObjectURL(a.href)})</script></html>')
(review / "index.html").write_text("".join(parts))
(out / "review-key.json").write_text(json.dumps(mapping, indent=2))
print("Documents", len(documents), "final", len(final_hashes), "screenshots", len(report["screenshots"]), "failed checks", sum(not x["pass"] for x in report["checks"]), "errors", len(report["errors"]))
