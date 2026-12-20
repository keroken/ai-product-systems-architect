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
routes=["/","/design-system","/design-system/foundations","/design-system/components","/design-system/patterns","/design-system/quality","/workflow","/case-studies/company-wide-ui-platform","/case-studies/measuring-design-system-impact","/case-studies/ai-platform-observability","/case-studies/themeable-component-architecture","/case-studies","/thinking","/about"]
visual_routes={"/","/design-system/components","/design-system/patterns"}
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
                            page.add_script_tag(path=str(axe_files[-1]))
                            violation=page.evaluate("async()=> (await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)}))")
                            results["violations"].extend({"scope":tag,**v} for v in violation)
                            record(tag+" axe",not violation)
                            name=(route.strip("/").replace("/","-") or "home")+f"-{theme}-{mode}-{width}.png"
                            path=out/name
                            page.screenshot(path=str(path),full_page=True,animations="disabled")
                            results["screenshots"].append(name)
                            compare(path)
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
        context.close()
        browser.close()
except Exception as exc:
    results["errors"].append(str(exc))
finally:
    (out/"report.json").write_text(json.dumps(results,indent=2))
    print("Checks:",len(results["checks"]),"failed:",sum(not x["pass"] for x in results["checks"]),"errors:",len(results["errors"]),"screenshots:",len(results["screenshots"]))
if results["errors"] or any(not c["pass"] for c in results["checks"]):
    raise SystemExit(1)
