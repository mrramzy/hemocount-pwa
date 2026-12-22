(function(){
const valid=(...a)=>a.every(x=>Number.isFinite(x)&&x>=0);
const ratio=(n,d,k)=>valid(n,d,k)&&d>0?n/d*k:NaN;
const chamber=(n,d,a,h)=>valid(n,d,a,h)&&d>=1&&a>0&&h>0?n*d/(a*h):NaN;
const methods=[
["Platelets — oil immersion","Total platelets,Fields counted,Validated factor (/µL)",a=>ratio(...a),"Count representative monolayer fields at 100× oil; inspect feather edge for clumps. Use a locally validated factor; field number alone cannot establish it."],
["Platelets — Fonio ratio","Platelets counted,RBC counted,RBC count (10⁶/µL)",a=>ratio(a[0],a[1],a[2]*1e6),"Count platelets and RBC in the same representative areas. Requires reliable RBC count."],
["Platelets — Hb estimate","Platelets counted,Fields counted,Hb (g/dL)",a=>ratio(a[0],a[1],a[2]*1000),"Published alternative estimate; not a reference method. Validate locally."],
["Neubauer — RBC / WBC / PLT","Cells counted,Dilution factor,Total counted area (mm²),Chamber depth (mm)",a=>chamber(...a),"Improved Neubauer nominal depth 0.1 mm. Example areas: RBC five central groups = 0.2 mm²; WBC four corner squares = 4 mm²; PLT central square = 1 mm². Sum area for all counted chambers. Use SOP-specific dilution, preparation and boundary rule."],
["Microscope field diameter","Eyepiece field number (mm),Objective magnification,Intermediate magnification",a=>ratio(a[0],a[1]*a[2],1),"Diameter in mm = eyepiece field number ÷ (objective × intermediate magnification). Independent optical check; does not change platelet estimates. Changing optics requires local factor revalidation."]
];
if(typeof module!=="undefined")module.exports={ratio,chamber,methods};
if(typeof document==="undefined")return;
const host=document.getElementById("calculatorList");
const manualFa=[
["پلاکت — میدان روغنی",["مجموع پلاکت","تعداد میدان","ضریب معتبر (/µL)"],"میدان‌های نماینده تک‌لایه با عدسی روغنی ۱۰۰× را بشمارید و انتهای اسمیر را از نظر تجمع بررسی کنید. ضریب به اعتبارسنجی محلی نیاز دارد؛ شماره میدان به‌تنهایی کافی نیست."],
["پلاکت — نسبت فونیـو",["پلاکت شمارش‌شده","گلبول قرمز شمارش‌شده","تعداد گلبول قرمز (10⁶/µL)"],"پلاکت و گلبول قرمز را در نواحی یکسان بشمارید؛ به شمارش معتبر RBC نیاز است."],
["پلاکت — تخمین با هموگلوبین",["پلاکت شمارش‌شده","تعداد میدان","هموگلوبین (g/dL)"],"روش تخمین جایگزین منتشرشده، نه روش مرجع؛ اعتبارسنجی محلی لازم است."],
null,
["قطر میدان میکروسکوپ",["شماره میدان چشمی (mm)","بزرگنمایی عدسی شیئی","بزرگنمایی واسط"],"قطر میدان = شماره میدان چشمی ÷ (بزرگنمایی عدسی شیئی × بزرگنمایی واسط). کنترل مستقل اپتیکی؛ برآورد پلاکت را تغییر نمی‌دهد. تغییر اپتیک نیازمند اعتبارسنجی مجدد ضریب است."]
];
function makeManualCard(s,i){const d=document.createElement("details");d.className="card";d.innerHTML='<summary>'+s[0]+'</summary><p class="sub">'+s[3]+'</p><div class="row-inputs">'+s[1].split(",").map(x=>'<label>'+x+'<input type="number" min="0" step="any"></label>').join("")+'</div><output dir="ltr" aria-live="polite">—</output>';d.oninput=()=>{const a=[...d.querySelectorAll("input")].map(x=>x.value===""?NaN:Number(x.value));const r=i===4&&a[0]<=0?NaN:s[2](a);d.querySelector("output").textContent=Number.isFinite(r)?r.toLocaleString("en-US",{maximumFractionDigits:3})+(i===4?" mm":" /µL"):"—";};function lang(){const fa=db.lang!=="en",m=manualFa[i];d.querySelector("summary").textContent=fa?m[0]:s[0];d.querySelector("p").textContent=fa?m[2]:s[3];d.querySelectorAll("label").forEach((l,j)=>l.firstChild.nodeValue=fa?m[1][j]:s[1].split(",")[j]);}document.addEventListener("hemo-language",lang);lang();return d;}
methods.forEach((s,i)=>{if(i!==3)host.append(makeManualCard(s,i));});
document.addEventListener("hemo-manual-platelet-cards",e=>{if(e.detail instanceof Element)methods.slice(0,3).forEach((s,i)=>e.detail.append(makeManualCard(s,i)));});
const n=document.createElement("details");n.className="card";n.innerHTML='<summary>Neubauer / نئوبار</summary><label>Cell type / نوع سلول<select><option value="w">WBC</option><option value="r">RBC</option><option value="p">PLT</option><option value="c">CSF WBC / گلبول سفید</option><option value="cr">CSF RBC / گلبول قرمز</option></select></label><p class="sub" id="chGuide"></p><label>Cells / تعداد سلول<input type="number" min="0" step="1"></label><label>Dilution / ضریب رقت<input type="number" min="1" step="any"></label><label>Area / مساحت (mm²)<input type="number" min="0" step="any"></label><output dir="ltr"></output>';host.append(n);n.dataset.counterMode="neub";
const sel=n.querySelector("select"),[count,dil,area]=n.querySelectorAll("input"),guide=n.querySelector("#chGuide");
function preset(){const p={w:[20,4,"چهار مربع گوشه / 4 corner squares"],r:[200,.2,"پنج گروه مرکزی / 5 central groups"],p:[100,1,"مربع مرکزی / central square"],c:[1,9,"۹ مربع بزرگ، نمونه بدون رقت / 9 large squares, undiluted"],cr:[1,9,"۹ مربع بزرگ، شمارش RBC بدون رقت / 9 large squares, undiluted"]}[sel.value];dil.value=p[0];area.value=p[1];chGuide();calc();}
function chGuide(){const fa=db.lang!=="en",field={w:["4 corner squares","چهار مربع گوشه"],r:["5 central groups","پنج گروه مرکزی"],p:["central square","مربع مرکزی"],c:["9 large squares, undiluted","۹ مربع بزرگ، بدون رقت"],cr:["9 large squares, undiluted RBC","۹ مربع بزرگ، شمارش RBC بدون رقت"]}[sel.value];guide.textContent=field[+fa]+(fa?" — مثال قابل تغییر طبق SOP آزمایشگاه؛ عمق 0.1 mm.":" — editable example; verify with laboratory SOP. Depth 0.1 mm.");}
function chLang(){const fa=db.lang!=="en";n.querySelector("summary").textContent=fa?"نئوبار":"Neubauer";n.querySelectorAll("label").forEach((l,i)=>l.firstChild.nodeValue=(fa?["نوع سلول","تعداد سلول","ضریب رقت","مساحت (mm²)"]:["Cell type","Cells","Dilution factor","Area (mm²)"])[i]);[...sel.options].forEach((option,i)=>option.textContent=(fa?["WBC","RBC","PLT","گلبول سفید CSF","گلبول قرمز CSF"]:["WBC","RBC","PLT","CSF WBC","CSF RBC"])[i]);chGuide();}
document.addEventListener("hemo-language",chLang);chLang();
function calc(){const a=Number(area.value),d=Number(dil.value),v=count.value===""?NaN:chamber(Number(count.value),d,a,.1);n.querySelector("output").textContent=Number.isFinite(v)?v.toLocaleString("en-US")+" /µL | × "+(d/(a*.1)).toFixed(2):"—";}sel.onchange=preset;n.oninput=calc;preset();
// CSF worksheet: present numeric data and units as isolated LTR values; do not
// change any formula or connect this stand-alone worksheet to the CBC review.
const csf=document.createElement("details");csf.className="card";csf.id="csfCalculator";
const csfFields=[
 ["Protein","پروتئین","mg/dL"],["CSF glucose","گلوکز مایع مغزی‌نخاعی","mg/dL"],
 ["Blood glucose","گلوکز خون","mg/dL"],["CSF WBC","گلبول سفید مایع مغزی‌نخاعی","/µL"],
 ["Neutrophils","نوتروفیل","%"],["Lymphocytes","لنفوسیت","%"],["Other cells","سایر سلول‌ها","%"]
];
const csfResults=[
 ["Protein (converted)","پروتئین (تبدیل واحد)"],["CSF / blood glucose ratio","نسبت گلوکز مایع به خون"],
 ["Absolute neutrophils","نوتروفیل مطلق"],["Absolute lymphocytes","لنفوسیت مطلق"],["Absolute other cells","سایر سلول‌های مطلق"]
];
const csfField=i=>'<label class="csf-field"><span class="csf-field-title"><span data-csf-label="'+i+'"></span> <bdi dir="ltr" class="csf-unit">('+csfFields[i][2]+')</bdi></span><input id="csfInput'+i+'" type="number" inputmode="decimal" min="0" '+(i>=4?'max="100" ':'')+'step="any"></label>';
const csfResult=i=>'<div class="csf-result"><span class="csf-result-label" data-csf-result="'+i+'"></span><output id="csfResult'+i+'" aria-live="polite"><bdi dir="ltr">—</bdi></output></div>';
csf.innerHTML='<summary></summary><p class="sub calc-note" id="csfGuide"></p><div class="csf-section"><h4 id="csfChemistryTitle"></h4><div class="row-inputs csf-fields">'+[0,1,2].map(csfField).join("")+'</div><div class="csf-results">'+[0,1].map(csfResult).join("")+'</div></div><div class="csf-section"><h4 id="csfDifferentialTitle"></h4><div class="row-inputs csf-fields">'+[3,4,5,6].map(csfField).join("")+'</div><p id="csfWarning" class="csf-warning" role="status" hidden></p><div class="csf-results">'+[2,3,4].map(csfResult).join("")+'</div></div>';
host.append(csf);
const cq=id=>csf.querySelector("#"+id);
function csfRender(){
 const fa=db.lang!=="en";
 csf.querySelector("summary").textContent=fa?"مایع مغزی‌نخاعی — شیمی و افتراق سلولی":"CSF — Chemistry & differential";
 cq("csfGuide").textContent=fa?"مقادیر اندازه‌گیری‌شده را وارد کنید تا تبدیل واحد پروتئین، نسبت گلوکز و تعداد مطلق سلول‌ها محاسبه شود. برای مقایسه گلوکز، نمونه خون با زمان نمونه‌گیری مناسب وارد شود. این کاربرگ مستقل است و به بازبینی CBC یا گزارش ذخیره‌شده منتقل نمی‌شود.":"Enter measured values to calculate protein unit conversion, glucose ratio and absolute differential counts. Use an appropriately timed blood glucose sample. This independent worksheet does not feed CBC review or saved reports.";
 cq("csfChemistryTitle").textContent=fa?"بیوشیمی":"Chemistry";
 cq("csfDifferentialTitle").textContent=fa?"افتراق سلولی":"Cell differential";
 csf.querySelectorAll("[data-csf-label]").forEach(el=>el.textContent=csfFields[Number(el.dataset.csfLabel)][+fa]);
 csf.querySelectorAll("[data-csf-result]").forEach(el=>el.textContent=csfResults[Number(el.dataset.csfResult)][+fa]);
 const a=[...csf.querySelectorAll("input")].map(x=>x.value===""?NaN:Number(x.value));
 const percent=a.slice(4),complete=percent.every(Number.isFinite),sum=percent.reduce((x,y)=>x+y,0);
 const differentialValid=complete&&percent.every(x=>x>=0&&x<=100)&&Math.abs(sum-100)<.01;
 const values=[valid(a[0])?(a[0]/100).toFixed(3)+" g/L":"—",valid(a[1],a[2])&&a[2]>0?(a[1]/a[2]).toFixed(3):"—",...percent.map(v=>valid(a[3])&&differentialValid?(a[3]*v/100).toFixed(2)+" /µL":"—")];
 values.forEach((v,i)=>{const el=cq("csfResult"+i).querySelector("bdi");if(el.textContent!==v)el.textContent=v;});
 const warning=cq("csfWarning");warning.hidden=!complete||differentialValid;warning.textContent=fa?"درصد هر گروه باید بین صفر و ۱۰۰ و مجموع افتراق ۱۰۰٪ باشد.":"Each percentage must be between 0 and 100 and the differential must total 100%.";
}
csf.oninput=csfRender;document.addEventListener("hemo-language",csfRender);csfRender();
const refs=document.createElement("p");refs.className="sub";refs.innerHTML='Reading: <a href="https://eclinpath.com/hematology/tests/platelet-count/" target="_blank" rel="noopener">eClinpath</a> · <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9506600/" target="_blank" rel="noopener">Platelet estimation study</a> · <a href="https://clsjournal.ascls.org/content/20/3/154" target="_blank" rel="noopener">Hb-based method</a>. Clinical source review pending.';document.getElementById("calculatorReferences").append(refs);function refLang(){const fa=db.lang!=="en";refs.firstChild.nodeValue=fa?"منابع: ":"Reading: ";refs.lastChild.nodeValue=fa?"؛ اعتبارسنجی بالینی محلی لازم است.":". Local clinical validation required.";}document.addEventListener("hemo-language",refLang);refLang();
})();