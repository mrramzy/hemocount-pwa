/* Reference-backed morphology coaching and separate offline CSF review. */
(()=>{
"use strict";
const C=HemoClinical,$=id=>document.getElementById(id),fa=()=>db.lang!=="en";
const t=(en,pr)=>fa()?pr:en;
const sources={morph:"https://doi.org/10.1111/ijlh.12327",sch:"https://doi.org/10.1111/ijlh.13682",csf:"https://www.ncbi.nlm.nih.gov/books/NBK614844/"};
const el=(tag,cls,txt)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(txt!==undefined)a.textContent=txt;return a;};
function ref(url,txt){const a=el("a",null,txt);a.href=url;a.target="_blank";a.rel="noopener noreferrer";return a;}
function button(txt,fn,cls=""){const b=el("button",cls,txt);b.type="button";b.onclick=fn;return b;}
function label(txt,input){const l=el("label","clinical-field");l.append(el("span",null,txt),input);return l;}
function num(id){const i=el("input");i.type="number";i.min="0";i.step="any";i.inputMode="decimal";i.id=id;return i;}
function checkbox(txt,id){const c=el("input");c.type="checkbox";c.id=id;const l=el("label","clinical-check");l.append(c,el("span",null,txt));return [l,c];}
function select(id,options){const s=el("select");s.id=id;for(const [v,txt] of options){const o=el("option",null,txt);o.value=v;s.append(o);}return s;}
function guide(id,en,pr){
 const r=C.rules[id],cue=C.cues[id],d=el("dialog","clinical-dialog");d.id="morphGuideDialog";d.dir=fa()?"rtl":"ltr";d.lang=fa()?"fa":"en";
 const close=button("×",()=>d.close(),"clinical-close");close.setAttribute("aria-label",t("Close","بستن"));
 d.append(close,el("h3",null,t(en,pr)),el("p","sub",t("Morphology reporting guide · peripheral blood smear","راهنمای گزارش مورفولوژی · اسمیر خون محیطی")));
 if(cue)d.append(el("p",null,cue[fa()?1:0]));
 const source=el("p","clinical-source");source.append(ref(sources.morph,"ICSH 2015 · Table 1"));
 if(id==="schisto"||id==="helmet")source.append(document.createTextNode(" · "),ref(sources.sch,"ICSH 2021"));
 if(!r){
  d.append(el("p",null,t("No percentage-to-grade rule for this finding in ICSH Table 1. Describe presence and characteristics where appropriate; use your validated laboratory SOP for any manual grade.","برای این یافته در جدول ۱ ICSH آستانه درصدی گریدبندی تعریف نشده است. در صورت تناسب، وجود و ویژگی‌های آن را توصیف کنید؛ برای گرید دستی از SOP تأییدشده آزمایشگاه استفاده کنید.")),button(t("Record presence","ثبت وجود یافته"),()=>{delete session.morphEvidence[id];session.grades[id]="Present";d.close();renderMorph();renderReport();renderCounter();},"clinical-primary"),source);
 }else{
  const grid=el("div","clinical-grade-scale");
  for(const [g,range] of [...(id==="schisto"?[["1+","0 < % < 1"]]:[]),["2+",r.min+"–"+r.upper+"%"],["3+","> "+r.upper+"%"]]){
   const item=el("div");item.append(el("strong",null,g),el("small",null,range));grid.append(item);
  }
  d.append(grid,el("p","sub",t("ICSH uses 2+/3+ for most graded findings; 1+ is reserved for schistocytes. 4+ is not defined by this table. Manual local-SOP grading remains available where applicable.","در ICSH بیشتر یافته‌ها ۲+ و ۳+ دارند؛ ۱+ ویژه شیستوسیت است. ۴+ در این جدول تعریف نشده؛ در صورت تناسب، گرید دستی بر اساس SOP محلی قابل انتخاب است.")));
  const fields=el("div","clinical-fields"),n=num("guideExamined"),f=num("guideFound"),e=C.cleanEvidence(session.morphEvidence,session.grades)[id];
  n.step=f.step="1";n.inputMode=f.inputMode="numeric";n.value=e?.examined??"";f.value=e?.found??"";
  const denominator={RBC:t("RBC examined","تعداد RBC بررسی‌شده"),NEUT:t("Neutrophils examined","تعداد نوتروفیل بررسی‌شده"),PLT:t("Platelets examined","تعداد پلاکت بررسی‌شده")}[r.kind];
  fields.append(label(denominator,n),label(t("Affected cells","تعداد سلول دارای این یافته"),f));d.append(fields);
  let confirm;
  if(r.kind==="RBC")d.append(el("p","sub",t("Evaluate at least 1,000 RBC in representative fields; use MCV/MCH/RDW for size and staining when available.","حداقل ۱۰۰۰ RBC در نواحی نماینده لام بررسی کنید؛ برای اندازه و رنگ‌پذیری در صورت دسترسی از MCV/MCH/RDW هم استفاده کنید.")));
  else{const [l,c]=checkbox(t("Count is representative and adequate per local SOP","شمارش نماینده و مطابق SOP آزمایشگاه کافی است"),"guideAdequate");confirm=c;c.checked=e?.adequate===true;d.append(l);}
  const result=el("div","clinical-output");result.id="guideResult";result.setAttribute("aria-live","polite");d.append(result);
  let outcome;
  const apply=button(t("Apply suggested finding","ثبت یافته پیشنهادی"),()=>{
   if(outcome?.status!=="ok"||!outcome.grade)return;
   session.grades[id]=outcome.grade;session.morphEvidence[id]={scheme:"ICSH2015",found:Number(f.value),examined:Number(n.value),adequate:!!confirm?.checked};
   d.close();renderMorph();renderReport();renderCounter();
  },"clinical-primary");apply.id="guideApply";d.append(apply,source);
  function update(){
   outcome=C.grade(id,f.value,n.value,!!confirm?.checked);apply.disabled=outcome.status!=="ok"||!outcome.grade;
   const pc=outcome.percent===undefined?"":outcome.percent.toLocaleString("en-US",{maximumFractionDigits:4})+"% · ";
   result.textContent=outcome.status==="invalid"?t("Enter valid whole-cell counts; affected cells cannot exceed examined cells.","تعداد صحیح سلول‌ها را وارد کنید؛ تعداد سلول دارای یافته نباید بیشتر از کل باشد."):pc+(outcome.status==="insufficient"?t("Insufficient count for a supported grade.","شمارش برای گرید معتبر کافی نیست."):outcome.grade==="Present"?t("Observed; below the ICSH grading threshold (no numeric grade).","مشاهده شد؛ زیر آستانه گریدبندی ICSH (بدون گرید عددی)."):outcome.grade||t("None observed in the counted cells; no grade.","در سلول‌های شمارش‌شده مشاهده نشد؛ بدون گرید."));
  }
  d.addEventListener("input",update);update();
 }
 document.body.append(d);d.addEventListener("close",()=>d.remove(),{once:true});d.showModal();
}
document.addEventListener("click",e=>{const b=e.target.closest("[data-morph-guide]");if(!b)return;const item=MORPH.flatMap(x=>x[3]).find(x=>x[0]===b.dataset.morphGuide);if(item)guide(...item);});
const host=$("smartReview"),blood=host?.querySelector(".sre-shell");
if(!blood)return;
const mode=el("div","clinical-modes"),panel=el("section","clinical-csf");panel.id="csfSmartReview";
const b1=button("",()=>switchMode(false)),b2=button("",()=>switchMode(true));b1.id="clinicalBloodMode";b2.id="clinicalCsfMode";mode.append(b1,b2);host.prepend(mode);host.append(panel);
let csfActive=false;
function switchMode(v){csfActive=v;blood.hidden=v;panel.hidden=!v;b1.setAttribute("aria-pressed",String(!v));b2.setAttribute("aria-pressed",String(v));b1.classList.toggle("active",!v);b2.classList.toggle("active",v);}
const fields=[
 ["wbc","WBC","WBC","/µL"],["rbc","RBC","RBC","/µL"],["protein","Protein","پروتئین","mg/dL"],
 ["glucose","CSF glucose","گلوکز CSF","mg/dL"],["blood","Blood glucose","گلوکز خون","mg/dL"],["neut","Neutrophils","نوتروفیل","%"],["lymph","Lymphocytes","لنفوسیت","%"],["other","Other cells","سایر سلول‌ها","%"]
];
const messages={
 scope:["No adult lumbar reference interpretation applied. Use age/site-specific laboratory intervals.","تفسیر با محدوده بزرگسال برای نمونه اعمال نشد؛ از محدوده متناسب با سن و محل نمونه‌گیری استفاده کنید."],
 incompleteDiff:["Differential incomplete; no predominance pattern assigned.","افتراق ناقص است؛ الگوی غالب تعیین نشد."],
 unpaired:["Glucose ratio is unverified: confirm paired blood sampling before interpretation.","نسبت گلوکز تأیید نشده؛ زمان مناسب نمونه‌گیری خون را قبل از تفسیر تأیید کنید."],
 wbcHigh:["CSF pleocytosis (>5 WBC/µL, adult lumbar screening).","پلئوسیتوز CSF (بیش از ۵ WBC/µL؛ غربالگری کمری بزرگسال)."],
 wbcWithin:["WBC is not above the adult screening threshold; this does not exclude infection.","WBC بالاتر از آستانه غربالگری بزرگسال نیست؛ عفونت رد نمی‌شود."],
 proteinHigh:["Protein >45 mg/dL; verify age, method and lab interval.","پروتئین بیش از ۴۵ mg/dL؛ سن، روش و محدوده آزمایشگاه بررسی شود."],
 rbcHigh:["RBCs increased; review blood contamination/traumatic tap or hemorrhage with clinical context; do not automatically correct WBC.","افزایش RBC؛ آلودگی خونی/پونکسیون تروماتیک یا خونریزی با زمینه بالینی بررسی شود؛ WBC به‌طور خودکار اصلاح نمی‌شود."],
 ratioLow:["Low confirmed CSF/blood glucose ratio (≤0.4).","نسبت تأییدشده گلوکز CSF به خون پایین است (حداکثر ۰٫۴)."],
 ratioBorder:["Glucose ratio between 0.4 and 0.5; correlate with laboratory interval.","نسبت گلوکز بین ۰٫۴ و ۰٫۵؛ با محدوده آزمایشگاه تطبیق دهید."],
 bacterial:["Neutrophilic pleocytosis, low glucose ratio and elevated protein form a pattern concerning for bacterial meningitis. Urgent expert review and local critical-result pathway; correlate with Gram stain, culture/PCR and clinical findings.","پلئوسیتوز نوتروفیلی همراه کاهش نسبت گلوکز و افزایش پروتئین، الگویی نگران‌کننده برای مننژیت باکتریایی است. بازبینی فوری و مسیر نتایج بحرانی آزمایشگاه؛ تطبیق با رنگ‌آمیزی گرم، کشت/PCR و یافته‌های بالینی."],
 lymphLow:["Lymphocytic pleocytosis with low glucose ratio and high protein: consider TB, fungal and other causes in context; requires expert review and microbiology.","پلئوسیتوز لنفوسیتی با نسبت گلوکز کم و پروتئین بالا؛ علل سل، قارچی و سایر علل در زمینه بالینی مطرح‌اند؛ نیازمند بازبینی تخصصی و میکروب‌شناسی."],
 viralPossible:["Lymphocytic pleocytosis with preserved glucose ratio may fit a viral pattern, but is nonspecific; bacterial and other causes are not excluded.","پلئوسیتوز لنفوسیتی با نسبت گلوکز حفظ‌شده می‌تواند با الگوی ویروسی همخوان باشد؛ اختصاصی نیست و علل باکتریایی یا دیگر رد نمی‌شوند."],
 neutPattern:["Neutrophilic pleocytosis; correlate with chemistry and microbiology, including early infection.","پلئوسیتوز نوتروفیلی؛ با بیوشیمی و میکروب‌شناسی از جمله عفونت اولیه تطبیق دهید."],
 lymphPattern:["Lymphocytic pleocytosis; correlate with chemistry, microbiology and context.","پلئوسیتوز لنفوسیتی؛ با بیوشیمی، میکروب‌شناسی و زمینه بالینی تطبیق دهید."],
 gramNegative:["No organisms seen on Gram stain does not exclude infection.","مشاهده نشدن ارگانیسم در رنگ‌آمیزی گرم عفونت را رد نمی‌کند."],
 limits:["These findings cannot establish or exclude meningitis; prior treatment and age affect results. Review before release.","این یافته‌ها مننژیت را اثبات یا رد نمی‌کنند؛ سن و درمان قبلی بر نتایج اثر دارند. پیش از صدور بازبینی شود."],
 gram:["Organisms reported on CSF Gram stain: urgent expert verification and local critical-result pathway.","ارگانیسم در رنگ‌آمیزی گرم CSF گزارش شده؛ تأیید فوری کارشناس و مسیر نتایج بحرانی آزمایشگاه."],
};
let current;
function state(){
 if(!current)return {};
 return {...Object.fromEntries(fields.map(([k])=>[k,$("clinicalCsf-"+k).value])),population:$("clinicalCsfPopulation").value,gram:$("clinicalCsfGram").value,paired:$("clinicalCsfPaired").checked};
}
function build(saved={}){
 panel.replaceChildren();panel.dir=fa()?"rtl":"ltr";panel.lang=fa()?"fa":"en";
 b1.textContent=t("Blood smear / CBC","خون محیطی / CBC");b2.textContent=t("CSF","مایع مغزی‌نخاعی (CSF)");
 const card=el("div","sre-card");
 card.append(el("h3",null,t("CSF Smart Review","بازبینی هوشمند مایع مغزی‌نخاعی")),el("p","sub",t("Offline pattern support · adult lumbar screening only; not a diagnostic or release system.","موتور آفلاین تشخیص الگو · فقط غربالگری نمونه کمری بزرگسال؛ نه تشخیص قطعی و نه صدور خودکار.")));
 const pop=select("clinicalCsfPopulation",[["","— "+t("Select specimen context","انتخاب زمینه نمونه")+" —"],["adult",t("Adult · lumbar CSF","بزرگسال · نمونه کمری")],["other",t("Pediatric / other / unknown","کودک / سایر / نامشخص")]]);
 pop.value=saved.population||"";card.append(label(t("Sample context","زمینه نمونه"),pop));
 const grid=el("div","clinical-fields");
 for(const [k,en,pr,u] of fields){const input=num("clinicalCsf-"+k);if(["neut","lymph","other"].includes(k))input.max="100";input.value=saved[k]??"";grid.append(label(t(en,pr)+" ("+u+")",input));}card.append(grid);
 const [l,ch]=checkbox(t("Blood glucose is from an appropriately timed paired sample","زمان نمونه‌گیری گلوکز خون با نمونه CSF متناسب و تأیید شده است"),"clinicalCsfPaired");ch.checked=!!saved.paired;card.append(l);
 const gram=select("clinicalCsfGram",[["","— "+t("Not entered","وارد نشده")+" —"],["seen",t("Organisms observed","ارگانیسم مشاهده شد")],["none",t("No organisms seen","ارگانیسم مشاهده نشد")]]);gram.value=saved.gram||"";card.append(label(t("Gram stain","رنگ‌آمیزی گرم"),gram));
 const buttons=el("div","clinical-actions");
 buttons.append(button(t("Import CSF worksheet","ورود از کاربرگ CSF"),()=>{
  if(!confirm(t("Import the values only if the worksheet is for this same specimen. Existing values will be replaced; confirm pairing again.","فقط اگر کاربرگ متعلق به همین نمونه است وارد کنید. مقادیر موجود جایگزین می‌شوند؛ زمان نمونه‌گیری را دوباره تأیید کنید.")))return;
  ["protein","glucose","blood","wbc","neut","lymph","other"].forEach((k,i)=>{$("clinicalCsf-"+k).value=$("csfInput"+i)?.value||"";});ch.checked=false;update();
  }),button(t("Import current CSF counts","ورود شمارش فعلی CSF"),()=>{
  if(!confirm(t("Use only completed, verified counts from this specimen. Imported values are a snapshot; re-import after any count change.","فقط شمارش تکمیل‌شده و تأییدشده همین نمونه را وارد کنید. مقادیر کپی هستند؛ پس از تغییر شمارش دوباره وارد کنید.")))return;
  let imported=0;
  for(const [k,type] of [["wbc","c"],["rbc","cr"]]){
   const chamber=CounterCore.neub(type,session.manual.neub[type]);if(chamber.estimate!==null&&!chamber.review){$("clinicalCsf-"+k).value=Number(chamber.estimate.toFixed(4));imported++;}
  }
  const fl=session.manual.fluid,total=CounterCore.sum(fl.counts);
  if(fl.specimen==="CSF"&&total>=fl.goal&&total>0){
   const neut=100*fl.counts[0]/total,lymph=100*fl.counts[1]/total;
   for(const [k,value] of [["neut",neut],["lymph",lymph],["other",100*CounterCore.sum(fl.counts.slice(2))/total]])$("clinicalCsf-"+k).value=Number(value.toFixed(4));
   imported++;
  }
  if(!imported){alert(t("No completed CSF chamber or differential counts available.","شمارش تکمیل‌شده CSF یا افتراق در دسترس نیست."));return;}update();
 }),button(t("Clear","پاک کردن"),()=>build({})));card.append(buttons);
 const result=el("div","clinical-output");result.id="clinicalCsfResult";result.setAttribute("aria-live","polite");card.append(result);
 const draft=el("textarea");draft.id="clinicalCsfDraft";draft.rows=7;draft.hidden=true;draft.setAttribute("aria-label",t("Editable report draft","پیش‌نویس قابل ویرایش"));
 const make=button(t("Generate report draft","ساخت پیش‌نویس گزارش"),()=>{
  const vals=fields.filter(([k])=>Object.hasOwn(current.values,k)).map(([k,en,pr,u])=>t(en,pr)+": "+current.values[k]+" "+u);
  const context=t("Sample context","زمینه نمونه")+": "+pop.options[pop.selectedIndex].text;
  const ratio=current.ratio===null?"":t("CSF/blood glucose ratio","نسبت گلوکز CSF به خون")+": "+current.ratio.toFixed(3)+(current.ratioConfirmed?"":t(" (unverified)"," (تأیید نشده)"));
  draft.value=[t("CSF LABORATORY REVIEW — draft, expert verification required","بازبینی آزمایشگاهی CSF — پیش‌نویس، نیازمند تأیید کارشناس"),context,...vals,ratio,gram.value?t("Gram stain","رنگ‌آمیزی گرم")+": "+gram.options[gram.selectedIndex].text:"",...comments(current),"WHO 2025 · https://www.ncbi.nlm.nih.gov/books/NBK614844/"].filter(Boolean).join("\n");draft.hidden=false;copy.disabled=false;
 },"clinical-primary");make.id="clinicalCsfMake";
 const status=el("span","sub"),copy=button(t("Copy draft","کپی پیش‌نویس"),async()=>{try{await navigator.clipboard.writeText(draft.value);status.textContent=t("Copied","کپی شد");}catch{status.textContent=t("Select and copy the draft manually.","پیش‌نویس را انتخاب و دستی کپی کنید.");}});copy.disabled=true;
 const actions=el("div","clinical-actions");actions.append(make,copy);card.append(actions,draft,status);
 const src=el("p","clinical-source");src.append(ref(sources.csf,"WHO 2025 · CSF investigations"));card.append(src);
 panel.append(card);
 function comments(r){return [...new Set([...r.flags,...r.comments])].map(k=>messages[k][fa()?1:0]);}
 function update(){
  current=C.csf({...Object.fromEntries(fields.map(([k])=>[k,$("clinicalCsf-"+k).value])),population:pop.value,gram:gram.value,paired:ch.checked});
  draft.value="";draft.hidden=true;copy.disabled=true;status.textContent="";
  result.replaceChildren();
  const any=Object.keys(current.values).length>0||!!gram.value;
  make.disabled=!any||current.errors.length>0||!pop.value;
  if(!any&&!current.errors.length){result.textContent=t("Enter measured results to see suggested comments.","نتایج اندازه‌گیری‌شده را برای دریافت کامنت پیشنهادی وارد کنید.");return;}
  if(current.errors.length)result.append(el("p","clinical-alert",t("Invalid inputs: check nonnegative values, blood glucose >0, differential percentages totaling 100%, and positive WBC for differential.","ورودی نامعتبر: مقادیر غیرمنفی، گلوکز خون بیشتر از صفر، مجموع افتراق ۱۰۰٪ و WBC مثبت برای افتراق را بررسی کنید.")));
  if(current.ratio!==null)result.append(el("p",null,t("Glucose ratio: ","نسبت گلوکز: ")+current.ratio.toFixed(3)+(current.ratioConfirmed?"":t(" · unverified"," · تأیید نشده"))));
  for(const k of [...new Set([...current.flags,...current.comments])])result.append(el("p",current.flags.includes(k)?"clinical-alert":null,messages[k][fa()?1:0]));
 }
 card.addEventListener("input",e=>{if(e.target!==draft)update();});update();switchMode(csfActive);
}
const calculator=$("csfCalculator");
if(calculator){const jump=button(t("Open CSF Smart Review","بازبینی هوشمند CSF"),()=>{$("tabSmartReview").click();switchMode(true);});jump.id="clinicalCsfJump";calculator.append(jump);}
build();
document.addEventListener("hemo-language",()=>{const v=state();build(v);if($("clinicalCsfJump"))$("clinicalCsfJump").textContent=t("Open CSF Smart Review","بازبینی هوشمند CSF");});
document.addEventListener("hemo-session-replaced",()=>{const d=$("morphGuideDialog");if(d?.open)d.close();build({});});
for(const k of ["sampleId","patientName"])$(k)?.addEventListener("input",()=>build({}));
})();
