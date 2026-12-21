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
 page.set_default_timeout(7000)
 def new_sample():
  page.locator("#tabCounter").click()
  if page.locator("#counterPrefsToggle").get_attribute("aria-expanded")!="true":
   page.locator("#counterPrefsToggle").click()
  page.locator("#newSample").click()
  page.locator("#tabSmartReview").click()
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
 # Quick mode: suggested interpretation and range classification without entering any intervals.
 assert page.locator("#sreRefMode").input_value()=="adult"
 assert page.locator("#sreContext").is_hidden()
 for k,v in {"RBC":5.85,"Hb":9.8,"MCV":65,"MCH":17.8,"RDW":19}.items():
  page.locator("#sre-"+k).fill(str(v))
 assert page.locator('[data-pattern="overlap"]').is_visible()
 assert "↓" in page.locator("#sreRange-Hb").inner_text()
 page.locator("#sre-Hb").fill("12.8")
 assert page.locator("#sreRange-Hb").get_attribute("data-state")=="unknown"
 page.locator("#sreRefMode").select_option("female")
 assert page.locator("#sreRange-Hb").get_attribute("data-state")=="within"
 page.locator("#sreRefMode").select_option("male")
 assert page.locator("#sreRange-Hb").get_attribute("data-state")=="low"
 page.locator("#sre-Hb").fill("9.8")
 page.locator("#sreRun").click()
 for i in page.locator("#sreReviewList input").all():i.check()
 page.locator("#sreMake").click()
 quick=page.locator("#sreDraft").input_value()
 assert "Michigan Medicine" in quick and "13.5–17" in quick
 print("QUICK-DRAFT",quick)
 if args.screenshots:(args.screenshots/"SRE-QUICK.txt").write_text(quick,encoding="utf-8")
 page.locator("#sreRefDetails summary").click()
 page.locator("#sreCopyPreset").click()
 assert page.locator("#sre-Hb-low").input_value()=="13.5"
 assert page.locator("#sre-Hb-high").input_value()=="17"
 assert page.locator("#sreRefMode").input_value()=="male"
 assert page.locator("#sreDraft").input_value()==quick
 page.locator("#sreRefDetails summary").click()
 page.locator("#sreRefMode").select_option("special")
 assert page.locator("#sreDraftWrap").is_hidden()
 assert not page.locator('[data-pattern="overlap"]').is_visible()
 assert page.locator("#sreRange-Hb").get_attribute("data-state")=="unknown"
 page.locator("#sreClear").click()
 print("PASS default adult ranges, no setup, sex-aware classification, special contexts, draft provenance/invalidation")
 # actual user edits
 for k,v in {"RBC":5,"Hb":10,"MCV":65,"MCH":20,"MCHC":32,"RDW":14,"WBC":7,"PLT":120,"Hct":32.5}.items():page.locator("#sre-"+k).fill(str(v))
 page.locator("#sreRefDetails summary").click()
 for k,lo,hi in [("Hb",12,16),("MCV",80,100),("WBC",4,11),("PLT",150,450)]:
  page.locator("#sre-"+k+"-low").fill(str(lo));page.locator("#sre-"+k+"-high").fill(str(hi))
 page.locator("#sreSaveRefs").click();page.locator("#sreRefDetails summary").click()
 page.locator("#sreRefMode").select_option("custom");page.locator("#sreIndexDetails summary").first.click() if page.locator("#sreContext").is_hidden() else None
 page.locator("#sreContext").check()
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
 assert "Suggested interpretation" in page.locator("#sreDraft").input_value()
 page.locator("#mobileSettings").click() if page.locator("#settingsMenu").is_visible() else None
 page.locator("#mobileTheme").click()
 assert page.locator("html").get_attribute("data-theme")=="light"
 if args.screenshots:page.screenshot(path=str(args.screenshots/"sre-mobile-en.png"),full_page=True)
 # changed result is invalid, values preserved
 page.locator("#sre-Hb").fill("11");assert page.locator("#sreMake").is_disabled();assert page.locator("#sreDraftWrap").is_hidden()
 # WBC reset retains the CBC but invalidates the completed review.
 page.locator("#tabCounter").click();page.on("dialog",lambda d:d.accept());page.locator("#btnReset").click();page.locator("#tabSmartReview").click()
 assert page.locator("#sre-Hb").input_value()=="11"
 assert page.locator("#sreResultsStack").is_hidden()
 new_sample()
 assert page.locator("#sre-Hb").input_value()==""
 assert page.locator("#sreRefMode").input_value()=="adult"
 assert "Saved interval pairs: 4" in page.locator("#sreRefCount").text_content()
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
 assert "Saved interval pairs: 4" in page.locator("#sreRefCount").text_content()
 # Confirm default offline operation independent of custom ranges.
 assert page.locator("#sreRefMode").input_value()=="adult"
 page.locator("#sre-Hb").fill("9.8");page.locator("#sre-MCV").fill("65")
 assert page.locator('[data-pattern="micro"]').is_visible()
 page.locator("#sreClear").click()
 # Reproduce the prior SRE-001 case offline in a clean guest session.
 new_sample()
 assert page.locator("#sreInterpretation").is_hidden()
 if page.locator("#smartReview").get_attribute("dir")!="rtl":
  page.locator("#mobileSettings").click()
  page.locator("#btnLang").click()
  if page.locator("#settingsMenu").is_visible():page.locator("#mobileSettings").click()
 # Count through visible cards, without injecting state, while offline.
 page.locator("#tabCounter").click()
 for cell,n in [("neut",60),("lymph",32),("mono",6),("eos",2)]:
  for _ in range(n):page.locator(f'[data-cell-id="{cell}"]').click()
 assert page.locator("#totalLabel").inner_text()=="100 / 100"
 page.locator("#tabMorph").click()
 for term,grade in [("Target Cell","1+"),("Microcytosis","2+")]:
  page.locator("#morphSearch").fill(term)
  page.locator(".morph-row").filter(has_text=term).get_by_role("button",name=grade,exact=True).click()
 page.locator("#tabSmartReview").click()
 assert page.locator('[data-pattern="smear"]').is_visible()
 for k,v in {"RBC":5.5,"Hb":9.8,"MCV":65,"MCH":17.8,"MCHC":27.4,"RDW":19,"WBC":7,"PLT":420,"Hct":35.75}.items():
  page.locator("#sre-"+k).fill(str(v))
 page.locator("#sreRefDetails summary").click()
 for k,lo,hi in [("RBC",3.8,5.2),("MCH",27,33),("RDW",11.5,14.5),("WBC","",""),("PLT","","")]:
  page.locator("#sre-"+k+"-low").fill(str(lo))
  page.locator("#sre-"+k+"-high").fill(str(hi))
 page.locator("#sreSaveRefs").click()
 page.locator("#sreRefDetails summary").click()
 page.locator("#sreRefMode").select_option("custom")
 assert page.locator('[data-pattern="micro"]').is_visible()
 assert page.locator("#sreRange-WBC").get_attribute("data-state")=="unknown"
 page.locator("#sreIndexDetails summary").first.click() if page.locator("#sreContext").is_hidden() else None
 page.locator("#sreContext").check()
 card=page.locator('[data-pattern="overlap"]')
 assert card.is_visible() and "فقر آهن همراه" in card.inner_text()
 card.locator("summary").click()
 assert "RDWI" in card.inner_text() and "Mentzer" in card.inner_text()
 assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
 if args.screenshots:
  card.evaluate("node => node.scrollIntoView({block: 'center'})")
  card.screenshot(path=str(args.screenshots/"overlap-fa.png"))
 page.locator("#sreRun").click()
 assert page.locator("#sreMake").is_disabled()
 for item in page.locator("#sreReviewList input").all():item.check()
 page.locator("#sreMake").click()
 text=page.locator("#sreDraft").input_value()
 assert "فقر آهن همراه" in text and "HbA₂" in text and "هیپوکرومی" not in text
 assert text.count("فقر آهن همراه")==1 and "100 / 100" in text
 for fraction in ["60%","32%","6%","2%"]:assert fraction in text
 if args.screenshots:
  (args.screenshots/"SRE-001.txt").write_text(text,encoding="utf-8")
 assert text==(version/"tests"/"SRE-001.txt").read_text(encoding="utf-8").rstrip("\n")
 print("SRE-001",text)
 page.locator("#sreDraft").fill("Expert edit")
 for _ in range(2):
  page.locator("#mobileSettings").click()
  page.locator("#btnLang").click()
  if page.locator("#settingsMenu").is_visible():page.locator("#mobileSettings").click()
  assert page.locator("#sreDraft").input_value()=="Expert edit"
 page.locator("#sre-RDW").fill("")
 assert not card.is_visible() and page.locator("#sreDraftWrap").is_hidden()
 assert page.locator('[data-pattern="trait"]').is_visible()
 page.locator("#sre-RDW").fill("19")
 page.locator("#sreAdvanced summary").click()
 page.locator("#sreIron").select_option("deficient")
 assert page.locator('[data-pattern="knownOverlap"]').is_visible()
 page.locator("#sreIron").select_option("adequate")
 assert page.locator('[data-pattern="trait"]').is_visible() and not card.is_visible()
 page.locator("#sreIron").select_option("unknown")
 page.locator("#mobileSettings").click()
 page.locator("#btnLang").click()
 assert "coexisting iron deficiency" in card.inner_text()
 # Header intentionally consumes the first outside click when the settings menu is open.
 if page.locator("#settingsMenu").is_visible():page.locator("#mobileSettings").click()
 page.locator("#sreIron").select_option("deficient")
 assert page.locator('[data-pattern="knownOverlap"]').is_visible()
 page.locator("#sreClear").click()
 assert page.locator("#sre-Hb").input_value()==""
 assert page.locator('[data-pattern="smear"]').is_visible()
 assert not card.is_visible() and page.locator("#sreIron").input_value()=="unknown"
 print("PASS SRE-001 offline UI, dynamic evidence, FA/EN, verified iron status and missing inputs")
 new_sample()
 page.locator("#tabCounter").click()
 page.locator('[data-cell-id="lymph"]').click()
 page.locator(".lymphoid-counter summary").click()
 for cell in ["lym_hairy","plasma_mott","lym_lgl","lym_pro"]:
  page.locator(f'[data-cell-id="{cell}"]').click()
 page.locator("#tabSmartReview").click()
 page.locator("#sreRun").click()
 assert "Abnormal Lymphocyte" in page.locator("#sreReviewList").inner_text()
 for item in page.locator("#sreReviewList input").all():item.check()
 page.locator("#sreMake").click()
 grouped=page.locator("#sreDraft").input_value()
 assert "5 / 100" in grouped and "Lymphocyte: 2" in grouped and grouped.count("included in")==3,grouped
 assert "Prolymphocyte: 1" in grouped
 page.set_viewport_size({"width":320,"height":740})
 assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
 print("PASS grouped lymphoid subtypes, no double count, 320px")
 assert not errors, errors
 print("PASS Chromium: 390px responsive, FA/EN, dark/light, CBC limits, indices, live count integration, checklist/draft, case reset, morphology-only, offline reload; no page errors")
 b.close()
server.shutdown()
tmp.cleanup()
