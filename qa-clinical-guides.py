"""Synthetic specimen UI smoke test (no patient data)."""
import argparse, functools, http.server, threading
from pathlib import Path
from playwright.sync_api import sync_playwright
parser=argparse.ArgumentParser()
parser.add_argument("--browser",default=None)
a=parser.parse_args()
class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(Handler,directory=str(Path(__file__).parent)))
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f"http://127.0.0.1:{server.server_port}/"
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=a.browser,args=["--no-sandbox"])
    ctx=browser.new_context(viewport={"width":375,"height":812},is_mobile=True,has_touch=True)
    page=ctx.new_page(); errors=[]
    page.on("pageerror",lambda e: errors.append(str(e)))
    page.on("dialog",lambda d:d.accept())
    page.goto(url);page.locator("#guestButton").click(timeout=15000)
    page.locator('[data-tab="morphology"]').click()
    page.locator("#morphSearch").fill("Microcytosis")
    row=page.locator('[data-morph-id="micro"]')
    row.locator('[data-morph-guide]').click()
    page.locator("#guideExamined").fill("999");page.locator("#guideFound").fill("250")
    assert page.locator("#guideApply").is_disabled()
    page.locator("#guideExamined").fill("1000")
    assert "3+" in page.locator("#guideResult").inner_text()
    page.locator("#guideApply").click()
    assert "25%" in row.inner_text()
    assert "250/1000 = 25%" in page.locator("#reportOut").text_content()
    page.locator("#tabSmartReview").click()
    page.locator("#sreRun").click()
    assert "250/1000 = 25%" in page.locator("#smartReview").inner_text()
    page.locator("#clinicalCsfMode").click()
    assert not page.locator(".sre-shell").is_visible()
    page.locator("#clinicalCsfPopulation").select_option("adult")
    for k,v in {"wbc":"450","rbc":"10","protein":"180","glucose":"25","blood":"100","neut":"90","lymph":"8","other":"2"}.items():
        page.locator("#clinicalCsf-"+k).fill(v)
    page.locator("#clinicalCsfPaired").check()
    assert "0.250" in page.locator("#clinicalCsfResult").inner_text()
    assert page.locator("#clinicalCsfResult .clinical-alert").count() == 1
    page.locator("#clinicalCsfMake").click()
    report=page.locator("#clinicalCsfDraft").input_value()
    assert "0.250" in report and "WHO 2025" in report
    page.locator("#clinicalCsf-neut").fill("80")
    assert page.locator("#clinicalCsfMake").is_disabled()
    assert not page.locator("#clinicalCsfDraft").is_visible()
    page.locator("#clinicalCsf-neut").fill("90")
    page.locator("#clinicalCsfPopulation").select_option("other")
    assert page.locator("#clinicalCsfResult .clinical-alert").count()==0
    page.locator("#clinicalBloodMode").click()
    assert page.locator(".sre-shell").is_visible()
    assert page.locator("#sre-Hb").input_value()==""
    page.locator('[data-tab="morphology"]').click()
    page.locator("#morphSearch").fill("Microcytosis")
    row.locator('[data-val="2+"]').click()
    assert "250/1000" not in page.locator("#reportOut").text_content()
    row.locator('[data-morph-guide]').click()
    page.locator("#guideExamined").fill("1000");page.locator("#guideFound").fill("50")
    page.locator("#guideApply").click()
    assert "50/1000 = 5%" in page.locator("#reportOut").text_content()
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
    page.wait_for_function("navigator.serviceWorker.controller !== null",timeout=20000)
    ctx.set_offline(True)
    page.reload(wait_until="domcontentloaded")
    page.wait_for_selector('[data-tab="morphology"]',timeout=15000)
    page.locator('[data-tab="morphology"]').click()
    page.locator("#morphSearch").fill("Microcytosis")
    assert "50/1000" in row.inner_text()
    row.locator('[data-morph-guide]').click()
    assert page.locator("#guideFound").input_value()=="50"
    page.locator("#guideApply").click()
    page.locator("#morphReset").click()
    page.locator("#morphSearch").fill("Microcytosis")
    row.locator('[data-morph-guide]').click()
    assert page.locator("#guideFound").input_value()==""
    page.locator("#morphGuideDialog .clinical-close").click()
    assert "50/1000" not in page.locator("#reportOut").text_content()
    assert not errors,errors
    print("PASS: mobile morphology, saved count evidence, CBC integration, CSF patterns, invalid differential, mode isolation, offline reload, reset clears evidence; no browser JS errors")
    browser.close()
server.shutdown()
