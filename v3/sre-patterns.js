// Local review aids. Every returned comment carries its evidence and limitations.
// Rule precedence and selection are product heuristics, not validated diagnostic criteria.
(function(root){
"use strict";
const references={
 leukocytes:["AFP · Leukocytosis","https://www.aafp.org/pubs/afp/issues/2015/1201/p1004.html"],
 micro:["AFP · Microcytosis","https://www.aafp.org/afp/2010/1101/p1117"],
 iron:["ARUP · Microcytic anemia","https://arupconsult.com/sites/default/files/Microcytic_Anemia_Testing_Algorithm.pdf"],
 hemoglobin:["EMQN · Haemoglobinopathies","https://pmc.ncbi.nlm.nih.gov/articles/PMC4666573/"],
 indices:["Hoffmann et al. · Screening indices","https://pubmed.ncbi.nlm.nih.gov/26536581/"],
 quality:["Gulati et al. · CBC interference","https://pmc.ncbi.nlm.nih.gov/articles/PMC9057813/"],
 macro:["Merck · Megaloblastic anemia","https://www.merckmanuals.com/professional/hematology/anemias-caused-by-deficient-erythropoiesis/megaloblastic-macrocytic-anemias"]
};
const pair=(fa,en)=>({fa,en});
const bank={
 granulocytes:pair("گرانولوسیت‌های نارس و تغییرات توکسیک","Immature granulocytes and toxic changes"),
 granulocyteText:pair("در دیفرانسیل دستی پیش‌سازهای گرانولوسیتی و در اسمیر تغییرات توکسیک نوتروفیل ثبت شده‌اند. الگوی بلوغ و زمینه بالینی بررسی شوند. این یافته‌ها علت را مشخص نمی‌کنند.","The manual differential includes granulocytic precursors with toxic neutrophil changes recorded on the smear. Review maturation and clinical context. These findings are nonspecific."),
 wbcHigh:pair("تعداد WBC نیز بالاتر از محدوده مرجع است.","WBC also exceeds the supplied interval."),
 mixedLimit:pair("RDW بالا و اختلاف جهت شاخص‌های غربالگری، هم‌زمانی دو علت را ثابت نمی‌کنند.","An increased RDW and discordant screening indices do not establish coexistence."),
 smear:pair("میکروسیتوز در اسمیر","Microcytosis on smear"),
 smearText:pair("میکروسیتوز در اسمیر ثبت شده است. برای ارزیابی کم‌خونی، Hb و MCV را با محدوده‌های مناسب نمونه تطبیق دهید.","Microcytosis was recorded on the smear. Compare Hb and MCV with applicable reference intervals to assess for anemia."),
 size:pair("کاهش حجم متوسط گلبول قرمز","Low mean cell volume"),
 sizeText:pair("MCV پایین است. برای بررسی کم‌خونی و علت میکروسیتوز، وضعیت Hb و ذخایر آهن را در نظر بگیرید.","MCV is low. Review Hb and iron status when assessing the cause of microcytosis."),
 micro:pair("کم‌خونی میکروسیتیک","Microcytic anemia"),
 microText:pair("Hb و MCV کمتر از محدوده مرجع نمونه‌اند.","Hb and MCV are below the applicable reference intervals."),
 trait:pair("بررسی احتمال ناقل بودن تالاسمی","Review for thalassemia trait"),
 traitText:pair("در زمینه کم‌خونی میکروسیتیک، بالا بودن تعداد RBC با الگوی تالاسمی مینور سازگار است.","In this microcytic anemia, the elevated RBC count is compatible with a thalassemia trait pattern."),
 overlap:pair("بررسی هم‌زمان تالاسمی مینور و فقر آهن","Review for thalassemia trait and coexisting iron deficiency"),
 overlapText:pair("در کم‌خونی میکروسیتیک با تعداد RBC بالا، احتمال تالاسمی مینور مطرح است. با توجه به افزایش RDW و کاهش MCH، فقر آهن همراه نیز بررسی شود.","Microcytic anemia with an elevated RBC count raises the possibility of thalassemia trait. With increased RDW and low MCH, evaluate for coexisting iron deficiency."),
 iron:pair("بررسی وضعیت آهن","Iron status review"),
 ironText:pair("کم‌خونی میکروسیتیک همراه با RDW بالا و MCH پایین دیده می‌شود. بررسی فقر آهن در اولویت است.","Microcytic anemia with increased RDW and low MCH is present. Prioritize assessment of iron status."),
 nonspecific:pair("RDW بالا اختصاصی نیست. CBC به‌تنهایی هم‌زمانی دو علت را تأیید نمی‌کند.","An elevated RDW is nonspecific. CBC alone cannot establish coexistence."),
 unresolved:pair("شاخص‌های CBC برای تعیین علت کافی نیستند.","CBC indices alone cannot establish the cause."),
 discordant:pair("جهت شاخص‌های غربالگری یکسان نیست. این اختلاف به‌تنهایی شاهد هم‌زمانی دو بیماری نیست.","Screening indices disagree. Discordance alone does not establish a mixed cause."),
 ironCheck:pair("فریتین و اشباع ترانسفرین با توجه به وضعیت التهاب بررسی شوند.","Review ferritin and transferrin saturation in the context of inflammation."),
 hbCheck:pair("در صورت تداوم شک به تالاسمی، آنالیز هموگلوبین شامل HbA₂ و HbF بررسی شود.","If suspicion persists, review hemoglobin analysis including HbA₂ and HbF."),
 ironKnown:pair("فقر آهن طبق ارزیابی ثبت‌شده تأیید شده است.","Iron deficiency is documented in the supplied workup."),
 knownOverlap:pair("فقر آهن تأییدشده و بررسی تالاسمی همراه","Documented iron deficiency with possible thalassemia trait"),
 knownOverlapText:pair("فقر آهن ثبت شده است. وجود کم‌خونی میکروسیتیک با RBC بالا، بررسی تالاسمی همراه را نیز مطرح می‌کند.","Iron deficiency is documented. Microcytic anemia with an elevated RBC count also warrants evaluation for coexisting thalassemia trait."),
 repeat:pair("اگر نتیجه غربالگری هموگلوبینوپاتی مرزی یا نامشخص باشد، پس از جبران فقر آهن بازبینی شود.","If hemoglobinopathy screening is borderline or inconclusive, consider reassessment once iron replete."),
 adequate:pair("طبق ارزیابی ثبت‌شده، ذخایر آهن کافی است. سایر علل میکروسیتوز بررسی شوند.","Iron stores are documented as adequate. Review other causes of microcytosis."),
 conflict:pair("ناهمخوانی اندازه سلول‌ها","Cell size discrepancy"),
 conflictText:pair("اندازه‌های ثبت‌شده در اسمیر و میانگین حجم سلول‌ها ممکن است نشان‌دهنده جمعیت‌های متفاوت باشند. پیش از تفسیر، اسمیر، هیستوگرام و مشخصات نمونه را بررسی کنید.","The recorded cell sizes and mean cell volume may reflect different red cell populations. Verify the smear, histogram and specimen identity before interpretation."),
 artifact:pair("تداخل احتمالی در اندکس‌های RBC","Possible red cell index interference"),
 artifactText:pair("آگلوتیناسیون ثبت شده است. اعتبار تعداد RBC و اندکس‌های وابسته را پیش از تفسیر طبق دستورالعمل آزمایشگاه بررسی کنید.","Agglutination was recorded. Verify RBC count and related indices under the laboratory protocol before interpretation."),
 platelet:pair("احتمال کاهش کاذب پلاکت","Possible spurious low platelet count"),
 plateletText:pair("تعداد پلاکت پایین است و تجمع یا ستلایتیسم در اسمیر ثبت شده است. پیش از گزارش، اعتبار شمارش پلاکت را طبق دستورالعمل آزمایشگاه بررسی کنید.","The platelet count is low with aggregates or satellitism recorded on smear. Verify count reliability per laboratory protocol before reporting."),
 plateletFlag:pair("همراه با شمارش پایین پلاکت، دستگاه فلگ تجمع داده است. وجود تجمع را در اسمیر بررسی کنید.","A low platelet count accompanies an analyzer clump flag. Check for aggregates on the smear."),
 macro:pair("کم‌خونی ماکروسیتیک و نوتروفیل‌های هیپرسگمانته","Macrocytic anemia with hypersegmented neutrophils"),
 macroText:pair("این ترکیب بررسی تغییرات مگالوبلاستیک را مطرح می‌کند. وضعیت ویتامین B12، فولات و سایر علل ماکروسیتوز بررسی شود.","This combination warrants review for megaloblastic changes. Assess vitamin B12, folate and other causes of macrocytosis."),
 target:pair("تارگت‌سل در اسمیر ثبت شده است.","Target cells were recorded on the smear."),
 hypo:pair("هیپوکرومی در اسمیر ثبت شده است.","Hypochromia was recorded on the smear."),
 context:pair("در صورت تناسب بالینی، زمینه کاربرد شاخص‌های افتراقی را تأیید کنید.","Confirm the screening context if appropriate."),
 add:pair("برای تکمیل بازبینی، مقدار و محدوده مرجع را بررسی کنید","Check values and applicable intervals for")
};
function evaluate(facts,indices,options={},differential={}){
 const g=options.morphology||{}, flags=options.flags||{}, comments=[];
 const has=k=>["1+","2+","3+","4+","Present","+"].includes(g[k]);
 const low=k=>facts[k].status==="low", high=k=>facts[k].status==="high";
 const usable=k=>["within","low","high"].includes(facts[k].status);
 const iron=["deficient","adequate"].includes(options.ironStatus)?options.ironStatus:"unknown";
 const screened=options.microcyticContextConfirmed===true||options.adultScreeningPreview===true;
 const conflict=(has("micro")&&has("macro"))||(high("MCV")&&has("micro"))||(low("MCV")&&has("macro"));
 const blocked=has("agglut")||conflict;
 const dirs=new Set(indices.map(i=>i.direction));
 const discordant=dirs.has("btt")&&dirs.has("ida");
 function emit(id,keys,cbc,morph,sources,extra={}){
  const evidence=cbc.filter(usable).map(key=>({kind:"cbc",key,value:facts[key].value,status:facts[key].status}));
  for(const key of morph.filter(has))evidence.push({kind:"smear",key,value:g[key]});
  comments.push({id,keys,evidence,sources,missing:[],priority:false,...extra});
 }
 if(low("PLT")&&(has("plt_clump")||has("plt_sat")||flags.plateletClumps===true)){
  const observed=has("plt_clump")||has("plt_sat");
  emit("platelet",[observed?"plateletText":"plateletFlag"],["PLT"],["plt_clump","plt_sat"],["quality"],{priority:true});
  if(!observed)comments.at(-1).evidence.push({kind:"flag",key:"plateletClumps"});
 }
 const immature=["promyelo","myelo","metamyelo"].filter(k=>differential[k]?.count>0);
 const toxic=["toxic_gran","toxic_vac","dohle"];
 if(immature.length&&toxic.some(has)&&!differential.blast?.count&&!has("auer")){
  const elevated=high("WBC")&&options.wbcCorrected===true&&!flags.wbcUnreliable;
  emit("granulocytes",elevated?["granulocyteText","wbcHigh"]:["granulocyteText"],elevated?["WBC"]:[],toxic,["leukocytes"]);
  for(const key of immature)comments.at(-1).evidence.push({kind:"count",key,value:differential[key].count});
 }
 if(blocked){
  const id=has("agglut")?"artifact":"conflict";
  emit(id,[id+"Text"],["MCV","RBC"],["agglut","micro","macro"],["quality"],{priority:true});
  return comments.sort((a,b)=>Number(b.priority)-Number(a.priority));
 }
 if(low("Hb")&&high("MCV")&&has("hyperseg")){
  emit("macro",["macroText"],["Hb","MCV"],["macro","hyperseg"],["macro"]);
 }else if(low("Hb")&&low("MCV")){
  const increased=high("RBC"), variable=high("RDW")&&low("MCH");
  let id="micro";
  if(screened&&increased){
   id=iron==="deficient"?"knownOverlap":iron==="unknown"&&variable?"overlap":"trait";
  }else if(variable&&iron==="unknown"&&usable("RBC")&&!increased)id="iron";
  const keys=[id+"Text"];
  if(has("target"))keys.push("target");
  if(has("hypo"))keys.push("hypo");
  if(iron==="deficient"&&id!=="knownOverlap")keys.push("ironKnown");
  if(iron==="adequate")keys.push("adequate");
  if(id==="overlap"||id==="iron")keys.push(discordant?"mixedLimit":"nonspecific");
  else if(discordant)keys.push("discordant");
  else if(!discordant&&iron==="unknown")keys.push("unresolved");
  if(iron==="unknown")keys.push("ironCheck");
  if(["trait","overlap","knownOverlap"].includes(id)||iron==="adequate")keys.push("hbCheck");
  if(iron==="deficient")keys.push("repeat");
  emit(id,keys,["Hb","MCV","RBC","MCH","RDW"],["micro","hypo","target"],
   ["micro","iron","hemoglobin",...(discordant?["indices"]:[])],
   {missing:["RBC","MCH","RDW"].filter(k=>!usable(k)),needsContext:options.microcyticContextConfirmed!==true&&increased,discordant});
  const evidence=comments.at(-1).evidence;
  if(iron!=="unknown")evidence.push({kind:"iron",key:iron});
  if(discordant)for(const direction of ["btt","ida"]){
   const {name,value,cutoff}=indices.find(i=>i.direction===direction);
   evidence.push({kind:"index",key:name,value,cutoff,direction});
  }
 }else if(low("MCV")||has("micro")){
  const id=low("MCV")?"size":"smear";
  emit(id,[id+"Text"],["Hb","MCV"],["micro","target","hypo"],["micro","iron"],
   {missing:["Hb","MCV"].filter(k=>!usable(k))});
 }
 return comments;
}
function describe(comment,lang="en"){
 const get=key=>bank[key][lang==="fa"?"fa":"en"];
 const hints=[];
 if(comment.missing.length)hints.push(get("add")+" — "+comment.missing.join(", "));
 if(comment.needsContext)hints.push(get("context"));
 return {title:get(comment.id),text:comment.keys.map(get).join(" "),hints};
}
const api=Object.freeze({evaluate,describe,references});
if(typeof module==="object"&&module.exports)module.exports=api;else root.HemoPatterns=api;
})(typeof globalThis!=="undefined"?globalThis:this);
