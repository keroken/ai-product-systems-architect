"""Run against a production server. CI captures screenshots; comparison requires approved baselines."""
import argparse
import json
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image, ImageChops

parser=argparse.ArgumentParser()
parser.add_argument("--base-url",default="http://127.0.0.1:3000")
parser.add_argument("--output",default="test-results/nextstage")
parser.add_argument("--baseline",default="tests/visual-baselines")
args=parser.parse_args()
out=Path(args.output)
out.mkdir(parents=True,exist_ok=True)
baseline=Path(args.baseline)
axe_files=sorted(Path("node_modules/.pnpm").glob("axe-core@*/node_modules/axe-core/axe.min.js"))
assert axe_files,"axe-core not found in the locked dependency tree"
results={"checks":[],"violations":[],"screenshots":[],"visualComparisons":[],"overflowDiagnostics":[],"errors":[]}
routes=["/","/design-system","/design-system/foundations","/design-system/components","/design-system/patterns","/design-system/quality","/design-system/lab","/design-system/figma","/workflow","/case-studies/company-wide-ui-platform","/case-studies/measuring-design-system-impact","/case-studies/ai-platform-observability","/case-studies/themeable-component-architecture","/case-studies/nextstage","/case-studies/forma","/case-studies","/thinking","/about"]
visual_routes={"/","/design-system/components","/design-system/patterns","/design-system/lab","/design-system/figma","/case-studies/nextstage","/case-studies/forma"}
lab_route="/design-system/lab"
def record(name,condition):
    results["checks"].append({"name":name,"pass":bool(condition)})
def check_overflow(page,tag):
    layout=page.evaluate("""() => {
        const width=innerWidth, scrollWidth=document.documentElement.scrollWidth;
        const elements=scrollWidth > width+1 ? Array.from(document.querySelectorAll('body *')).flatMap(el=>{
            const rect=el.getBoundingClientRect();
            const contentOverflow=el.clientWidth>0 && el.scrollWidth>el.clientWidth+1;
            if((rect.right<=width+1 && !contentOverflow) || el.closest('.overflow-x-auto')) return [];
            return [{tag:el.tagName, className:el.getAttribute('class'), right:Math.round(rect.right), width:Math.round(rect.width), scrollWidth:el.scrollWidth, clientWidth:el.clientWidth, text:el.textContent.trim().slice(0,120)}];
        }).slice(0,20) : [];
        return {width,scrollWidth,elements};
    }""")
    passed=layout["scrollWidth"]<=layout["width"]+1
    record(tag,passed)
    if not passed:
        results["overflowDiagnostics"].append({"scope":tag,**layout})
def compare(path):
    other=baseline/path.name
    if not other.exists():
        results["visualComparisons"].append({"file":path.name,"status":"baseline pending"})
        return
    a,b=Image.open(path).convert("RGB"),Image.open(other).convert("RGB")
    if a.size!=b.size:
        results["visualComparisons"].append({"file":path.name,"status":"size mismatch"})
        record("visual "+path.name,False)
        return
    pixels=sum(1 for rgb in ImageChops.difference(a,b).getdata() if max(rgb)>12)
    ratio=pixels/(a.width*a.height)
    results["visualComparisons"].append({"file":path.name,"changedPixelRatio":ratio,"status":"pass" if ratio<=.002 else "fail"})
    record("visual "+path.name,ratio<=.002)
def check_axe(page,tag):
    page.add_script_tag(path=str(axe_files[-1]))
    violation=page.evaluate("async()=> (await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)}))")
    results["violations"].extend({"scope":tag,**v} for v in violation)
    record(tag+" axe",not violation)

def check_lab(page,tag):
    editor=page.get_by_label("Composition JSON")
    fixture=page.get_by_label("Example",exact=True)
    validate=page.get_by_role("button",name="Validate and preview")
    preview=page.locator(".ns-preview")
    record(tag+" initial accepted",page.get_by_role("status").filter(has_text="Accepted · 10 nodes").is_visible())
    record(tag+" preview mode",preview.evaluate("el=>getComputedStyle(el).colorScheme")==page.evaluate("getComputedStyle(document.documentElement).colorScheme"))
    fixture.select_option("invalid")
    record(tag+" invalid composition withheld",page.get_by_text("Rejected · 4 reported issues").is_visible() and page.get_by_text("Preview withheld until the current document passes validation.").is_visible())
    check_overflow(page,tag+" rejected no page overflow")
    check_axe(page,tag+" rejected")
    fixture.select_option("draft")
    record(tag+" seeded failure withheld",page.get_by_role("status").filter(has_text="Rejected · 2 reported issues").is_visible())
    corrected=Path("public/nextstage/evidence/agent-corrected.json").read_text()
    editor.fill(corrected)
    record(tag+" edited draft hides preview",page.get_by_text("Edited · validate to update").is_visible() and not preview.get_by_role("button").count())
    validate.focus()
    page.keyboard.press("Enter")
    record(tag+" corrected composition renders",page.get_by_role("status").filter(has_text="Accepted · 7 nodes").is_visible() and preview.get_by_role("button",name="Request human review").is_visible())
    action=preview.get_by_role("button",name="Request human review")
    action.focus()
    record(tag+" keyboard focus visible",action.evaluate("el=>getComputedStyle(el).outlineStyle")!="none")
    page.keyboard.press("Enter")
    record(tag+" review action is local",preview.get_by_role("status").filter(has_text="Local preview action: Request human review. No changes were made.").is_visible())
    check_axe(page,tag+" corrected")
    check_overflow(page,tag+" corrected no page overflow")
    editor.fill("{")
    validate.click()
    record(tag+" malformed JSON rejected",page.get_by_text("Enter valid JSON.").is_visible() and not preview.get_by_role("button").count())
    fixture.select_option("valid")
    page.get_by_label("Review notes").fill("Synthetic review note")
    page.get_by_label("Review priority").select_option("High")
    record(tag+" preview controls usable",page.get_by_label("Review notes").input_value()=="Synthetic review note" and page.get_by_label("Review priority").input_value()=="High")
    # Long allowlisted text and select options must fit narrow viewports.
    document=json.loads(Path("public/nextstage/examples/ui-health-valid.json").read_text())
    document["root"]["children"][0]["props"]["text"]="X"*240
    card=document["root"]["children"][1]["children"]
    card[0]["props"]["text"]="Y"*240
    card[3]["props"]["options"]=["Z"*240,"Normal"]
    card[5]["props"]["text"]="W"*240
    editor.fill(json.dumps(document))
    validate.click()
    record(tag+" bounded long text accepted",page.get_by_role("status").filter(has_text="Accepted · 10 nodes").is_visible())
    check_overflow(page,tag+" long text no page overflow")
    page.get_by_role("button",name="Reset example").click()
    record(tag+" reset restores fixture",json.loads(editor.input_value())==json.loads(Path("public/nextstage/examples/ui-health-valid.json").read_text()))
    fixture.select_option("codex")
    record(tag+" real Codex proposal renders",preview.get_by_role("heading",name="Weekly roster needs review").is_visible() and preview.get_by_role("button",name="Review roster").is_visible())
    page.get_by_label("Review note",exact=True).fill("Synthetic coordinator note")
    record(tag+" real proposal note usable",page.get_by_label("Review note",exact=True).input_value()=="Synthetic coordinator note")
    preview.get_by_role("button",name="Review roster").click()
    record(tag+" real proposal local action",preview.get_by_role("status").filter(has_text="Local preview action: Review roster. No changes were made.").is_visible())
    check_axe(page,tag+" real Codex proposal")
    check_overflow(page,tag+" real Codex proposal no overflow")
try:
    with sync_playwright() as p:
        kwargs={"executable_path":os.environ["CHROMIUM_EXECUTABLE"]} if os.environ.get("CHROMIUM_EXECUTABLE") else {}
        browser=p.chromium.launch(**kwargs)
        # Scope: every public content route at narrow and desktop sizes in both theme modes.
        for theme in json.loads(Path("src/design-system/tokens/source.json").read_text())["themes"]:
            for mode in ("light","dark"):
                for width in (320,1440):
                    context=browser.new_context(viewport={"width":width,"height":900},color_scheme="light",reduced_motion="reduce")
                    context.add_init_script("localStorage.setItem('nextstage.preferences.v1',"+json.dumps(json.dumps({"theme":theme,"mode":mode}))+")")
                    page=context.new_page()
                    page.on("pageerror",lambda error:results["errors"].append(str(error)))
                    for route in routes:
                        response=page.goto(args.base_url+route,wait_until="networkidle")
                        tag=f"{theme}/{mode}/{width}{route}"
                        record(tag+" HTTP",response is not None and response.ok)
                        record(tag+" theme",page.locator("html").get_attribute("data-theme")==theme and page.locator("html").get_attribute("data-mode")==mode)
                        record(tag+" resolved mode",page.evaluate("getComputedStyle(document.documentElement).colorScheme")==mode)
                        check_overflow(page,tag+" no page overflow")
                        if route == "/":
                            record(tag+" responsive primary navigation",page.get_by_role("navigation",name="Primary navigation",exact=True).is_visible()==(width==1440))
                            record(tag+" brand and controls do not overlap",page.evaluate("""() => {
                                const brand=document.querySelector('.ns-brand span');
                                const adjacent=innerWidth<1280 ? document.querySelector('.ns-theme-menu summary') : document.querySelector('nav[aria-label="Primary navigation"]');
                                const range=document.createRange();
                                range.selectNodeContents(brand);
                                return Array.from(range.getClientRects()).every(rect=>rect.right <= adjacent.getBoundingClientRect().left-2);
                            }"""))
                        if route == "/design-system/components":
                            page.get_by_label("Preview theme").select_option(theme)
                            page.get_by_label("Preview appearance").select_option(mode)
                            previews=page.locator(".ns-preview")
                            record(tag+" specimen appearance",previews.count()==8 and previews.evaluate_all("(els) => els.every(el => el.dataset.theme === "+json.dumps(theme)+" && getComputedStyle(el).colorScheme === "+json.dumps(mode)+")"))
                            check_overflow(page,tag+" specimen no page overflow")
                        if route in visual_routes:
                            check_axe(page,tag)
                            name=(route.strip("/").replace("/","-") or "home")+f"-{theme}-{mode}-{width}.png"
                            path=out/name
                            page.screenshot(path=str(path),full_page=True,animations="disabled")
                            results["screenshots"].append(name)
                            compare(path)
                        if route == "/case-studies/nextstage":
                            record(tag+" personal context",page.get_by_text("NextStage (personal project)",exact=True).is_visible())
                            record(tag+" canonical",page.locator('link[rel="canonical"]').get_attribute("href")=="https://kenichishinagawa.com/case-studies/nextstage")
                            record(tag+" lab link",page.get_by_role("link",name="Explore AI Lab",exact=True).get_attribute("href")==lab_route)
                            record(tag+" heading structure",page.evaluate("""() => {
                                const headings=Array.from(document.querySelectorAll('main h1,main h2,main h3,main h4,main h5,main h6')).map(h=>Number(h.tagName[1]));
                                return headings.filter(h=>h===1).length===1 && headings.every((h,i)=>i===0?h===1:h<=headings[i-1]+1);
                            }"""))
                            record(tag+" table headers fit",page.locator("#nextstage-evaluation thead th").evaluate_all("els=>els.every(el=>el.scrollWidth<=el.clientWidth+1)"))
                            record(tag+" page metadata",page.title().startswith("NextStage — Designing") and page.locator('meta[property="og:url"]').get_attribute("content")=="https://kenichishinagawa.com/case-studies/nextstage")
                            record(tag+" evidence download",page.get_by_role("link",name="Download evaluation evidence (JSON)",exact=True).get_attribute("href")=="/nextstage/evidence/phase4-evaluation.json")
                            jump=page.get_by_role("link",name="View controlled study",exact=True)
                            jump.focus()
                            page.keyboard.press("Enter")
                            record(tag+" keyboard jump to evaluation",page.url.endswith("#nextstage-evaluation") and page.locator("#nextstage-evaluation").is_visible())
                        if route == "/case-studies/forma":
                            record(tag+" personal project context",page.get_by_text("Forma (personal project)",exact=True).is_visible())
                            record(tag+" Forma canonical",page.locator('link[rel="canonical"]').get_attribute("href")=="https://kenichishinagawa.com/case-studies/forma")
                            record(tag+" scoped Figma proof",page.get_by_text("mapped Cedar Button and Select",exact=False).count()>=1)
                            record(tag+" no live AI claim",page.get_by_text("does not connect to a live Figma file or a language-model service",exact=False).is_visible())
                        if route == "/":
                            record(tag+" focused work link",page.get_by_role("link",name="View all case studies →",exact=True).get_attribute("href")=="/case-studies")
                            record(tag+" Forma project link",page.locator('a[href="/case-studies/forma"]').count()==1)
                            record(tag+" NextStage project link",page.locator('a[href="/case-studies/nextstage"]').count()==1)
                        if route == "/case-studies":
                            record(tag+" Forma in independent projects",page.get_by_role("heading",name="Experiments in design-system workflows").is_visible() and page.locator('a[href="/case-studies/forma"]').count()==1)
                        if route == "/design-system":
                            record(tag+" nextstage case study link",page.get_by_role("link",name="Read NextStage case study",exact=True).get_attribute("href")=="/case-studies/nextstage")
                        if route == lab_route:
                            check_lab(page,tag)
                        if route == "/design-system/figma":
                            preview=page.locator(".ns-preview")
                            record(tag+" validated Figma composition",preview.get_by_text("Accepted · 6 nodes").is_visible() and preview.get_by_role("heading",name="Release readiness").is_visible())
                            action=preview.get_by_role("button",name="Request review")
                            action.focus()
                            page.keyboard.press("Enter")
                            record(tag+" Figma preview local keyboard action",preview.get_by_role("status").filter(has_text="Local preview action: Request review. No changes were made.").is_visible())
                            check_overflow(page,tag+" Figma action no page overflow")
                    context.close()
        context=browser.new_context(viewport={"width":1280,"height":900},color_scheme="dark",reduced_motion="reduce")
        page=context.new_page()
        page.goto(args.base_url+"/design-system/components",wait_until="networkidle")
        page.get_by_text("Appearance",exact=True).click()
        page.get_by_label("Theme",exact=True).select_option("tokyo")
        page.get_by_label("Mode",exact=True).select_option("light")
        page.reload(wait_until="networkidle")
        record("theme preference survives reload",page.locator("html").get_attribute("data-theme")=="tokyo" and page.locator("html").get_attribute("data-mode")=="light")
        page.get_by_label("Preview theme").select_option("vancouver")
        page.get_by_label("Preview appearance").select_option("dark")
        specimen=page.locator("#contract-Button .ns-preview")
        record("preview stays scoped",specimen.get_attribute("data-theme")=="vancouver" and specimen.get_attribute("data-mode")=="dark" and page.locator("html").get_attribute("data-theme")=="tokyo")
        # Native controls are activated via keyboard, not only pointer.
        btn=page.get_by_role("button",name="Save changes")
        btn.focus()
        page.keyboard.press("Enter")
        record("keyboard action",page.get_by_text("Actions triggered: 1").is_visible())
        record("focus visible",btn.evaluate("el=>getComputedStyle(el).outlineStyle")!="none")
        page.get_by_label("Project note").fill("Review evidence")
        record("textarea interaction",page.get_by_label("Project note").input_value()=="Review evidence")
        page.goto(args.base_url+lab_route,wait_until="networkidle")
        page.get_by_text("Appearance",exact=True).click()
        page.get_by_label("Mode",exact=True).select_option("system")
        page.reload(wait_until="networkidle")
        record("lab system mode persists",page.locator("html").get_attribute("data-mode")=="system")
        record("lab system dark resolves",page.locator(".ns-preview").evaluate("el=>getComputedStyle(el).colorScheme")=="dark")
        page.emulate_media(color_scheme="light")
        record("lab system light resolves",page.locator(".ns-preview").evaluate("el=>getComputedStyle(el).colorScheme")=="light")
        context.close()
        browser.close()
except Exception as exc:
    results["errors"].append(str(exc))
finally:
    (out/"report.json").write_text(json.dumps(results,indent=2))
    print("Checks:",len(results["checks"]),"failed:",sum(not x["pass"] for x in results["checks"]),"errors:",len(results["errors"]),"screenshots:",len(results["screenshots"]))
if results["errors"] or any(not c["pass"] for c in results["checks"]):
    raise SystemExit(1)
