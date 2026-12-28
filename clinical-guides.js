/* Offline decision support. ICSH 2015 Table 1; ICSH 2021 schistocytes; WHO 2025 meningitis. */
(function(root){
"use strict";
const rules=Object.create(null);
const group=(ids,min,upper,kind="RBC")=>ids.split(" ").forEach(id=>rules[id]=Object.freeze({min,upper,kind}));
group("aniso micro macro hypo",11,20);
group("oval_macro",2,5);
group("polychrom acantho burr ellipto oval sphero stomato target tear baso_stip",5,20);
group("bite blister contracted sickle",1,2);
group("hj pappen",2,3);
group("schisto",1,2);
group("dohle",2,4,"NEUT");
group("toxic_gran toxic_vac agranular",4,8,"NEUT");
group("giant_plt",11,20,"PLT");
Object.freeze(rules);
const number=v=>typeof v==="number"&&Number.isFinite(v)?v:typeof v==="string"&&v.trim()!==""&&Number.isFinite(Number(v))?Number(v):null;
function grade(id,found,examined,adequate=false){
 const r=rules[id],f=number(found),n=number(examined);
 if(!r)return {status:"unsupported"};
 if(!Number.isSafeInteger(f)||!Number.isSafeInteger(n)||n<=0||f<0||f>n)return {status:"invalid"};
 const percent=100*f/n;
 if(r.kind==="RBC"?n<1000:adequate!==true)return {status:"insufficient",percent};
 return {status:"ok",percent,grade:f===0?null:percent>r.upper?"3+":percent>=r.min?"2+":id==="schisto"?"1+":"Present"};
}
function cleanEvidence(input,grades){
 const out={};
 for(const id of Object.keys(rules)){
  const e=input?.[id];if(!e||e.scheme!=="ICSH2015")continue;
  const r=grade(id,e.found,e.examined,e.adequate);
  if(r.status==="ok"&&r.grade&&r.grade===grades?.[id])out[id]={scheme:"ICSH2015",found:Number(e.found),examined:Number(e.examined),adequate:e.adequate===true};
 }
 return out;
}
function evidenceText(id,e,g,fa=false){
 const v=cleanEvidence({[id]:e},{[id]:g})[id];if(!v)return "";
 const p=(100*v.found/v.examined).toLocaleString("en-US",{maximumFractionDigits:4});
 return " ("+v.found+"/"+v.examined+" = "+p+"%; ICSH 2015"+(g==="Present"?(fa?"؛ زیر آستانه گریدبندی":"; below grading threshold"):"")+")";
}
const cues={
 micro:["Smaller RBCs; correlate with MCV; distinguish from small dense spherocytes.","گلبول‌های قرمز کوچک‌تر؛ با MCV تطبیق دهید و از اسفروسیت کوچک و متراکم افتراق دهید."],
 macro:["Large RBCs; distinguish round from oval macrocytes; correlate with MCV.","گلبول‌های قرمز بزرگ؛ نوع گرد و ماکرو-اوال را افتراق دهید و MCV را بررسی کنید."],
 oval_macro:["Large oval RBCs; assess hypersegmented neutrophils and clinical context.","گلبول قرمز بزرگ و بیضوی؛ نوتروفیل هیپرسگمانته و زمینه بالینی بررسی شود."],
 aniso:["Variation in RBC size; correlate with RDW.","اختلاف اندازه گلبول‌های قرمز؛ با RDW تطبیق دهید."],
 hypo:["Increased central pallor (more than one third of diameter); correlate with MCH.","افزایش رنگ‌پریدگی مرکزی (بیش از یک‌سوم قطر)؛ با MCH تطبیق دهید."],
 target:["Central hemoglobinized area surrounded by pallor and a peripheral rim. Consider hemoglobinopathy and other causes.","مرکز هموگلوبینه، حلقه روشن و حاشیه رنگی؛ هموگلوبینوپاتی و علل دیگر بررسی شوند."],
 sphero:["Dense round RBCs lacking central pallor; consider hemolysis workup when appropriate.","گلبول گرد و متراکم بدون رنگ‌پریدگی مرکزی؛ در صورت تناسب، بررسی همولیز مدنظر باشد."],
 ellipto:["Elongated oval or cigar-shaped RBCs; distinguish pencil cells and assess distribution.","گلبول کشیده یا سیگاری‌شکل؛ از پنسل سل افتراق دهید و توزیع را بررسی کنید."],
 oval:["Oval RBCs; note size and accompanying abnormalities.","گلبول بیضوی؛ اندازه و یافته‌های همراه را بررسی کنید."],
 pencil:["Thin elongated RBCs; may accompany iron deficiency; describe according to local SOP.","گلبول باریک و کشیده؛ ممکن است همراه فقر آهن باشد؛ طبق SOP گزارش کنید."],
 tear:["Teardrop-shaped RBCs; distinguish preparation artefact (tails oriented alike).","گلبول اشکی؛ از آرتیفکت تهیه لام با جهت یکسان دم‌ها افتراق دهید."],
 schisto:["Fragments with sharp angles/straight borders, including appropriate helmet forms. Count each qualifying RBC once; report the percentage. ICSH 2021: >1% in adults/term neonates, >5% in preterm neonates is suspicious in context.","قطعات دارای زاویه تیز یا لبه مستقیم، از جمله فرم‌های هلمت واجد معیار؛ هر سلول را یک بار بشمارید و درصد را گزارش کنید. طبق ICSH 2021 بیش از ۱٪ در بزرگسال/نوزاد ترم و بیش از ۵٪ در نوزاد نارس در زمینه مناسب مشکوک است."],
 helmet:["Assess as a potential schistocyte by ICSH criteria; avoid duplicate counts.","در صورت داشتن معیار ICSH به‌عنوان شیستوسیت بررسی شود؛ از شمارش تکراری پرهیز کنید."],
 sickle:["Elongated curved RBCs with pointed ends; confirm with appropriate hemoglobin studies.","گلبول کشیده خمیده با انتهای نوک‌تیز؛ با بررسی مناسب هموگلوبین تأیید شود."],
 acantho:["Irregularly spaced projections of unequal length.","زوائد نامنظم با فاصله و طول متفاوت."],
 burr:["Numerous short, regularly spaced projections; consider artefact.","زوائد کوتاه و نسبتاً منظم؛ آرتیفکت بررسی شود."],
 stomato:["Slit-like central pallor; assess preparation artefact.","رنگ‌پریدگی مرکزی شکاف‌مانند؛ آرتیفکت بررسی شود."],
 bite:["One or more semicircular defects at the RBC edge.","یک یا چند فرورفتگی نیم‌دایره‌ای در حاشیه RBC."],
 blister:["Peripheral clear vacuole-like area with displaced hemoglobin.","ناحیه روشن حاشیه‌ای شبیه تاول با جابه‌جایی هموگلوبین."],
 contracted:["Dense irregularly contracted RBCs; assess alongside other hemolytic changes.","گلبول متراکم و منقبض نامنظم؛ همراه سایر تغییرات همولیتیک بررسی شود."],
 polychrom:["Blue-grey staining of young RBCs; correlate with reticulocyte count.","رنگ آبی خاکستری گلبول جوان؛ با شمارش رتیکولوسیت تطبیق دهید."],
 poikilo:["Variation in shape; identify and report the specific shapes where possible.","اختلاف شکل؛ تا حد امکان شکل‌های مشخص را جداگانه گزارش کنید."],
 hyper:["Reduced or absent central pallor; assess cell shape, staining and MCHC before interpretation.","کاهش یا فقدان رنگ‌پریدگی مرکزی؛ شکل سلول، رنگ‌آمیزی و MCHC بررسی شود."],
 ghost:["Pale residual RBC membranes; exclude preparation artefact.","غشاهای رنگ‌پریده باقیمانده RBC؛ آرتیفکت بررسی شود."],
 pinched:["RBC with a constriction or mushroom-like outline; document shape and other findings.","گلبول قرمز با فرورفتگی یا شکل قارچی؛ شکل و یافته‌های همراه ثبت شود."],
 hj:["Discrete round nuclear remnant, typically a single dense inclusion.","باقی‌مانده گرد و متراکم هسته، معمولاً به‌شکل یک انکلوزیون."],
 baso_stip:["Multiple fine or coarse blue-purple cytoplasmic granules.","گرانول‌های متعدد ریز یا درشت آبی ـ بنفش سیتوپلاسمی."],
 pappen:["Small clustered granules, often peripheral; iron stain can confirm.","گرانول‌های کوچک خوشه‌ای، اغلب محیطی؛ رنگ‌آمیزی آهن می‌تواند تأیید کند."],
 rouleaux:["Coin-stack arrangement; distinguish true agglutination.","آرایش سکه‌ای؛ از آگلوتیناسیون واقعی افتراق دهید."],
 agglut:["Irregular RBC clusters; correlate with analyzer and sample checks.","خوشه‌های نامنظم RBC؛ با فلگ دستگاه و کنترل نمونه تطبیق دهید."]
};
function csf(input={}){
 const values={},errors=[];
 for(const k of ["wbc","rbc","protein","glucose","blood","neut","lymph","other"]){
  const v=input[k],n=number(v);
  if(v!=null&&String(v).trim()!==""&&(n===null||n<0||(["neut","lymph","other"].includes(k)&&n>100)||k==="blood"&&n===0))errors.push(k);
  else if(n!==null)values[k]=n;
 }
 const has=k=>Object.hasOwn(values,k),v=values,fullDiff=["neut","lymph","other"].every(has),anyDiff=["neut","lymph","other"].some(has);
 if(fullDiff&&Math.abs(v.neut+v.lymph+v.other-100)>0.01)errors.push("diff");
 if(fullDiff&&v.wbc===0)errors.push("zeroDiff");
 const ratio=has("glucose")&&has("blood")&&v.blood>0?v.glucose/v.blood:null;
 const adult=input.population==="adult",paired=input.paired===true,comments=[],flags=[];
 if(input.gram==="seen")flags.push("gram");
 if(!adult)comments.push("scope");
 if(anyDiff&&!fullDiff)comments.push("incompleteDiff");
 if(ratio!==null&&!paired)comments.push("unpaired");
 if(errors.length)return {values,errors,ratio,ratioConfirmed:false,comments,flags};
 if(!adult)return {values,errors,ratio,ratioConfirmed:false,comments,flags};
 const low=paired&&ratio!==null&&ratio<=.4, borderline=paired&&ratio!==null&&ratio>.4&&ratio<.5, preserved=paired&&ratio!==null&&ratio>=.5&&ratio<=.8;
 const pleo=has("wbc")&&v.wbc>5,protein=has("protein")&&v.protein>45,rbc=has("rbc")&&v.rbc>5;
 if(has("wbc"))comments.push(pleo?"wbcHigh":"wbcWithin");
 if(protein)comments.push("proteinHigh");
 if(rbc)comments.push("rbcHigh");
 if(low)comments.push("ratioLow");
 if(borderline)comments.push("ratioBorder");
 if(pleo&&fullDiff&&v.neut>50&&low&&protein){flags.push("bacterial");comments.push("bacterial");}
 else if(pleo&&fullDiff&&v.lymph>50&&low&&protein)comments.push("lymphLow");
 else if(pleo&&fullDiff&&v.lymph>50&&preserved&&has("protein"))comments.push("viralPossible");
 else if(pleo&&fullDiff&&v.neut>50)comments.push("neutPattern");
 else if(pleo&&fullDiff&&v.lymph>50)comments.push("lymphPattern");
 if(input.gram==="none")comments.push("gramNegative");
 comments.push("limits");
 return {values,errors,ratio,ratioConfirmed:paired,comments,flags};
}
const api=Object.freeze({rules,cues,grade,cleanEvidence,evidenceText,csf});
if(typeof module==="object"&&module.exports)module.exports=api;
root.HemoClinical=api;
})(globalThis);
