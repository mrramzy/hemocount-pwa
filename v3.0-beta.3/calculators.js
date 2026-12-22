(function(root){
"use strict";
const positive=x=>Number.isFinite(x)&&x>0;
const nonnegative=x=>Number.isFinite(x)&&x>=0;
const specs=[
["Corrected WBC","WBC (10³/µL),NRBC per 100 WBC",a=>a[0]*100/(100+a[1]),"10³/µL","WBC × 100 / (100 + NRBC)","Only if analyzer WBC includes NRBC."],
["ANC","WBC (10³/µL),Neutrophils %,Bands %",a=>a[1]+a[2]<=100?a[0]*(a[1]+a[2])/100:NaN,"10³/µL","WBC × (neutrophils + bands) / 100","Use corrected WBC if required."],
["Absolute cell count","WBC (10³/µL),Cell %",a=>a[1]<=100?a[0]*a[1]/100:NaN,"10³/µL","WBC × percentage / 100","Applies to lymphocytes and other differential populations."],
["Corrected reticulocytes","Reticulocytes %,Patient Hct %,Reference Hct %",a=>positive(a[2])&&a.every(x=>x<=100)?a[0]*a[1]/a[2]:NaN,"%","Retic % × patient Hct / reference Hct","Reference Hct must be appropriate for patient."],
["RPI","Reticulocytes %,Patient Hct %,Reference Hct %,Maturation factor",a=>positive(a[2])&&positive(a[3])&&a.slice(0,3).every(x=>x<=100)?a[0]*a[1]/a[2]/a[3]:NaN,"","Corrected retic % / maturation factor","Use locally validated maturation factor; no automatic diagnostic cutoff."],
["ARC","RBC (10⁶/µL),Reticulocytes %",a=>a[1]<=100?a[0]*a[1]*10:NaN,"10³/µL","RBC × retic % × 10","Absolute reticulocyte count."],
["MCV","Hct %,RBC (10⁶/µL)",a=>positive(a[1])&&a[0]<=100?a[0]*10/a[1]:NaN,"fL","Hct × 10 / RBC","Check analyzer flags."],
["MCH","Hb (g/dL),RBC (10⁶/µL)",a=>positive(a[1])?a[0]*10/a[1]:NaN,"pg","Hb × 10 / RBC","Check analyzer flags."],
["MCHC","Hb (g/dL),Hct %",a=>positive(a[1])&&a[1]<=100?a[0]*100/a[1]:NaN,"g/dL","Hb × 100 / Hct","Check analyzer flags."],
["Mentzer index","MCV (fL),RBC (10⁶/µL)",a=>positive(a[1])?a[0]/a[1]:NaN,"","MCV / RBC","Screening index only; not diagnostic."],
["RDWI","MCV (fL),RDW-CV %,RBC (10⁶/µL)",a=>positive(a[2])?a[0]*a[1]/a[2]:NaN,"","MCV × RDW / RBC","Screening index only."],
["Shine & Lal","MCV (fL),MCH (pg)",a=>a[0]**2*a[1]/100,"","MCV² × MCH / 100","Screening index only."],
["Platelet dilution","Measured PLT (10³/µL),Dilution factor",a=>a[1]>=1?a[0]*a[1]:NaN,"10³/µL","Measured PLT × dilution factor","Only if instrument has not already corrected dilution."],
["Absolute IPF","PLT (10³/µL),IPF %",a=>a[1]<=100?a[0]*a[1]/100:NaN,"10³/µL","PLT × IPF / 100","Interpret with analyzer-specific reference intervals."],
["M:E ratio","Myeloid cells,Erythroid cells",a=>positive(a[1])?a[0]/a[1]:NaN,":1","Myeloid / erythroid","Bone marrow differential; use local inclusion criteria."],
["ESR — Fabry (hematocrit estimate)","Measured ESR (mm/h),Hct %",a=>a[1]>=10&&a[1]<=50?a[0]*15/(55-a[1]):NaN,"mm/h","ESR × 15 / (55 − Hct %)","Historical experimental correction (Hct 10–50%). Not a universally validated clinical correction. Keep measured ESR."],
["ESR — Miller (upper reference estimate, male)","Age (years)",a=>a[0]>=20&&a[0]<=65?a[0]/2:NaN,"mm/h","Age / 2","Historical upper-reference estimate for adults 20–65; not a correction of a measured ESR or a universal reference interval."],
["ESR — Miller (upper reference estimate, nonpregnant female)","Age (years)",a=>a[0]>=20&&a[0]<=65?(a[0]+10)/2:NaN,"mm/h","(Age + 10) / 2","Historical upper-reference estimate for nonpregnant adults 20–65; not a correction of measured ESR."],
["ESR — undiluted EDTA conversion (historical)","Undiluted ESR (mm/h),Hct %",a=>a[1]>0&&a[1]<=35&&a[0]*.86-12>=0?a[0]*.86-12:NaN,"mm/h","0.86 × ESR − 12","Historical ICSH 1993 protocol (Hct ≤35%); not applicable to every analyzer or dilution protocol. Negative estimates are invalid. Use the validated method for reporting."]
];
function calculate(i,a){return !!specs[i]&&Array.isArray(a)&&a.every(nonnegative)&&a.length===specs[i][1].split(",").length?specs[i][2](a):NaN;}
if(typeof module!=="undefined")module.exports={specs,calculate};
if(typeof document==="undefined")return;
const host=document.getElementById("calculatorList"),esrHost=document.getElementById("esrCalculatorList");
function bidiText(s,fa){return fa?s.replace(/\([A-Za-z0-9µμ²³⁶/% .×+−-]+\)|[A-Za-z][A-Za-z0-9µμ²³⁶/%.-]*(?: [A-Za-z0-9][A-Za-z0-9µμ²³⁶/%.-]*)*/g,m=>"\u2066"+m+"\u2069"):s;}
function headings(){const fa=db.lang!=="en";document.getElementById("calculatorTitle").textContent=fa?"محاسبات هماتولوژی":"Hematology calculators";document.getElementById("calculatorGuide").textContent=fa?"ابزار محاسباتی؛ نتیجه را طبق روش معتبر آزمایشگاه بررسی کنید.":"Calculation support; verify with your laboratory SOP.";document.getElementById("esrTitle").textContent=bidiText(fa?"روش‌های رسوب گلبول قرمز (ESR)":"ESR methods",fa);document.getElementById("esrGuide").textContent=fa?"برآوردهای تاریخی و حد مرجع تخمینی؛ نتیجه اندازه‌گیری‌شده را طبق روش معتبر گزارش کنید.":"Historical estimates and estimated reference limits; report measured ESR with the validated method.";}
document.addEventListener("hemo-language",headings);headings();
const faTitles=["تصحیح WBC","شمارش مطلق نوتروفیل","شمارش مطلق سلول","رتیکولوسیت تصحیح‌شده","شاخص تولید رتیکولوسیت","شمارش مطلق رتیکولوسیت","MCV","MCH","MCHC","شاخص منتزر","RDWI","Shine & Lal","تصحیح رقت پلاکت","IPF مطلق","نسبت میلوئید به اریتروئید","ESR — فابری (تصحیح تخمینی هماتوکریت)","ESR — میلر (حد بالای تخمینی مردان)","ESR — میلر (حد بالای تخمینی زنان غیر باردار)","ESR — تبدیل نمونه EDTA رقیق‌نشده (تاریخی)"];
const labels={"WBC":"WBC","NRBC per 100 WBC":"NRBC در ۱۰۰ گلبول سفید","Neutrophils %":"درصد نوتروفیل سگمانته","Bands %":"درصد باند","Cell %":"درصد سلول","Reticulocytes %":"درصد رتیکولوسیت","Patient Hct %":"هماتوکریت بیمار (%)","Reference Hct %":"هماتوکریت مرجع (%)","Maturation factor":"ضریب بلوغ","Dilution factor":"ضریب رقت","Myeloid cells":"سلول میلوئید","Erythroid cells":"سلول اریتروئید"};
Object.assign(labels,{"WBC (10³/µL)":"گلبول سفید (10³/µL)","RBC (10⁶/µL)":"گلبول قرمز (10⁶/µL)","Hct %":"هماتوکریت (%)","Hb (g/dL)":"هموگلوبین (g/dL)","RDW-CV %":"RDW-CV (%)","Measured PLT (10³/µL)":"پلاکت اندازه‌گیری‌شده (10³/µL)","PLT (10³/µL)":"پلاکت (10³/µL)","IPF %":"درصد پلاکت نابالغ","Measured ESR (mm/h)":"ESR اندازه‌گیری‌شده (mm/h)","Undiluted ESR (mm/h)":"ESR رقیق‌نشده (mm/h)","Age (years)":"سن (سال)"});
const faNotes=["فقط اگر شمارش دستگاه شامل NRBC باشد.","در صورت نیاز از WBC تصحیح‌شده استفاده کنید.","برای لنفوسیت و سایر جمعیت‌های افتراقی کاربرد دارد.","هماتوکریت مرجع باید متناسب با بیمار باشد.","از ضریب بلوغ معتبر آزمایشگاه استفاده کنید؛ بدون آستانه تشخیصی خودکار.","شمارش مطلق رتیکولوسیت.","فلگ‌های دستگاه را بررسی کنید.","فلگ‌های دستگاه را بررسی کنید.","فلگ‌های دستگاه را بررسی کنید.","صرفاً شاخص غربالگری، نه تشخیص.","صرفاً شاخص غربالگری.","صرفاً شاخص غربالگری.","فقط اگر دستگاه قبلاً رقت را تصحیح نکرده باشد.","با محدوده مرجع اختصاصی دستگاه تفسیر شود.","افتراق مغز استخوان؛ معیارهای شمارش آزمایشگاه رعایت شود.","تصحیح تجربی تاریخی در هماتوکریت ۱۰ تا ۵۰٪؛ تصحیح بالینی عمومی و معتبر برای همه موارد نیست. ESR اندازه‌گیری‌شده حفظ شود.","حد بالای مرجع تخمینی تاریخی برای ۲۰ تا ۶۵ سال؛ تصحیح نتیجه اندازه‌گیری‌شده نیست و محدوده مرجع عمومی محسوب نمی‌شود.","حد بالای مرجع تخمینی تاریخی برای زنان غیر باردار ۲۰ تا ۶۵ سال؛ تصحیح نتیجه اندازه‌گیری‌شده نیست.","روش تاریخی ICSH 1993 با هماتوکریت حداکثر ۳۵٪؛ برای هر دستگاه یا روش رقت کاربرد ندارد. جواب منفی نامعتبر است؛ با روش معتبر آزمایشگاه گزارش کنید."];
// Miller estimates a reference limit. The measured ESR is deliberately optional
// and shown separately; it never changes the age-based formula.
function renderMiller(){
 const d=document.createElement("details");d.className="card";d.id="millerESR";
 d.innerHTML='<summary></summary><p class="sub miller-note"></p><div class="row-inputs"><label><span id="millerAgeLabel"></span><input id="millerAge" type="number" inputmode="decimal" min="20" max="65" step="any"></label><label><span id="millerSexLabel"></span><select id="millerSex"><option value=""></option><option value="male"></option><option value="female"></option></select></label><label><span id="millerMeasuredLabel"></span><input id="millerMeasured" type="number" inputmode="decimal" min="0" step="any"></label></div><div class="miller-results"><div><span id="millerLimitLabel"></span><output class="calc-value" id="millerLimit" aria-live="polite">—</output></div><div><span id="millerValueLabel"></span><output class="calc-value" id="millerValue" aria-live="polite">—</output></div></div><p class="sub miller-formula" dir="ltr"></p>';
 const q=id=>d.querySelector("#"+id);
 function show(){
  const fa=db.lang!=="en",age=q("millerAge").value===""?NaN:Number(q("millerAge").value),sex=q("millerSex").value;
  const measured=q("millerMeasured").value===""?NaN:Number(q("millerMeasured").value),r=sex==="male"?calculate(16,[age]):sex==="female"?calculate(17,[age]):NaN;
  q("millerLimit").dir=Number.isFinite(r)||!fa?"ltr":"rtl";q("millerLimit").textContent=Number.isFinite(r)?r.toFixed(2)+" mm/h":(Number.isFinite(age)&&(age<20||age>65)?(fa?"خارج از محدوده روش":"Outside method range"):"—");
  q("millerValue").dir="ltr";q("millerValue").textContent=nonnegative(measured)?Number(measured.toFixed(2))+" mm/h":"—";
  d.querySelector(".miller-formula").textContent=sex==="male"?"Age / 2":sex==="female"?"(Age + 10) / 2":"";
 }
 function lang(){
  const fa=db.lang!=="en";
  d.querySelector("summary").textContent=fa?"میلر (حد مرجع تخمینی)":"Miller (estimated upper reference limit)";
  d.querySelector(".miller-note").textContent=fa?"سن و جنس، حد بالای تخمینی را تعیین می‌کنند. ESR اندازه‌گیری‌شده اختیاری و فقط برای مقایسه است؛ تصحیح نتیجه یا محدوده مرجع معتبر آزمایشگاه نیست. سن ۲۰ تا ۶۵ سال.":"Age and sex estimate an upper limit. Optional measured ESR is for comparison only; this is not a correction or a validated laboratory reference interval. Age 20–65.";
  const names={millerAgeLabel:["Age (years)","سن (سال)"],millerSexLabel:["Sex","جنس"],millerMeasuredLabel:["Measured ESR (mm/h) · optional","ESR اندازه‌گیری‌شده (mm/h) · اختیاری"],millerLimitLabel:["Estimated upper limit","حد بالای تخمینی"],millerValueLabel:["Measured ESR","ESR اندازه‌گیری‌شده"]};
  for(const [id,v] of Object.entries(names))q(id).textContent=bidiText(v[+fa],fa);
  const opt=q("millerSex").options;opt[0].textContent=fa?"انتخاب کنید":"Select";opt[1].textContent=fa?"مرد":"Male";opt[2].textContent=fa?"زن غیر باردار":"Nonpregnant female";
  show();
 }
 d.addEventListener("input",show);d.addEventListener("change",show);document.addEventListener("hemo-language",lang);lang();esrHost.append(d);
}
specs.forEach((s,i)=>{if(i===16){renderMiller();return;}if(i===17)return;const d=document.createElement("details");d.className="card";d.innerHTML='<summary>'+s[0]+'</summary><p class="sub calc-formula" dir="ltr">'+s[4]+'</p><div class="row-inputs">'+s[1].split(",").map(x=>'<label>'+x+'<input type="number" min="0" step="any"></label>').join("")+'</div><output class="calc-value" aria-live="polite">—</output><p class="sub calc-note">'+s[5]+'</p>';function showResult(){const a=[...d.querySelectorAll("input")].map(x=>x.value===""?NaN:Number(x.value));const r=calculate(i,a);d.querySelector("output").dir=Number.isFinite(r)?"ltr":db.lang==="en"?"ltr":"rtl";d.querySelector("output").textContent=Number.isFinite(r)?r.toFixed(2)+" "+s[3]:i>=15&&a.every(Number.isFinite)?(db.lang==="en"?"Outside method range":"خارج از محدوده روش"):"—";}d.oninput=showResult;(i>=15?esrHost:host).append(d);function lang(){const fa=db.lang!=="en";d.querySelector("summary").textContent=bidiText(i>=15?(fa?faTitles[i]:s[0]).replace(/^ESR — /,""):(fa?faTitles[i]:s[0]),fa);d.querySelectorAll("p.sub")[1].textContent=bidiText(fa?faNotes[i]:s[5],fa);d.querySelectorAll("label").forEach((l,j)=>{const x=s[1].split(",")[j];l.firstChild.nodeValue=bidiText(fa?(labels[x]||x):x,fa);});showResult();}document.addEventListener("hemo-language",lang);lang();});
})(globalThis);
