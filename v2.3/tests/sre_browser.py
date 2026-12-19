from playwright.sync_api import sync_playwright
from pathlib import Path
import argparse, os, sys, tempfile
from functools import partial
import http.server,threading
version=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(version))
from test_local import stage
parser=argparse.ArgumentParser(description="Synthetic Smart Review browser regression (requires Playwright).")
parser.add_argument("--browser",default=os.environ.get("HEMO_BROWSER",""))
parser.add_argument("--screenshots",type=Path)
args=parser.parse_args()
tmp=tempfile.TemporaryDirectory(prefix="hemo-sre-test-")
root=Path(tmp.name)
staged=stage(root/"preview")
server=http.server.ThreadingHTTPServer(("127.0.0.1",0),partial(http.server.SimpleHTTPRequestHandler,directory=str(staged)))
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f"http://127.0.0.1:{server.server_port}/"
with sync_playwright() as p:
 b=p.chromium.launch(**({"executable_path":args.browser} if args.browser else {}))
 ctx=b.new_context(viewport={"width":390,"height":844}, is_mobile=True, has_touch=True)
 page=ctx.new_page(); errors=[]
 page.on("pageerror",lambda e:errors.append(str(e)))
 page.goto(url)
 page.locator("#guestButton").click()
 page.locator("#tabSmartReview").click()
 assert page.locator("#smartReview").is_visible()
 assert page.locator("#sreCBC input").count()==9
 assert page.locator("#sreRefFields").is_hidden()
 assert page.locator("#smartReview").get_attribute("dir")=="rtl"
 assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
 assert page.locator("#sreResultsStack").is_hidden()
 if args.screenshots:
  args.screenshots.mkdir(parents=True,exist_ok=True)
  page.screenshot(path=str(args.screenshots/"sre-mobile-fa.png"),full_page=True)
 page.locator("#sreRun").click();assert "داده‌ای" in page.locator("#sreStatus").inner_text()
 # actual user edits
 for k,v in {"RBC":5,"Hb":10,"MCV":65,"MCH":20,"MCHC":32,"RDW":14,"WBC":7,"PLT":120,"Hct":32.5}.items():page.locator("#sre-"+k).fill(str(v))
 page.locator("#sreRefDetails summary").click()
 for k,lo,hi in [("Hb",12,16),("MCV",80,100),("WBC",4,11),("PLT",150,450)]:
  page.locator("#sre-"+k+"-low").fill(str(lo));page.locator("#sre-"+k+"-high").fill(str(hi))
 page.locator("#sreSaveRefs").click();page.locator("#sreRefDetails summary").click()
 page.locator("#sreUseRefs").check();page.locator("#sreContext").check()
 assert "260" in page.locator("#sreIndexList").inner_text()
 assert "81.25" in page.locator("#sreIndexList").inner_text()
 # synthetic active counts through existing cell function; same underlying session
 page.locator("#tabCounter").click()
 page.evaluate("session.counts={neut:60,lymph:35,blast:5,nrbc:2}; session.grades={micro:'2+',schisto:'1+',plt_clump:'Present'}; renderAll()")
 page.locator("#tabSmartReview").click(); assert page.locator("#sre-Hb").input_value()=="10"
 page.locator("#sreCorrection").select_option("corrected")
 page.locator("#sreRun").click()
 assert "100 / 100" in page.locator("#sreOutput").inner_text()
 assert "بلاست" in page.locator("#sreReviewList").inner_text()
 assert page.locator("#sreMake").is_disabled()
 for i in page.locator("#sreReviewList input").all():i.check()
 assert page.locator("#sreMake").is_enabled()
 page.locator("#sreMake").click(); assert "پیش‌نویس" in page.locator("#sreDraft").input_value()
 # language through existing settings, no data loss
 page.locator("#mobileSettings").click()
 page.locator("#btnLang").click()
 assert page.locator("#smartReview").get_attribute("dir")=="ltr"
 assert page.locator("#sre-Hb").input_value()=="10"
 assert "Blasts" in page.locator("#sreReviewList").inner_text()
 page.locator("#mobileSettings").click() if page.locator("#settingsMenu").is_visible() else None
 page.locator("#mobileTheme").click()
 assert page.locator("html").get_attribute("data-theme")=="light"
 if args.screenshots:page.screenshot(path=str(args.screenshots/"sre-mobile-en.png"),full_page=True)
 # changed result is invalid, values preserved
 page.locator("#sre-Hb").fill("11");assert page.locator("#sreMake").is_disabled();assert page.locator("#sreDraftWrap").is_hidden()
 # new case resets even when previous count has same identity
 page.locator("#tabCounter").click();page.on("dialog",lambda d:d.accept());page.locator("#btnReset").click();page.locator("#tabSmartReview").click()
 assert page.locator("#sre-Hb").input_value()==""
 assert not page.locator("#sreUseRefs").is_checked()
 assert "Saved interval pairs: 4" in page.locator("#sreRefCount").inner_text()
 # morphology-only sample
 page.evaluate("session.grades={target:'1+',micro:'2+'}; renderAll()");page.locator("#sreRun").click()
 assert "Morphology" in page.locator("#sreOutput").inner_text() or "Target Cell" in page.locator("#sreOutput").inner_text()
 assert "ICSH" in page.locator("#sreReviewList").inner_text()
 # account-independent storage, no entered patient CBC
 assert page.evaluate("!Object.keys(localStorage).some(k=>k.startsWith('hemocount_sre')&&JSON.stringify(localStorage[k]).includes('sampleId'))")
 # wait on service-worker activation, offline reload test
 page.evaluate("navigator.serviceWorker.ready.then(()=>true)")
 page.wait_for_function("navigator.serviceWorker.controller != null")
 ctx.set_offline(True);page.reload(wait_until="domcontentloaded");page.locator("#tabSmartReview").click()
 assert page.locator("#sreCBC input").count()==9
 assert page.locator("#sre-Hb").input_value()==""
 assert "Saved interval pairs: 4" in page.locator("#sreRefCount").inner_text()
 assert not errors, errors
 print("PASS Chromium: 390px responsive, FA/EN, dark/light, CBC limits, indices, live count integration, checklist/draft, case reset, morphology-only, offline reload; no page errors")
 b.close()
server.shutdown()
tmp.cleanup()

