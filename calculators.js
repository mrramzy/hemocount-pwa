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
["M:E ratio","Myeloid cells,Erythroid cells",a=>positive(a[1])?a[0]/a[1]:NaN,":1","Myeloid / erythroid","Bone marrow differential; use local inclusion criteria."]
];
function calculate(i,a){return a.every(nonnegative)&&a.length===specs[i][1].split(",").length?specs[i][2](a):NaN;}
if(typeof module!=="undefined")module.exports={specs,calculate};
if(typeof document==="undefined")return;
const host=document.getElementById("calculatorList");
const faTitles=["تصحیح WBC","شمارش مطلق نوتروفیل","شمارش مطلق سلول","رتیکولوسیت تصحیح‌شده","شاخص تولید رتیکولوسیت","شمارش مطلق رتیکولوسیت","MCV","MCH","MCHC","شاخص منتزر","RDWI","Shine & Lal","تصحیح رقت پلاکت","IPF مطلق","نسبت میلوئید به اریتروئید"];
const labels={"WBC":"WBC","NRBC per 100 WBC":"NRBC در ۱۰۰ گلبول سفید","Neutrophils %":"درصد نوتروفیل سگمانته","Bands %":"درصد باند","Cell %":"درصد سلول","Reticulocytes %":"درصد رتیکولوسیت","Patient Hct %":"هماتوکریت بیمار (%)","Reference Hct %":"هماتوکریت مرجع (%)","Maturation factor":"ضریب بلوغ","Dilution factor":"ضریب رقت","Myeloid cells":"سلول میلوئید","Erythroid cells":"سلول اریتروئید"};
Object.assign(labels,{"WBC (10³/µL)":"گلبول سفید (10³/µL)","RBC (10⁶/µL)":"گلبول قرمز (10⁶/µL)","Hct %":"هماتوکریت (%)","Hb (g/dL)":"هموگلوبین (g/dL)","RDW-CV %":"RDW-CV (%)","Measured PLT (10³/µL)":"پلاکت اندازه‌گیری‌شده (10³/µL)","PLT (10³/µL)":"پلاکت (10³/µL)","IPF %":"درصد پلاکت نابالغ"});
const faNotes=["فقط اگر شمارش دستگاه شامل NRBC باشد.","در صورت نیاز از WBC تصحیح‌شده استفاده کنید.","برای لنفوسیت و سایر جمعیت‌های افتراقی کاربرد دارد.","هماتوکریت مرجع باید متناسب با بیمار باشد.","از ضریب بلوغ معتبر آزمایشگاه استفاده کنید؛ بدون آستانه تشخیصی خودکار.","شمارش مطلق رتیکولوسیت.","فلگ‌های دستگاه را بررسی کنید.","فلگ‌های دستگاه را بررسی کنید.","فلگ‌های دستگاه را بررسی کنید.","صرفاً شاخص غربالگری، نه تشخیص.","صرفاً شاخص غربالگری.","صرفاً شاخص غربالگری.","فقط اگر دستگاه قبلاً رقت را تصحیح نکرده باشد.","با محدوده مرجع اختصاصی دستگاه تفسیر شود.","افتراق مغز استخوان؛ معیارهای شمارش آزمایشگاه رعایت شود."];
specs.forEach((s,i)=>{const d=document.createElement("details");d.className="card";d.innerHTML='<summary>'+s[0]+'</summary><p class="sub">'+s[4]+'</p><div class="row-inputs">'+s[1].split(",").map(x=>'<label>'+x+'<input type="number" min="0" step="any"></label>').join("")+'</div><output aria-live="polite">—</output><p class="sub">'+s[5]+'</p>';d.oninput=()=>{const a=[...d.querySelectorAll("input")].map(x=>x.value===""?NaN:Number(x.value));const r=calculate(i,a);d.querySelector("output").textContent=Number.isFinite(r)?r.toFixed(2)+" "+s[3]:"—";};host.append(d);function lang(){const fa=db.lang!=="en";d.querySelector("summary").textContent=fa?faTitles[i]:s[0];d.querySelectorAll("p.sub")[1].textContent=fa?faNotes[i]:s[5];d.querySelectorAll("label").forEach((l,j)=>{const x=s[1].split(",")[j];l.firstChild.nodeValue=fa?(labels[x]||x):x;});}document.addEventListener("hemo-language",lang);lang();});
})(globalThis);
