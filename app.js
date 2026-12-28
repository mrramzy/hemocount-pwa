const ODS_MORPH_VISUALS = {"RBC":"<svg viewBox=\"0 0 64 64\" aria-hidden=\"true\" focusable=\"false\"><defs><radialGradient id=\"r\"><stop stop-color=\"#ffc4b6\"/><stop offset=\".65\" stop-color=\"#d96970\"/><stop offset=\"1\" stop-color=\"#b84d58\"/></radialGradient><radialGradient id=\"w\"><stop stop-color=\"#f8edf4\"/><stop offset=\"1\" stop-color=\"#d8d2e8\"/></radialGradient><radialGradient id=\"p\"><stop stop-color=\"#e0c5e9\"/><stop offset=\"1\" stop-color=\"#ad8ac6\"/></radialGradient></defs><g transform=\"rotate(-22 32 32)\"><ellipse cx=\"32\" cy=\"32\" rx=\"25\" ry=\"19\" fill=\"url(#r)\" stroke=\"#a94348\"/><ellipse cx=\"32\" cy=\"32\" rx=\"13\" ry=\"9\" fill=\"#f4a6a1\" opacity=\".85\"/><path d=\"M12 28Q32 12 52 28\" fill=\"none\" stroke=\"#ffc4b9\" opacity=\".7\" stroke-width=\"3\"/></g></svg>","WBC":"<svg viewBox=\"0 0 64 64\" aria-hidden=\"true\" focusable=\"false\"><defs><radialGradient id=\"r\"><stop stop-color=\"#ffc4b6\"/><stop offset=\".65\" stop-color=\"#d96970\"/><stop offset=\"1\" stop-color=\"#b84d58\"/></radialGradient><radialGradient id=\"w\"><stop stop-color=\"#f8edf4\"/><stop offset=\"1\" stop-color=\"#d8d2e8\"/></radialGradient><radialGradient id=\"p\"><stop stop-color=\"#e0c5e9\"/><stop offset=\"1\" stop-color=\"#ad8ac6\"/></radialGradient></defs><circle cx=\"32\" cy=\"32\" r=\"26\" fill=\"url(#w)\" stroke=\"#a49ac4\"/><g fill=\"#76518e\" stroke=\"#54386e\" stroke-width=\"1.2\"><path d=\"M19 25Q29 20 34 30L42 38\" fill=\"none\" stroke-width=\"5\"/><ellipse cx=\"19\" cy=\"23\" rx=\"9\" ry=\"12\" transform=\"rotate(25 19 23)\"/><ellipse cx=\"34\" cy=\"30\" rx=\"9\" ry=\"12\" transform=\"rotate(-30 34 30)\"/><ellipse cx=\"45\" cy=\"43\" rx=\"9\" ry=\"11\" transform=\"rotate(35 45 43)\"/></g><g fill=\"#b78baa\" opacity=\".65\"><circle cx=\"13\" cy=\"39\" r=\"1.5\"/><circle cx=\"27\" cy=\"48\" r=\"1.4\"/><circle cx=\"43\" cy=\"16\" r=\"1.4\"/><circle cx=\"51\" cy=\"28\" r=\"1.5\"/><circle cx=\"32\" cy=\"12\" r=\"1.2\"/></g></svg>","PLT":"<svg viewBox=\"0 0 64 64\" aria-hidden=\"true\" focusable=\"false\"><defs><radialGradient id=\"r\"><stop stop-color=\"#ffc4b6\"/><stop offset=\".65\" stop-color=\"#d96970\"/><stop offset=\"1\" stop-color=\"#b84d58\"/></radialGradient><radialGradient id=\"w\"><stop stop-color=\"#f8edf4\"/><stop offset=\"1\" stop-color=\"#d8d2e8\"/></radialGradient><radialGradient id=\"p\"><stop stop-color=\"#e0c5e9\"/><stop offset=\"1\" stop-color=\"#ad8ac6\"/></radialGradient></defs><g fill=\"url(#p)\" stroke=\"#8a669d\"><path d=\"M8 23Q9 12 22 13T34 26Q29 38 17 35T8 23Z\"/><path d=\"M34 39Q36 28 48 31T58 45Q51 56 40 52T34 39Z\"/><path d=\"M11 48Q15 40 23 43T28 54Q20 61 13 55Z\"/></g><g fill=\"#79518f\"><circle cx=\"17\" cy=\"23\" r=\"2\"/><circle cx=\"25\" cy=\"27\" r=\"2\"/><circle cx=\"43\" cy=\"40\" r=\"2\"/><circle cx=\"50\" cy=\"44\" r=\"2\"/><circle cx=\"20\" cy=\"50\" r=\"1.5\"/></g></svg>","PAR":"<svg viewBox=\"0 0 64 64\" aria-hidden=\"true\" focusable=\"false\"><defs><radialGradient id=\"r\"><stop stop-color=\"#ffc4b6\"/><stop offset=\".65\" stop-color=\"#d96970\"/><stop offset=\"1\" stop-color=\"#b84d58\"/></radialGradient><radialGradient id=\"w\"><stop stop-color=\"#f8edf4\"/><stop offset=\"1\" stop-color=\"#d8d2e8\"/></radialGradient><radialGradient id=\"p\"><stop stop-color=\"#e0c5e9\"/><stop offset=\"1\" stop-color=\"#ad8ac6\"/></radialGradient></defs><ellipse cx=\"32\" cy=\"32\" rx=\"26\" ry=\"23\" fill=\"url(#r)\" stroke=\"#a94348\"/><ellipse cx=\"32\" cy=\"32\" rx=\"16\" ry=\"13\" fill=\"#f4a6a1\"/><circle cx=\"34\" cy=\"30\" r=\"8\" fill=\"none\" stroke=\"#5c72a6\" stroke-width=\"3\"/><circle cx=\"39\" cy=\"24\" r=\"3\" fill=\"#922d65\"/></svg>"};
// Configurable Support & Community Links (edit here without touching HTML)
const APP_CONFIG = {
  supportUrl: "https://t.me/mrramzy",
  feedbackUrl: "https://t.me/mrramzy",
  telegramChannelUrl: "https://t.me/oligosoft",
  telegramChannelLabel: "oligosoft"
};

const WBC = [
  { id: "neut", code: "NEU", en: "Segmented Neutrophil", fa: "نوتروفیل سگمانته", group: "white", imm: false },
  { id: "band", code: "BND", en: "Band Neutrophil", fa: "نوتروفیل باند", group: "white", imm: false },
  { id: "lymph", code: "LYM", en: "Lymphocyte", fa: "لنفوسیت", group: "white", imm: false },
  { id: "mono", code: "MON", en: "Monocyte", fa: "منوسیت", group: "white", imm: false },
  { id: "eos", code: "EOS", en: "Eosinophil", fa: "ائوزینوفیل", group: "white", imm: false },
  { id: "baso", code: "BAS", en: "Basophil", fa: "بازوفیل", group: "white", imm: false },
  { id: "blast", code: "BLT", en: "Blast", fa: "بلاست", group: "abnormal", imm: true },
  { id: "promyelo", code: "PRO", en: "Promyelocyte", fa: "پرومیلوسیت", group: "abnormal", imm: true },
  { id: "myelo", code: "MYE", en: "Myelocyte", fa: "میلوسیت", group: "abnormal", imm: true },
  { id: "metamyelo", code: "MET", en: "Metamyelocyte", fa: "متامیلوسیت", group: "abnormal", imm: true },
  { id: "atyp_lym", code: "ALY", en: "Reactive / Atypical Lymph", fa: "لنفوسیت آتیپیک", group: "abnormal", imm: false },
  { id: "abn_lym", code: "ABL", en: "Abnormal Lymphocyte", fa: "لنفوسیت غیرطبیعی", group: "abnormal", imm: true },
  { id: "plasma", code: "PLS", en: "Plasma Cell", fa: "پلاسما سل", group: "abnormal", imm: false },
  { id: "smudge", code: "SMG", en: "Smudge / Basket Cell", fa: "اسمادج سل", group: "abnormal", imm: false },
  { id: "nrbc", code: "NRBC", en: "Nucleated RBC (/100 WBC)", fa: "RBC هسته‌دار", group: "red", imm: true, nrbc: true }
];

// Each detail hit is a single cell, grouped into its reporting parent when applicable.
const LYMPHOID_DETAILS = [
 {id:"lym_lgl",code:"LGL",en:"Large Granular Lymphocyte",fa:"لنفوسیت گرانولار بزرگ",parent:"lymph"},
 {id:"lym_hairy",code:"HLY",en:"Hairy-like Lymphocyte",fa:"لنفوسیت با زوائد مویی",parent:"abn_lym"},
 {id:"lym_villous",code:"VLY",en:"Villous Lymphocyte",fa:"لنفوسیت ویلوس",parent:"abn_lym"},
 {id:"lym_plasmacytoid",code:"PLY",en:"Plasmacytoid Lymphocyte",fa:"لنفوسیت پلاسماسیتوئید",parent:"abn_lym"},
 {id:"lym_cerebriform",code:"CBL",en:"Cerebriform Lymphocyte",fa:"لنفوسیت با هسته سربری‌فرم",parent:"abn_lym"},
 {id:"lym_clefted",code:"CLY",en:"Clefted Lymphocyte",fa:"لنفوسیت با هسته شکاف‌دار",parent:"abn_lym"},
 {id:"lym_flower",code:"FLY",en:"Flower-like Lymphocyte",fa:"لنفوسیت با هسته گل‌مانند",parent:"abn_lym"},
 {id:"lym_pro",code:"PLL",en:"Prolymphocyte",fa:"پرولنفوسیت"},
 {id:"lym_reactive_plasmacytoid",code:"RPL",en:"Reactive plasmacytoid lymphocyte",fa:"لنفوسیت واکنشی پلاسماسیتوئید",parent:"atyp_lym"},
 {id:"lym_reactive_immunoblast",code:"RIB",en:"Reactive immunoblast",fa:"ایمونوبلاست واکنشی",parent:"atyp_lym"},
 {id:"plasma_flame",code:"FLP",en:"Flame plasma cell",fa:"پلاسماسل شعله‌ای",parent:"plasma"},
 {id:"plasma_mott",code:"MOT",en:"Mott Cell (Plasma Cell)",fa:"مات سل (پلاسماسل)",parent:"plasma"}
].map(c=>({...c,group:c.id==="lym_lgl"?"white":"lymphoid",detail:c.id!=="lym_lgl",imm:c.parent!=="lymph"}));
WBC.push(...LYMPHOID_DETAILS);
function reportingCounts(counts){
 const out={...counts};for(const cell of LYMPHOID_DETAILS)if(cell.parent){out[cell.parent]=(out[cell.parent]||0)+(out[cell.id]||0);delete out[cell.id];}return out;
}
const GROUP_LABELS = {
  white: { en: "White Cells", fa: "گلبول‌های سفید (نرمال)" },
  abnormal: { en: "Abnormal / Immature Cells", fa: "سلول‌های غیرطبیعی / نارس" },
  red: { en: "Red Cells (NRBC)", fa: "گلبول قرمز هسته‌دار (NRBC)" }
};

const UI_TEXT = {
  en: {
    counter: "Counter", morphology: "Morphology", report: "Report", history: "History & Profile",
    undo: "Undo", reset: "Reset", last: "Last", decLast: "-1 Last",
    layoutGrid: "Layout: Grid", layoutGrouped: "Layout: Grouped",
    soundOn: "Sound: ON", soundOff: "Sound: OFF",
    vibOn: "Vibrate: ON", vibOff: "Vibrate: OFF",
    searchPlaceholder: "Search (Schistocyte, Howell-Jolly, Chédiak-Higashi, Plasmodium...)",
    pltEst: "Platelet Estimate:",
    adequate: "Adequate", decreased: "Decreased", increased: "Increased",
    sampleId: "Sample ID", patientName: "Patient Name (Local Only)", rawWbc: "Uncorrected WBC (x10³/µL)",
    saveCase: "Save to Profile", copy: "Copy Report", print: "Print / Save PDF", exportJson: "Export JSON",
    profileTitle: "User Profile & Cloud Sync (Supabase / Offline-First)",
    privacy: "Privacy: Only count snapshots sync after opt-in. Names, sample IDs, raw WBC, morphology and operator details stay local.",
    newProfile: "New Profile", syncNow: "Sync Pending", backupAll: "Backup All JSON", restore: "Restore JSON",
    historyTitle: "Saved Smear Reports", noRecords: "No saved reports yet.",
    load: "Load", del: "Delete", support: "Support / Admin", feedback: "Send Feedback"
  },
  fa: {
    counter: "شمارنده", morphology: "مورفولوژی", report: "گزارش", history: "تاریخچه و پروفایل",
    undo: "بازگشت", reset: "صفر کردن", last: "آخرین", decLast: "-۱ آخرین",
    layoutGrid: "چیدمان: شبکه‌ای", layoutGrouped: "چیدمان: طبقاتی",
    soundOn: "صدا: روشن", soundOff: "صدا: خاموش",
    vibOn: "ویبره: روشن", vibOff: "ویبره: خاموش",
    searchPlaceholder: "جستجو (Schistocyte، Howell-Jolly، چدیاک-هیگاشی، مالاریا...)",
    pltEst: "تخمین پلاکت:",
    adequate: "کافی (Adequate)", decreased: "کاهش‌یافته (Decreased)", increased: "افزایش‌یافته (Increased)",
    sampleId: "کد نمونه", patientName: "نام بیمار (فقط محلی)", rawWbc: "WBC اصلاح‌نشده (x10³/µL)",
    saveCase: "ذخیره در پروفایل", copy: "کپی گزارش", print: "چاپ / ذخیره PDF", exportJson: "خروجی JSON",
    profileTitle: "پروفایل کاربر و همگام‌سازی ابری (Supabase / آفلاین)",
    privacy: "حریم خصوصی: فقط شمارش‌های بدون شناسه با رضایت کاربر همگام می‌شوند. نام، کد نمونه، مورفولوژی و WBC خام محلی هستند.",
    newProfile: "پروفایل جدید", syncNow: "همگام‌سازی", backupAll: "بکاپ کل JSON", restore: "بازیابی JSON",
    historyTitle: "گزارش‌های ذخیره‌شده", noRecords: "هنوز گزارشی ذخیره نشده است.",
    load: "باز کردن", del: "حذف", support: "پشتیبانی / ادمین", feedback: "ارسال بازخورد"
  }
};

const MORPH = [
  ["RBC Size", "اندازه RBC", true, [
    ["aniso", "Anisocytosis", "آنیزوسیتوز"],
    ["micro", "Microcytosis", "میکروسیتوز"],
    ["macro", "Macrocytosis", "ماکروسیتوز"],
    ["oval_macro", "Oval Macrocytes", "ماکرو-اوالوسیت"],
  ]],
  ["RBC Chromia", "رنگ‌پذیری RBC", true, [
    ["hypo", "Hypochromia", "هیپوکرومی"],
    ["polychrom", "Polychromasia", "پلی‌کروماتوفیلی"],
    ["hyper", "Hyperchromia", "هیپرکرومی"]
  ]],
  ["RBC Shape (Poikilocytosis)", "اشکال RBC", true, [
    ["poikilo", "Poikilocytosis", "پوئیکیلوسیتوز"],
    ["target", "Target Cell (Codocyte)", "تارگت سل"],
    ["sphero", "Spherocyte", "اسفروسیت"],
    ["ellipto", "Elliptocyte", "الیپتوسیت"],
    ["oval", "Ovalocyte", "اووالوسیت"],
    ["tear", "Teardrop (Dacrocyte)", "تیردراپ"],
    ["schisto", "Schistocyte", "شیستوزیت"],
    ["helmet", "Helmet Cell (Keratocyte)", "هلمت سل"],
    ["burr", "Burr Cell (Echinocyte)", "بور سل"],
    ["acantho", "Acanthocyte (Spur)", "آکانتوسیت"],
    ["sickle", "Sickle Cell (Drepanocyte)", "سیکل سل"],
    ["stomato", "Stomatocyte", "استوماتوسیت"],
    ["bite", "Bite Cell (Degmacyte)", "بایت سل"],
    ["blister", "Blister Cell", "بلیستر سل"],
    ["pencil", "Pencil Cell", "پنسل سل"],
    ["ghost", "Ghost Cell", "گوست سل"],
    ["contracted", "Irregularly Contracted", "منقبض نامنظم"],
    ["pinched", "Pincered / Mushroom Cell", "سلول قارچی"]
  ]],
  ["RBC Inclusions", "انکلوزیون‌های RBC", false, [
    ["hj", "Howell-Jolly Bodies", "هاول-ژولی"],
    ["baso_stip", "Basophilic Stippling", "بازوفیلیک استپلینگ"],
    ["pappen", "Pappenheimer Bodies", "پاپنهایمر"],
    ["cabot", "Cabot Rings", "حلقه‌های کابوت"],
    ["heinz", "Heinz Bodies", "هاینز"],
    ["hb_c", "Hb C Crystals", "کریستال Hb C"],
    ["hb_sc", "Hb SC Crystals", "کریستال Hb SC"]
  ]],
  ["Hemoparasites", "انگل‌های خونی", false, [
    ["plasmo_ring", "Plasmodium Ring Forms", "رینگ پلاسمودیوم"],
    ["plasmo_gam", "Plasmodium Gametocyte", "گامتوسیت پلاسمودیوم"],
    ["plasmo_schiz", "Plasmodium Schizont", "شیرزونت پلاسمودیوم"],
    ["babesia", "Babesia (Maltese Cross)", "بابزیا"],
    ["trypano", "Trypanosoma", "تریپانوزوما"],
    ["microfilaria", "Microfilaria", "میکروفیلاریا"]
  ]],
  ["RBC Arrangement", "آرایش RBC", true, [
    ["rouleaux", "Rouleaux Formation", "رولو فورمیشن"],
    ["agglut", "RBC Agglutination", "آگلوتیناسیون"]
  ]],
  ["WBC Benign / Hereditary", "تغییرات خوش‌خیم و ارثی WBC", false, [
    ["toxic_gran", "Toxic Granulation", "گرانول توکسیک"],
    ["toxic_vac", "Toxic Vacuolization", "واکوئول توکسیک"],
    ["dohle", "Döhle Bodies", "اجسام دوله"],
    ["hyperseg", "Hypersegmented Neutrophils", "هیپرسگمانته"],
    ["pelger", "Pelger-Huët Anomaly", "پلگر-هوئت"],
    ["chediak", "Chédiak-Higashi Granules", "چدیاک-هیگاشی"],
    ["alder", "Alder-Reilly Anomaly", "آلدر-رایلی"],
    ["may_hegglin", "May-Hegglin Anomaly", "می-هگلین"],
    ["auer", "Auer Rods", "آوئر راد"],
    ["agranular", "Hypogranular Neutrophils", "هیپوگرانولار"],
    ["barr_body", "Barr Body (Drumstick)", "جسم بار"]
  ]],
  ["WBC Lymphoid / Plasma Cell Morphology", "مورفولوژی لنفوئیدی و پلاسماسل", false, [
    ["lgl","Large Granular Lymphocytes","لنفوسیت گرانولار بزرگ"],
    ["morph_reactive_lym","Reactive Lymphocytes","لنفوسیت واکنشی"],
    ["morph_abn_lym","Abnormal Lymphocytes","لنفوسیت غیرطبیعی"],
    ...LYMPHOID_DETAILS.filter(c=>c.id!=="lym_lgl").map(c=>["morph_"+c.id,c.en,c.fa]),
    ["morph_plasma","Plasma Cells","پلاسماسل"],
    ["morph_russell","Russell Bodies","اجسام راسل"],
    ["morph_dutcher","Dutcher Bodies","اجسام داچر"],
    ["morph_binucleated_plasma","Binucleated Plasma Cells","پلاسماسل دوهسته‌ای"]
  ]],
  ["Platelets", "پلاکت", false, [
    ["giant_plt", "Giant Platelets", "پلاکت غول‌پیکر"],
    ["large_plt", "Large Platelets", "پلاکت بزرگ"],
    ["plt_clump", "Platelet Clumping", "تجمع پلاکتی"],
    ["plt_sat", "Platelet Satellitism", "ستلایتیسم"],
    ["hypogran_plt", "Hypogranular Platelets", "هیپوگرانولار"]
  ]]
];

const LEGACY_KEY = "hemocount_v2_db";
let account = null;
let storageKey = "hemocount_v22_guest";
let lastStored = null;
let syncBusy = false, syncMessage = "";
const defaultProfile = (id = "default", name = "Default Operator", code = "") => ({id,name,code,records:[],counterPrefs:{voice:0,vibration:"normal",layout:"grid",columns:"auto",density:90,order:WBC.map(c=>c.id),customLabels:["Cell A","Cell B","Cell C"]}});
const freshDb = () => ({activeProfileId:"default",sound:true,vibrate:true,vibrationUnified:true,layout:"grid",lang:"both",profiles:[defaultProfile()],drafts:{},cloudConsent:false,tombstones:[]});
const blankSession = () => ({target:100,counts:{},history:[],redo:[],manual:CounterCore.clean(),grades:{},morphEvidence:{},plt:"Adequate",lastId:null,header:{sampleId:"",patientName:"",rawWbc:""}});
const uuid = () => crypto.randomUUID();
const validUuid = id => typeof id==="string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
function validDensity(v){return Number.isInteger(v)&&v>=75&&v<=140&&v%5===0?v:90;}
const safeText = v => typeof v === "string" ? v.slice(0,500) : "";
function cleanCounts(value) {
  return Object.fromEntries(WBC.flatMap(c=>Number.isInteger(value?.[c.id]) && value[c.id]>0 && value[c.id]<=99999 ? [[c.id,value[c.id]]] : []));
}
function cleanSession(value={}) {
  if(!value || typeof value!=="object")value={};
  const result=blankSession();
  result.target=Number.isInteger(value.target)&&value.target>=1&&value.target<=99999?value.target:100;
  result.manual=CounterCore.clean(value.manual);
  result.redo=Array.isArray(value.redo)?value.redo.filter(id=>WBC.some(c=>c.id===id)).slice(0,100000):[];
  result.counts=cleanCounts(value.counts);
  const remaining={...result.counts};
  result.history=Array.isArray(value.history)?value.history.filter(id=>remaining[id]>0 && remaining[id]-- > 0):[];
  // Older saved reports lack event history; reconstruct a deterministic history.
  for(const [id,n] of Object.entries(remaining)) for(let i=0;i<n;i++)result.history.push(id);
  result.lastId=result.history.at(-1)||null;
  for(const [, , graded, items] of MORPH) for(const [id] of items) {
    const v=value.grades?.[id];
    if((graded?["1+","2+","3+","4+","Present"]:globalThis.HemoClinical?.rules[id]?["Present","+","2+","3+"]:["Present","+"]).includes(v))result.grades[id]=v;
  }
  result.morphEvidence=globalThis.HemoClinical?.cleanEvidence(value.morphEvidence,result.grades)||{};
  result.plt=["Adequate","Decreased","Increased"].includes(value.plt)?value.plt:"Adequate";
  for(const k of Object.keys(result.header))result.header[k]=safeText(value.header?.[k]);
  if(validUuid(value.id))result.id=value.id;
  return result;
}
function normalizeDb(value, trusted=false) {
  const result=freshDb();
  if(!value || !Array.isArray(value.profiles))return result;
  for(const k of ["sound","vibrate"])if(typeof value[k]==="boolean")result[k]=value[k];
  if(["grid","grouped"].includes(value.layout))result.layout=value.layout;
  if(["both","en"].includes(value.lang))result.lang=value.lang;
  const used=new Set();
  result.profiles=value.profiles.filter(p=>p && typeof p==="object").map(p=>{
    let id=safeText(p.id);
    if(!id || used.has(id) || ["__proto__","constructor","prototype"].includes(id))id=uuid();
    used.add(id);
    const records=Array.isArray(p.records)?p.records.filter(r=>r && typeof r==="object").map(r=>({
      ...cleanSession(r),id:validUuid(r.id)?r.id:uuid(),updatedAt:Number.isFinite(r.updatedAt)?r.updatedAt:Date.now(),
      ...(trusted && validUuid(r.cloudId)?{cloudId:r.cloudId,dirty:r.dirty===true}: {})
    })):[];
    const q=p.counterPrefs||{};const order=Array.isArray(q.order)?[...new Set(q.order.filter(id=>WBC.some(c=>c.id===id)))]:[];return {id,name:safeText(p.name)||"Operator",code:safeText(p.code),records,counterPrefs:{voice:[10,25,50].includes(q.voice)?q.voice:0,vibration:value.vibrationUnified!==true&&value.vibrate===false?"off":["normal","strong","off"].includes(q.vibration)?q.vibration:"normal",layout:["grid","grouped"].includes(q.layout)?q.layout:result.layout,columns:["2","3","4"].includes(q.columns)?q.columns:"auto",density:validDensity(q.density),order:[...order,...WBC.map(c=>c.id).filter(id=>!order.includes(id))],customLabels:CounterCore.clean({custom:{labels:q.customLabels}}).custom.labels}};
  });
  if(!result.profiles.length)result.profiles=[defaultProfile()];
  result.activeProfileId=result.profiles.some(p=>p.id===value.activeProfileId)?value.activeProfileId:result.profiles[0].id;
  if(trusted){
    result.cloudConsent=value.cloudConsent===true;
    result.tombstones=Array.isArray(value.tombstones)?value.tombstones.filter(x=>validUuid(x?.id)).map(x=>({id:x.id,dirty:x.dirty===true})):[];
  }
  for(const p of result.profiles)if(value.drafts?.[p.id])result.drafts[p.id]=cleanSession(value.drafts[p.id]);
  return result;
}
function readDb(key) {
  let raw;
  try{raw=localStorage.getItem(key);}catch{lastStored=null;document.getElementById("storageWarning").hidden=false;return freshDb();}
  try{
    if(raw!==null){const data=JSON.parse(raw);if(!data||!Array.isArray(data.profiles))throw Error("Invalid saved database");const normalized=normalizeDb(data,true);lastStored=raw;return normalized;}
    if(key==="hemocount_v22_guest"){
      const legacy=localStorage.getItem(LEGACY_KEY);
      if(legacy!==null){const data=JSON.parse(legacy);if(!data||!Array.isArray(data.profiles))throw Error("Invalid legacy database");const normalized=normalizeDb(data);lastStored=null;return normalized;}
    }
    lastStored=null;return freshDb();
  }catch{document.getElementById("storageWarning").hidden=false;throw Error("Local HemoCount database could not be read; original retained");}
}
let db=readDb(storageKey);
const session=blankSession();
function replaceSession(value) {
  stopCountVoice();
  setCounterAlertsOpen(false);
  if(typeof arrangingCells!=="undefined")arrangingCells=false;
  lymphoidOpen=null;
  for(const key of Object.keys(session))delete session[key];
  Object.assign(session,cleanSession(value));
  if(!value?.manual?.custom||!CounterCore.sum(value.manual.custom.counts||[])){const labels=activeProfile().counterPrefs.customLabels||["Cell A","Cell B","Cell C"];session.manual.custom={...session.manual.custom,labels:labels.slice(),counts:labels.map(()=>0),hits:[],redo:[]};}
  for(const k of Object.keys(session.header))document.getElementById(k).value=session.header[k];
  document.dispatchEvent(new Event("hemo-session-replaced"));
}
let arrangingCells=false;
function orderedWbc(){const order=activeProfile().counterPrefs.order;if(!order.includes("lym_lgl"))order.splice(Math.max(0,order.indexOf("lymph")+1),0,"lym_lgl");const tail=["atyp_lym","abn_lym","plasma","nrbc"];const normalized=[...order.filter(id=>!tail.includes(id)),...tail];if(order.join()!==normalized.join())order.splice(0,order.length,...normalized);return order.map(id=>WBC.find(c=>c.id===id)).filter(c=>c&&!c.detail);}
let lymphoidOpen=null;
const openGroups = {white:true,abnormal:true,red:true};
function t(){return db.lang==="en"?UI_TEXT.en:UI_TEXT.fa;}
function activeProfile(){return db.profiles.find(p=>p.id===db.activeProfileId)||db.profiles[0];}
function saveDb(){
  try{
    if(localStorage.getItem(storageKey)!==lastStored)throw Error("Another tab changed data");
    const serialized=JSON.stringify(db);if(serialized!==lastStored)localStorage.setItem(storageKey,serialized);lastStored=serialized;document.getElementById("storageWarning").hidden=true;return true;
  }
  catch{document.getElementById("storageWarning").hidden=false;return false;}
}
function persistDraft(){db.drafts[activeProfile().id]=cleanSession(session);return saveDb();}
function switchProfile(id){
  if(!persistDraft())return;
  db.activeProfileId=id;replaceSession(db.drafts[id]);persistDraft();renderAll();
}
function switchAccount(user){
  if(!persistDraft())return false;
  const nextKey=user?"hemocount_v22_user_"+user.id:"hemocount_v22_guest",previousStored=lastStored;
  let next;try{next=readDb(nextKey);}catch{lastStored=previousStored;return false;}
  account=user;storageKey=nextKey;db=next;replaceSession(db.drafts[db.activeProfileId]);syncMessage="";

  renderAll();return true;
}
const escapeHtml = value => String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

let audioCtx = null;
function playClick(kind = "normal") {
  if (!db.sound) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = kind === "done" ? "triangle" : "sine";
    osc.frequency.value = kind === "imm" ? 560 : kind === "done" ? 1046 : 780;
    gain.gain.value = 0.08;
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.start();
    setTimeout(() => { osc.stop(); }, kind === "done" ? 240 : 55);
  } catch {}
}

function triggerVibrate(ms = 18) {
  if (!navigator.vibrate || activeProfile().counterPrefs.vibration==="off") return;
  if(activeProfile().counterPrefs.vibration==="strong" && typeof ms==="number")ms=Math.max(60,ms);
  try { navigator.vibrate(ms); } catch {}
}

function totalWbc() {
  return WBC.filter(c => !c.nrbc).reduce((s, c) => s + (session.counts[c.id] || 0), 0);
}

const countVoice=HemoCountVoice.create({synth:window.speechSynthesis,Utterance:window.SpeechSynthesisUtterance,isHidden:()=>document.hidden});
function announceCount(total,goal,scope="diff"){countVoice.announce(total,goal,activeProfile().counterPrefs.voice,scope);}
function stopCountVoice(){countVoice.cancel();}
document.addEventListener("visibilitychange",()=>{if(document.hidden)stopCountVoice();});
window.addEventListener("pagehide",stopCountVoice);
function incrementCell(c) {
  if(arrangingCells)return;
  session.redo=[];
  if ((session.counts[c.id]||0)>=99999) return;
  session.counts[c.id] = (session.counts[c.id] || 0) + 1;
  session.history.push(c.id);
  session.lastId = c.id;
  const newTot = totalWbc();
  if(!c.nrbc)announceCount(newTot,session.target);
  if (!c.nrbc && newTot === session.target) {
    playClick("done");
    triggerVibrate([40, 40, 80]);
  } else {
    playClick(c.imm ? "imm" : "normal");
    triggerVibrate(16);
  }
  renderAll();
}

function decrementCell(id) {
  if (arrangingCells || !id || !session.counts[id]) return;
  stopCountVoice();
  session.redo=[];
  const historyIndex=session.history.lastIndexOf(id);
  if(historyIndex>=0)session.history.splice(historyIndex,1);
  session.lastId=session.history.at(-1)||null;
  const cur = session.counts[id] - 1;
  if (cur <= 0) delete session.counts[id]; else session.counts[id] = cur;
  triggerVibrate(10);
  renderAll();
}

function applyUiLanguage() {
  const tx = t(),fa=db.lang!=="en";
  document.documentElement.lang=fa?"fa":"en";
  const label=(id,value)=>{const el=document.getElementById(id);el.title=value;el.setAttribute("aria-label",value);};
  label("accountButton",fa?"پروفایل":"Profile");
  label("mobileSettings",fa?"تنظیمات":"Settings");
  label("mobileTheme",fa?"تغییر تم":"Toggle theme");
  label("btnTheme",fa?"تغییر تم":"Toggle theme");
  label("counterPrefsToggle",fa?"تنظیمات شمارنده":"Counter settings");
  label("visualDiff",fa?"نمودار افتراق":"Differential chart");
  label("quickName",fa?"نام کاربر":"Operator name");
  label("quickRename",fa?"ویرایش نام":"Edit name");
  document.getElementById("tabCounter").textContent = tx.counter;
  document.getElementById("tabMorph").textContent = tx.morphology;
  document.getElementById("tabReport").textContent = tx.report;
  document.getElementById("tabHistory").textContent = tx.history;
  document.getElementById("tabCalculators").textContent=db.lang==="en"?"Calculators":"محاسبات";
  for(const b of document.querySelectorAll(".tabs button")){b.setAttribute("aria-pressed",String(b.classList.contains("active")));if(b.id!=="tabSmartReview")label(b.id,b.textContent);}
  for(const [id,label] of [["btnUndo",tx.undo],["btnReset",tx.reset],["btnDecLast",tx.decLast]]){
    const el=document.getElementById(id);el.querySelector(".counter-action-text").textContent=label;el.title=label;el.setAttribute("aria-label",label);
  }
  const redo=document.getElementById("btnRedo");redo.title=db.lang==="en"?"Redo":"تکرار";redo.setAttribute("aria-label",redo.title);
  document.getElementById("btnLayout").textContent = activeProfile().counterPrefs.layout === "grouped" ? tx.layoutGrouped : tx.layoutGrid;
  const soundButton=document.getElementById("btnSound");soundButton.textContent = db.sound ? tx.soundOn : tx.soundOff;
  soundButton.setAttribute("aria-pressed",String(db.sound));label("btnSound",soundButton.textContent);label("btnLang",fa?"تغییر زبان به انگلیسی":"Switch language to Persian");
  document.getElementById("morphSearch").placeholder = tx.searchPlaceholder;
  document.getElementById("pltEstLabel").textContent = tx.pltEst;
  document.querySelectorAll(".plt-btn").forEach(b => {
    const key = b.dataset.plt.toLowerCase();
    b.textContent = tx[key] || b.dataset.plt;
  });
  document.getElementById("sampleId").placeholder = tx.sampleId;
  document.getElementById("patientName").placeholder = tx.patientName;
  document.getElementById("rawWbc").placeholder = tx.rawWbc;
  document.getElementById("btnSaveCase").textContent = tx.saveCase;
  document.getElementById("btnCopy").textContent = tx.copy;
  document.getElementById("btnPrint").textContent = tx.print;
  document.getElementById("btnJson").textContent = tx.exportJson;
  const historyLabels={profileCardTitle:fa?"پروفایل و همگام‌سازی":"Profile and sync",profNameLabel:fa?"نام کاربر":"Operator name",profCodeLabel:fa?"کد پرسنلی":"Lab ID",syncConsentLabel:fa?"همگام‌سازی فقط شمارش‌های بدون شناسه":"Sync non-identifying counts only",backupTitle:fa?"پشتیبان‌گیری و بازیابی":"Backup and restore",backupNote:fa?"نسخه پشتیبان ممکن است اطلاعات هویتی بیمار داشته باشد؛ آن را امن نگه دارید.":"Backups may contain patient identifiers. Store securely."};
  Object.entries(historyLabels).forEach(([id,value])=>document.getElementById(id).textContent=value);
  const search=document.getElementById("historySearch");
  search.placeholder=fa?"جستجوی کد نمونه یا نام بیمار":"Search sample ID or patient";
  search.setAttribute("aria-label",fa?"جستجوی گزارش‌های ذخیره‌شده":"Search saved reports");
  document.getElementById("privacyNote").textContent = tx.privacy;
  document.getElementById("btnAddProfile").textContent = tx.newProfile;
  document.getElementById("btnSyncNow").textContent = tx.syncNow;
  document.getElementById("btnBackupAll").textContent = tx.backupAll;
  document.getElementById("btnRestoreTrigger").textContent = tx.restore;
  document.getElementById("historyCardTitle").textContent = tx.historyTitle;
  document.getElementById("linkSupport").textContent = tx.support;
  document.getElementById("linkSupport").href = APP_CONFIG.supportUrl;
  document.getElementById("linkFeedback").textContent = tx.feedback;
  document.getElementById("linkFeedback").href = APP_CONFIG.feedbackUrl;
  document.getElementById("linkTelegram").href = APP_CONFIG.telegramChannelUrl;
  document.getElementById("linkTelegram").textContent = fa?"کانال الیگوسافت":"Oligosoft channel";
}

function renderNetStatus() {
  const online = navigator.onLine;
  const dot = document.getElementById("netDot");
  dot.classList.toggle("offline", !online);
  dot.title = online ? "Online" : "Offline";
}

function renderCellCardGrid(c, idx, tot) {
  const cnt = session.counts[c.id] || 0;
  const pct = !c.nrbc && tot > 0 ? `${((cnt * 100) / tot).toFixed(1)}%` : "";
  const el = document.createElement("div");
  el.className = `cell-card ${session.lastId === c.id ? "last-hit" : ""}`;
  el.innerHTML = `
    <div class="cell-top">
      <span class="code ${c.imm ? "imm" : ""}">${c.code}${idx >= 0 && idx < 9 ? ` [${idx + 1}]` : ""}</span>
      <span class="cnt num">${cnt || ""}</span>
    </div>
    <div class="cell-name">
      <div class="cell-name-en">${c.en}</div>
      <div class="sub">${db.lang === "en" ? "" : `<span class="rtl">${c.fa}</span>`}</div>
    </div>
    <div class="cell-actions">
      <span class="sub num">${cnt ? (pct || (c.nrbc ? "/100 WBC" : "")) : ""}</span>
      <button type="button" class="btn-minus" ${cnt ? "" : "hidden disabled"} title="-1">−</button>
    </div>`;
  if(arrangingCells&&!c.detail){
    el.querySelector(".btn-minus").hidden=true;
    const row=document.createElement("div");row.className="layout-arrange";
    for(const [step,label] of [[-1,"←"],[1,"→"]]){const btn=document.createElement("button");btn.textContent=label;const primary=orderedWbc();btn.disabled=idx+step<0||idx+step>=primary.length||["atyp_lym","abn_lym","plasma","nrbc"].includes(c.id)||["atyp_lym","abn_lym","plasma","nrbc"].includes(primary[idx+step]?.id);btn.onclick=()=>{const o=activeProfile().counterPrefs.order,a=o.indexOf(c.id),b=o.indexOf(primary[idx+step].id);[o[a],o[b]]=[o[b],o[a]];saveDb();renderCounter();};row.append(btn);}el.append(row);
    return el;
  }
  el.dataset.cellId=c.id;
  el.onclick = () => incrementCell(c);
  el.querySelector(".btn-minus").onclick = (e) => { e.stopPropagation(); decrementCell(c.id); };
  return el;
}

function setCounterAlertsOpen(open){
  document.getElementById("alertToggle").setAttribute("aria-expanded",String(open));
  document.getElementById("clsiAlerts").hidden=!open;
}
function applyCounterDensity(){
  const c=document.getElementById("cellContainer"),v=validDensity(activeProfile().counterPrefs.density),k=v/100;
  const values={"--cell-height":Math.round(94*k),"--cell-pad":Math.max(4,Math.round(7*k)),"--cell-gap":Math.max(3,Math.round(6*k)),"--cell-font":Math.max(10.5,12*k),"--cell-sub-font":Math.max(10,11*k),"--cell-code-font":Math.max(11,13*k),"--cell-count-font":Math.max(17,23*k),"--cell-minus-size":Math.max(30,Math.round(34*k))};
  for(const [key,n] of Object.entries(values))c.style.setProperty(key,n+"px");
}
function renderCounter() {
  applyCounterDensity();
  persistDraft();
  const tot = totalWbc();
  const nrbc = session.counts.nrbc || 0;
  const tx = t();
  document.getElementById("btnRedo").disabled=!session.redo.length;
  document.getElementById("btnUndo").disabled=!session.history.length;
  document.getElementById("totalLabel").textContent = `${tot} / ${session.target}`;
  document.getElementById("nrbcLabel").textContent = `NRBC: ${nrbc} (${tot ? (nrbc*100/tot).toFixed(1)+" / 100 WBC" : "ratio unavailable"})`;
  document.getElementById("progressBar").style.width = `${Math.min(100, (tot / session.target) * 100)}%`;

  document.querySelectorAll(".target-btn").forEach(b => {
    b.classList.toggle("active", Number(b.dataset.target) === session.target);
  });

  const lastCell = WBC.find(c => c.id === session.lastId);
  const lastShort=lastCell?`${tx.last}: ${lastCell.code} (${session.counts[lastCell.id] || 0})`:`${tx.last}: —`;
  const lastDetail=lastCell?` — ${lastCell.en}`:"";
  document.getElementById("lastHitShort").textContent=lastShort;
  document.getElementById("lastHitDetail").textContent=lastDetail;
  document.getElementById("lastHitLabel").title=lastShort+lastDetail;

  const alerts = [];
  const blastPct = tot > 0 ? ((session.counts.blast || 0) * 100) / tot : 0;
  if (blastPct > 0) alerts.push(`Priority review: blasts ${blastPct.toFixed(1)}%; verify morphology and follow laboratory escalation SOP.`);
  if (tot > 0 && nrbc > 0) alerts.push(`Review: NRBC ${nrbc}; verify whether analyzer WBC already excludes NRBC.`);
  if (session.grades.schisto) alerts.push("Review: schistocytes present; quantify using validated ICSH method. Grade alone is not a percentage.");
  const fa=db.lang!=="en", c=reportingCounts(session.counts);
  if ((c.promyelo||0)+(c.myelo||0)+(c.metamyelo||0)>0) alerts.push(fa?"شیفت به چپ: پیش‌سازهای گرانولوسیتی دیده شدند؛ مورفولوژی و CBC بررسی شود.":"Left shift: immature granulocytes present; review morphology and CBC.");
  if(c.band>0) alerts.push(fa?"نوتروفیل باند مشاهده شد؛ افزایش آن را با محدوده مرجع آزمایشگاه بررسی کنید.":"Bands present; assess increase against local reference limits.");
  if(c.atyp_lym>0) alerts.push(fa?"لنفوسیت آتیپیک: افتراق واکنشی از غیرطبیعی با بررسی مورفولوژی.":"Atypical lymphocytes: review reactive versus abnormal morphology.");
  if(c.abn_lym>0||c.plasma>0||c.lym_pro>0) alerts.push(fa?"جمعیت لنفوئیدی غیرمعمول؛ بررسی تخصصی طبق دستورالعمل آزمایشگاه.":"Unusual lymphoid population; specialist review per laboratory SOP.");
  if(tot>0&&tot<session.target) alerts.push(fa?"شمارش افتراقی هنوز کامل نشده است.":"Differential count incomplete.");
  const alertToggle=document.getElementById("alertToggle"), alertList=document.getElementById("clsiAlerts");
  const priority=blastPct>0;
  alertToggle.hidden=alerts.length===0;
  alertToggle.dataset.priority=priority?"high":"standard";
  document.getElementById("alertCount").textContent=String(alerts.length);
  const alertLabel=(fa?(priority?"هشدار نیازمند بررسی فوری":"هشدارهای بررسی"):(priority?"Priority review alerts":"Review alerts"))+" ("+alerts.length+")";
  alertToggle.title=alertLabel;alertToggle.setAttribute("aria-label",alertLabel);
  alertList.replaceChildren(...alerts.map((a,i)=>{const line=document.createElement("span");line.className="alert-chip"+(priority&&i===0?" alert-priority":"");line.textContent=a;return line;}));
  if(!alerts.length) setCounterAlertsOpen(false);
  alertList.hidden=!alerts.length||alertToggle.getAttribute("aria-expanded")!=="true";

  const container = document.getElementById("cellContainer");
  container.innerHTML = "";

  if (activeProfile().counterPrefs.layout === "grouped" && !arrangingCells) {
    ["white", "abnormal", "red"].forEach(groupKey => {
      const cells = orderedWbc().filter(c => c.group === groupKey);
      const wrap = document.createElement("div");
      wrap.className = "acc-group";
      const isOpen = openGroups[groupKey];
      const lbl = GROUP_LABELS[groupKey];
      const groupSum = cells.reduce((s, c) => s + (session.counts[c.id] || 0), 0);

      const hdr = document.createElement("button");
      hdr.className = "acc-header";
      hdr.innerHTML = `
        <span>${db.lang === "en" ? lbl.en : `${lbl.en} — <span class="rtl">${lbl.fa}</span>`}</span>
        <span class="num sub">${groupSum} &nbsp; ${isOpen ? "▲" : "▼"}</span>`;
      hdr.onclick = () => { openGroups[groupKey] = !openGroups[groupKey]; renderCounter(); };

      const body = document.createElement("div");
      body.className = `acc-body ${isOpen ? "" : "collapsed"}`;
      const columns=activeProfile().counterPrefs.columns;if(columns!=="auto"){body.dataset.columns=columns;body.style.setProperty("--counter-cols",columns);}
      cells.forEach(c => {
        const cnt = session.counts[c.id] || 0;
        const pct = !c.nrbc && tot > 0 ? `${((cnt * 100) / tot).toFixed(1)}%` : "";
        const card = document.createElement("div");
        card.dataset.cellId=c.id;
        card.className = `grouped-card ${session.lastId === c.id ? "last-hit" : ""}`;
        card.innerHTML = `
          <div class="grouped-badge num">${cnt || ""}</div>
          <div class="grouped-mid">
            <div class="code ${c.imm ? "imm" : ""}">${c.code}</div>
            <div class="cell-name-en">${c.en}</div>
            ${db.lang === "en" ? "" : `<div class="sub rtl">${c.fa}</div>`}
          </div>
          <div class="grouped-foot">
            <span class="num">${cnt ? (pct || (c.nrbc ? "NRBC" : "")) : ""}</span>
            <button type="button" class="btn-minus" ${cnt ? "" : "hidden disabled"} title="-1">−</button>
          </div>`;
        card.onclick = () => incrementCell(c);
        card.querySelector(".btn-minus").onclick = (e) => { e.stopPropagation(); decrementCell(c.id); };
        body.appendChild(card);
      });

      wrap.appendChild(hdr);
      wrap.appendChild(body);
      container.appendChild(wrap);
    });
  } else {
    const grid = document.createElement("div");
    grid.className = "grid-cells";
    const columns=activeProfile().counterPrefs.columns;if(columns!=="auto"){grid.dataset.columns=columns;grid.style.setProperty("--counter-cols",columns);}
    orderedWbc().forEach((c, idx) => grid.appendChild(renderCellCardGrid(c, idx, tot)));
    container.appendChild(grid);
  }
  if(!arrangingCells){
    const detailParent=c=>c.parent||"abn_lym";
    for(const card of container.querySelectorAll("[data-cell-id]")){
      const parent=card.dataset.cellId;
      const details=LYMPHOID_DETAILS.filter(c=>c.detail&&detailParent(c)===parent);
      if(!details.length)continue;
      const toggle=document.createElement("button");
      toggle.type="button";toggle.className="cell-detail-toggle";
      toggle.textContent="⋯";
      toggle.setAttribute("aria-label",fa?"زیرگروه‌های سلولی":"Cell subtypes");
      toggle.setAttribute("aria-expanded",String(lymphoidOpen===parent));
      toggle.onclick=e=>{e.stopPropagation();lymphoidOpen=lymphoidOpen===parent?null:parent;renderCounter();};
      card.append(toggle);
      if(lymphoidOpen!==parent)continue;
      const panel=document.createElement("section");panel.className="ods-cell-detail";
      const note=document.createElement("p");note.className="sub";
      note.textContent=fa?"هر سلول فقط یک بار شمارش شود.":"Count each cell only once; do not tap its parent again.";
      const grid=document.createElement("div");grid.className="grid-cells";
      details.forEach(c=>grid.append(renderCellCardGrid(c,-1,tot)));
      const close=document.createElement("button");close.type="button";close.className="ods-subtype-close";close.textContent=fa?"بستن":"Close";close.onclick=()=>{lymphoidOpen=null;renderCounter();};panel.append(close,note,grid);container.append(panel);
    }
  }
}
const morphOpen = new Set();
const morphSubOpen = new Set();
function renderMorph() {
  const q = (document.getElementById("morphSearch").value || "").trim().toLowerCase();
  const wrap = document.getElementById("morphList");
  const estimate=document.getElementById("pltEstimateControls");if(estimate)document.getElementById("morphEstimateParking").append(estimate);
  wrap.innerHTML = "";
  document.querySelectorAll(".plt-btn").forEach(b => b.classList.toggle("active", b.dataset.plt === session.plt));

  const groups=[["RBC","Red blood cells","گلبول قرمز"],["WBC","White blood cells","گلبول سفید"],["PLT","Platelets","پلاکت"],["PAR","Hemoparasites","انگل‌های خونی"]];
  const groupOf=name=>name.startsWith("RBC")?"RBC":name.startsWith("WBC")?"WBC":name==="Platelets"?"PLT":"PAR";
  const bodies=new Map();
  for(const [key,en,fa] of groups){
    const cats=MORPH.filter(([name])=>groupOf(name)===key);
    const matches=cats.flatMap(c=>c[3]).filter(([,en,fa])=>!q||en.toLowerCase().includes(q)||fa.includes(q));
    if(!matches.length)continue;
    const selected=cats.flatMap(c=>c[3]).filter(([id])=>session.grades[id]);
    const group=document.createElement("details");group.className="morph-group";group.dataset.group=key;group.open=!!q||morphOpen.has(key);
    const summary=document.createElement("summary");
    summary.innerHTML='<span class="morph-visual" aria-hidden="true">'+ODS_MORPH_VISUALS[key]+'</span><span class="morph-code">'+key+'</span><span class="morph-heading"><strong>'+en+'</strong><small>'+(db.lang==="en"?"":fa)+'</small></span><span class="morph-count">'+selected.length+' / '+cats.flatMap(c=>c[3]).length+'</span>';
    group.append(summary);
    if(selected.length){const preview=document.createElement("div");preview.className="morph-selected";preview.textContent=selected.map(([id,en])=>en+" "+session.grades[id]).join(" · ");summary.append(preview);}
    const body=document.createElement("div");body.className="morph-body";group.append(body);wrap.append(group);bodies.set(key,body);
    summary.onclick=e=>{if(q)return;e.preventDefault();group.open=!group.open;if(group.open)morphOpen.add(key);else morphOpen.delete(key);};
  }
  MORPH.forEach(([catEn, catFa, gradeable, items]) => {
    const filtered = items.filter(([, en, fa]) => !q || en.toLowerCase().includes(q) || fa.includes(q));
    if (!filtered.length) return;
    const key=groupOf(catEn), nested=key==="RBC"||catEn.startsWith("WBC Lymphoid");
    const card=document.createElement(nested?"details":"div");card.className="morph-category";
    if(nested){card.open=!!q||morphSubOpen.has(catEn);const head=document.createElement("summary");head.textContent=catEn+(db.lang==="en"?"":" — "+catFa);card.append(head);head.onclick=e=>{if(q)return;e.preventDefault();card.open=!card.open;if(card.open)morphSubOpen.add(catEn);else morphSubOpen.delete(catEn);};}
    if(key==="PLT"){const estimate=document.getElementById("pltEstimateControls");if(estimate)card.append(estimate);}
    filtered.forEach(([id, en, fa]) => {
      const cur = session.grades[id] || "-";
      const row = document.createElement("div");
      row.className = "morph-row";
      const opts = gradeable ? ["1+", "2+", "3+", "4+"] : ["Present"];
      row.dataset.morphId=id;
      row.innerHTML = `
        <div>
          <div style="font-size:13px;font-weight:600">${en}</div>
          <div class="sub rtl">${db.lang === "en" ? "" : fa}</div>
        </div>
        <div class="grades">${opts.map(o => `<button type="button" class="${cur === o || (o==="Present" && cur==="+") ? "active" : ""}" aria-pressed="${cur === o || (o==="Present" && cur==="+")}" data-val="${o}">${o==="Present" && db.lang!=="en"?"وجود دارد":o}</button>`).join("")}</div>`;
      row.querySelectorAll("button").forEach(b => {
        b.onclick = () => {
          delete session.morphEvidence[id];
          if (b.classList.contains("active")) delete session.grades[id]; else session.grades[id] = b.dataset.val;
          renderMorph(); renderReport(); renderCounter();
        };
      });
      if(globalThis.HemoClinical){
        const guide=document.createElement("button");guide.type="button";guide.className="morph-guide-btn";guide.dataset.morphGuide=id;guide.textContent=db.lang==="en"?"Guide":"راهنما";guide.setAttribute("aria-label",(db.lang==="en"?"Reporting guide: ":"راهنمای گزارش: ")+en);
        row.firstElementChild.append(guide);
        const evidence=HemoClinical.evidenceText(id,session.morphEvidence[id],cur,db.lang!=="en");
        if(evidence||cur==="Present"&&gradeable){const note=document.createElement("small");note.className="morph-evidence";note.textContent=(cur==="Present"?(db.lang==="en"?"Observed":"مشاهده شد"):cur)+evidence;row.firstElementChild.append(note);const clear=document.createElement("button");clear.type="button";clear.className="morph-guide-btn";clear.textContent=db.lang==="en"?"Clear finding":"حذف یافته";clear.onclick=()=>{delete session.morphEvidence[id];delete session.grades[id];renderMorph();renderReport();renderCounter();};row.firstElementChild.append(clear);}
      }
      card.appendChild(row);
    });
    bodies.get(key)?.append(card);
  });
  if(!bodies.size){const empty=document.createElement("p");empty.className="sub";empty.textContent=db.lang==="en"?"No matching findings":"موردی یافت نشد";wrap.append(empty);}
}

function buildReportText(rec = session) {
  const tot = WBC.filter(c => !c.nrbc).reduce((s, c) => s + (rec.counts[c.id] || 0), 0);
  const nrbc = rec.counts.nrbc || 0;
  const raw = rec.header.rawWbc.trim() === "" ? NaN : Number(rec.header.rawWbc);
  const p = activeProfile();
  const manualLines=CounterCore.report(rec.manual||CounterCore.clean());
  if(manualLines.length && !tot && !nrbc && !Object.keys(rec.grades).length && rec.plt==="Adequate")return ["MANUAL HEMATOLOGY COUNT WORKSHEET — review before release", "Operator: "+p.name,rec.header.sampleId?"Sample ID: "+rec.header.sampleId:"",rec.header.patientName?"Patient: "+rec.header.patientName:"",...manualLines,"Generated by HemoCount Version 3.0.0-beta.2 • Oligosoft"].filter(Boolean).join("\n");
  const reportCounts=reportingCounts(rec.counts);
  const lines = [
    "PERIPHERAL BLOOD SMEAR REPORT (CLSI H20-A2)",
    "-----------------------------------------",
    `Operator:  ${p.name}${p.code ? ` (${p.code})` : ""}`,
    rec.header.sampleId ? `Sample ID: ${rec.header.sampleId}` : null,
    rec.header.patientName ? `Patient:   ${rec.header.patientName}` : null,
    `Total WBC Counted: ${tot}`,
    nrbc > 0 ? `NRBC: ${nrbc} counted; ${tot ? (nrbc*100/tot).toFixed(1)+" / 100 WBC" : "ratio unavailable"}` : null,
    tot < rec.target ? "INCOMPLETE DIFFERENTIAL — review before reporting" : null,
    nrbc > 0 && Number.isFinite(raw) ? "Correction assumes analyzer count includes NRBC; verify instrument and laboratory SOP." : null,
    (nrbc > 0 && Number.isFinite(raw) && raw >= 0 && tot > 0) ? `Corrected WBC: ${((raw * tot) / (tot + nrbc)).toFixed(2)} x10³/µL` : null,
    "", "[WBC DIFFERENTIAL]",
    ...WBC.filter(c => !c.nrbc && (reportCounts[c.id] || 0) > 0).map(c => {
      const cnt = reportCounts[c.id];
      return `- ${c.en}: ${cnt} (${tot ? ((cnt * 100) / tot).toFixed(1) : "0.0"}%)`;
    }),
    "", "[PLATELET ESTIMATE]", `- Estimate: ${rec.plt}`
  ].filter(Boolean);

  const detail=LYMPHOID_DETAILS.filter(c=>c.parent&&rec.counts[c.id]>0);
  if(detail.length)lines.push("", "[LYMPHOID MORPHOLOGIC SUBTYPES — INCLUDED ABOVE, NOT ADDITIONAL WBC]", ...detail.map(c=>"- "+c.en+": "+rec.counts[c.id]+" (included in "+WBC.find(p=>p.id===c.parent).en+")"));
  MORPH.forEach(([catEn, , , items]) => {
    const active = items.filter(([id]) => rec.grades[id]);
    if (active.length) {
      lines.push("", `[${catEn.toUpperCase()}]`);
      active.forEach(([id, en]) => lines.push(`- ${en}: ${rec.grades[id]}`+(globalThis.HemoClinical?.evidenceText(id,rec.morphEvidence?.[id],rec.grades[id])||"")));
    }
  });
  lines.push(...CounterCore.report(rec.manual||CounterCore.clean()),"", "Generated by HemoCount Version 3.0.0-beta.2 • Oligosoft");
  return lines.join("\n");
}

function renderReport(persist=true) {
  if(persist)persistDraft();
  document.getElementById("reportOut").textContent = buildReportText(session);
}

function renderProfileAndHistory() {
  const tx = t(),fa=db.lang!=="en";
  const sel = document.getElementById("profileSelect");
  sel.innerHTML = db.profiles.map(p => `<option value="${escapeHtml(p.id)}" ${p.id === db.activeProfileId ? "selected" : ""}>${escapeHtml(db.lang!=="en"&&p.name==="Default Operator"?"کاربر پیش‌فرض":p.name)}</option>`).join("");
  const p = activeProfile();
  const nameField=document.getElementById("quickName");if(document.activeElement!==nameField)nameField.value=p.name==="Default Operator"&&db.lang!=="en"?"کاربر پیش‌فرض":p.name;
  if(document.activeElement!==document.getElementById("profName"))document.getElementById("profName").value = fa&&p.name==="Default Operator"?"کاربر پیش‌فرض":p.name;
  document.getElementById("profCode").value = p.code;
  const consent=document.getElementById("syncConsent");
  consent.checked=!!account && db.cloudConsent;
  consent.disabled=!account || !HemoCloud.configured;
  document.getElementById("btnSyncNow").disabled=!account || !db.cloudConsent || syncBusy;
  const pending=db.profiles.flatMap(x=>x.records).filter(r=>r.dirty && r.cloudId).length+db.tombstones.filter(x=>x.dirty).length;
  const messages={syncing:["Syncing…","در حال همگام‌سازی…"],synced:["Count snapshots synced","شمارش‌ها همگام شدند"],storage:["Storage failed — retry","خطا در ذخیره؛ دوباره تلاش کنید"],failed:["Sync failed — local data retained; retry online","خطای همگام‌سازی؛ داده‌های محلی محفوظ‌اند. آنلاین دوباره تلاش کنید"],guest:["Local-only guest","مهمان؛ فقط ذخیره محلی"],disabled:["Cloud sync off","همگام‌سازی خاموش"],ready:["Cloud ready","آماده همگام‌سازی"]};
  document.getElementById("syncStatus").textContent=messages[syncMessage||(!account?"guest":!db.cloudConsent?"disabled":"ready")][+fa]+(fa?` • در انتظار: ${pending}`:` • Pending: ${pending}`);

  const list = document.getElementById("historyList");
  if(!document.getElementById("history").classList.contains("active"))return;
  const q=document.getElementById("historySearch").value.trim().toLocaleLowerCase();
  const records=p.records.filter(r=>!q||[r.header.sampleId,r.header.patientName].some(v=>String(v||"").toLocaleLowerCase().includes(q)));
  document.getElementById("historyCount").textContent=records.length===p.records.length?String(records.length):records.length+" / "+p.records.length;
  list.innerHTML=records.length?"":`<div class="history-empty">${q?(fa?"نتیجه‌ای یافت نشد.":"No matching reports."):tx.noRecords}</div>`;
  records.forEach(r => {
    const div = document.createElement("div");
    div.className = "hist-item";
    const state=r.cloudId?(r.dirty?"pending":"cloud"):"local";
    const stateText={pending:fa?"در انتظار":"Pending",cloud:fa?"شمارش ابری":"Cloud snapshot",local:fa?"محلی":"Local"}[state];
    div.innerHTML = `
      <div class="history-item-info">
        <div class="history-item-title">${escapeHtml(r.header.sampleId || (fa?"بدون عنوان":"Untitled"))}</div>
        <div class="history-item-meta"><time>${escapeHtml(new Date(r.updatedAt).toLocaleString(fa?"fa-IR":"en-US"))}</time><span class="history-badge" data-state="${state}">${stateText}</span></div>
      </div>
      <div class="history-item-actions">
        <button data-act="load">${tx.load}</button>
        <button data-act="del" title="${tx.del}" aria-label="${tx.del}"><svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3m3 0-1 13H7L6 7m4 4v5m4-5v5"/></svg></button>
      </div>`;
    div.querySelector('[data-act="load"]').onclick = () => {
      if(!persistDraft() || !confirm(fa?"گزارش بارگذاری و پیش‌نویس جاری جایگزین شود؟":"Load report and replace current draft?"))return;
      replaceSession(r);
      ["sampleId", "patientName", "rawWbc"].forEach(k => document.getElementById(k).value = session.header[k] || "");
      renderAll();
    };
    div.querySelector('[data-act="del"]').onclick = () => {
      if(!confirm(fa?"این گزارش ذخیره‌شده حذف شود؟":"Delete this saved snapshot?"))return;
      if(r.cloudId && !db.tombstones.some(x=>x.id===r.cloudId))db.tombstones.push({id:r.cloudId,dirty:true});
      p.records = p.records.filter(x => x.id !== r.id);
      if(session.id===r.id)delete session.id;
      saveDb(); renderProfileAndHistory();
    };
    list.appendChild(div);
  });
}

async function syncPending() {
  if(syncBusy || !account || !db.cloudConsent || !navigator.onLine || !persistDraft())return;
  const owner=account.id, current=db;
  syncBusy=true;syncMessage="syncing";renderProfileAndHistory();
  try {
    const pending=current.profiles.flatMap(p=>p.records).filter(r=>r.dirty && r.cloudId);
    const deletes=current.tombstones.filter(t=>t.dirty);
    const events=[...pending.map(r=>({record_id:r.cloudId,kind:"save",target_count:r.target,counts:cleanCounts(r.counts)})),
      ...deletes.map(t=>({record_id:t.id,kind:"delete",target_count:null,counts:null}))];
    for(let i=0;i<events.length;i+=100)await HemoCloud.push(owner,events.slice(i,i+100));
    const remote=await HemoCloud.events(owner);
    if(db!==current || account?.id!==owner || !current.cloudConsent || localStorage.getItem(storageKey)!==lastStored)throw Error("Local state changed");
    pending.forEach(r=>r.dirty=false);deletes.forEach(t=>t.dirty=false);
    const deleted=new Set([...current.tombstones.map(t=>t.id),...remote.filter(r=>r.kind==="delete").map(r=>r.record_id)]);
    for(const id of deleted)if(validUuid(id)&&!current.tombstones.some(t=>t.id===id))current.tombstones.push({id,dirty:false});
    for(const p of current.profiles)p.records=p.records.filter(r=>!r.cloudId || !deleted.has(r.cloudId));
    const known=new Set(current.profiles.flatMap(p=>p.records).map(r=>r.cloudId));
    for(const r of remote)if(r.kind==="save" && validUuid(r.record_id) && !deleted.has(r.record_id) && !known.has(r.record_id)){
      let p=current.profiles.find(p=>p.id==="cloud-snapshots");
      if(!p){p=defaultProfile("cloud-snapshots","Cloud snapshots");current.profiles.push(p);}
      p.records.unshift({...cleanSession({target:r.target_count,counts:r.counts}),id:uuid(),cloudId:r.record_id,dirty:false,updatedAt:Date.now()});known.add(r.record_id);
    }
    syncMessage=saveDb()?"synced":"storage";
  } catch { if(db===current)syncMessage="failed"; }
  finally {syncBusy=false;renderProfileAndHistory();}
}

function renderAll() {
  applyUiLanguage();

  document.getElementById("logoutQuick").hidden=!account;
  document.getElementById("logoutQuick").textContent=db.lang==="en"?"Sign out":"خروج";
  document.dispatchEvent(new Event("hemo-language"));
  renderNetStatus();
  renderCounter();
  if(document.getElementById("morphology").classList.contains("active"))renderMorph();
  renderReport(false);
  renderProfileAndHistory();
}

document.querySelectorAll(".tabs button").forEach(b => {
  b.onclick = () => {
    document.querySelectorAll(".tabs button").forEach(x => x.classList.remove("active"));
    document.querySelectorAll(".panel").forEach(p => p.classList.remove("active","swipe-enter"));
    b.classList.add("active");
    if(b.dataset.tab!=="counter"){stopCountVoice();document.body.classList.remove("counter-focus");}
    document.getElementById(b.dataset.tab).classList.add("active");
    // Navigating does not change locale, data or network state. Avoid rebuilding
    // all hidden panels and broadcasting hemo-language on every swipe.
    for(const tab of document.querySelectorAll(".tabs button"))tab.setAttribute("aria-pressed",String(tab===b));
    if(b.dataset.tab==="counter")renderCounter();
    else if(b.dataset.tab==="morphology")renderMorph();
    else if(b.dataset.tab==="report")renderReport(false);
    else if(b.dataset.tab==="history")renderProfileAndHistory();
  };
});

document.getElementById("historySearch").oninput=renderProfileAndHistory;
document.getElementById("profileSelect").onchange = e => { switchProfile(e.target.value); };
document.getElementById("btnLayout").onclick = () => { const p=activeProfile().counterPrefs;p.layout=p.layout==="grid"?"grouped":"grid"; saveDb(); renderAll(); };
document.getElementById("btnSound").onclick = () => { db.sound = !db.sound; saveDb(); renderAll(); };
document.getElementById("btnLang").onclick = () => { db.lang = db.lang === "both" ? "en" : "both"; saveDb(); renderAll(); };
document.getElementById("btnTheme").onclick = () => {
  const h = document.documentElement;
  h.dataset.theme = h.dataset.theme === "dark" ? "light" : "dark"; try{localStorage.setItem("hemo_theme",h.dataset.theme);}catch{} themeIcon();
};
document.querySelectorAll(".target-btn").forEach(b => b.onclick = () => { stopCountVoice();session.target = Number(b.dataset.target); renderCounter(); });
document.querySelectorAll(".plt-btn").forEach(b => b.onclick = () => { session.plt = b.dataset.plt; renderMorph(); renderReport(); });

document.getElementById("alertToggle").onclick=()=>{const b=document.getElementById("alertToggle");setCounterAlertsOpen(!b.hidden&&b.getAttribute("aria-expanded")!=="true");};
document.getElementById("btnDecLast").onclick = () => decrementCell(session.lastId);
document.getElementById("btnUndo").onclick = () => { undoDiff(); };
function undoDiff(){if(arrangingCells)return;const id=session.history.at(-1);if(!id)return;const redo=session.redo.slice();decrementCell(id);session.redo=[...redo,id];renderCounter();}
document.getElementById("btnRedo").onclick=()=>{const id=session.redo.pop();if(!id||arrangingCells)return;const redo=session.redo.slice();incrementCell(WBC.find(c=>c.id===id));session.redo=redo;renderCounter();};
document.getElementById("btnReset").onclick = () => { if(!confirm(db.lang==="en"?"Clear WBC differential only? Other counters and morphology are kept.":"فقط افتراق WBC پاک شود؟ سایر شمارنده‌ها و مورفولوژی حفظ می‌شوند."))return; stopCountVoice();session.counts={};session.history=[];session.redo=[];session.lastId=null;setCounterAlertsOpen(false);renderAll(); };
document.getElementById("morphSearch").oninput = renderMorph;

["sampleId", "patientName", "rawWbc"].forEach(id => {
  const el = document.getElementById(id);
  el.oninput = () => { session.header[id] = el.value; renderReport(); };
});

document.getElementById("btnSaveCase").onclick = () => {
  if(!persistDraft())return;
  const p = activeProfile();
  const id = uuid();
  const rec = {
    id, updatedAt: Date.now(), ...(account && db.cloudConsent && !CounterCore.hasData(session.manual) && !LYMPHOID_DETAILS.some(c=>session.counts[c.id]>0) && [100,200,500].includes(session.target) ? {cloudId:uuid(),dirty:true}:{}), target: session.target, history:[...session.history], manual:CounterCore.clean(session.manual),redo:[...session.redo],
    counts: { ...session.counts }, grades: { ...session.grades }, morphEvidence: globalThis.HemoClinical?.cleanEvidence(session.morphEvidence,session.grades)||{},
    plt: session.plt, header: { ...session.header }
  };
  const idx = p.records.findIndex(x => x.id === id);
  if (idx >= 0) p.records[idx] = rec; else p.records.unshift(rec);
  session.id = id;
  persistDraft(); renderProfileAndHistory();
  syncPending();
};

document.getElementById("profName").oninput = e => { activeProfile().name = e.target.value || "Operator"; saveDb(); renderProfileAndHistory(); };
document.getElementById("profCode").oninput = e => { activeProfile().code = e.target.value; saveDb(); };
document.getElementById("syncConsent").onchange = e => {
  if(syncBusy){e.target.checked=db.cloudConsent;return;}
  db.cloudConsent=!!account && e.target.checked && confirm(db.lang==="en"?"Send only cell-count snapshots to your account? Do not use cloud sync for identifiable patient data.":"فقط شمارش سلول‌ها به حساب فرستاده شود؟ داده هویتی بیمار نباید همگام شود.");
  saveDb();renderProfileAndHistory();if(db.cloudConsent)syncPending();
};

document.getElementById("btnAddProfile").onclick = () => {
  const name = prompt(db.lang === "en" ? "Profile name:" : "نام پروفایل:");
  if (!name) return;
  const p = defaultProfile(`p_${Date.now()}`, name.trim(), "");
  db.profiles.push(p);
  switchProfile(p.id);
};

document.getElementById("btnSyncNow").onclick = syncPending;
document.getElementById("btnBackupAll").onclick = () => {
  const blob = new Blob([JSON.stringify(db, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "hemocount-backup.json";
  a.click();
};
document.getElementById("btnRestoreTrigger").onclick = () => document.getElementById("restoreFile").click();
document.getElementById("restoreFile").onchange = async e => {
  const f = e.target.files?.[0];
  if (!f) return;
  try {
    if(f.size>10_000_000)throw Error("File too large");
    const parsed=JSON.parse(await f.text());
    if(!Array.isArray(parsed.profiles))throw Error("Invalid backup");
    if(!confirm(db.lang==="en"?"Import as new local profiles? Existing data will be kept.":"به‌عنوان پروفایل‌های محلی جدید وارد شود؟ اطلاعات فعلی حفظ می‌شوند."))return;
    const incoming=normalizeDb(parsed);
    for(const p of incoming.profiles){const draft=incoming.drafts[p.id];p.id=uuid();p.records.forEach(r=>r.id=uuid());db.profiles.push(p);if(draft){delete draft.id;db.drafts[p.id]=draft;}}
    saveDb();renderAll();
  }catch{alert(db.lang==="en"?"Invalid backup file.":"فایل پشتیبان نامعتبر است.");}finally{e.target.value="";}
};

document.getElementById("btnCopy").onclick = () => navigator.clipboard?.writeText(buildReportText(session));
document.getElementById("btnPrint").onclick = () => window.print();
document.getElementById("btnJson").onclick = () => {
  const blob = new Blob([JSON.stringify(session, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `${session.header.sampleId || "hemocount"}.json`;
  a.click();
};

window.addEventListener("keydown", e => {
  if (e.repeat || arrangingCells || !document.getElementById("counter").classList.contains("active") || session.manual.mode!=="diff" || document.querySelector("dialog[open]") || document.getElementById("authDialog").open || ["INPUT","SELECT","TEXTAREA","BUTTON"].includes(document.activeElement?.tagName) || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key >= "1" && e.key <= "9") {
    const cell = orderedWbc()[Number(e.key) - 1];
    if (cell) incrementCell(cell);
  } else if (e.key === "Backspace") {
    e.preventDefault(); undoDiff();
  }
});

window.addEventListener("online", () => { renderNetStatus(); syncPending(); });
window.addEventListener("offline", renderNetStatus);
window.addEventListener("storage",e=>{if(e.key===storageKey && e.newValue!==lastStored)document.getElementById("storageWarning").hidden=false;});

const dialog=document.getElementById("authDialog");
const authStatus=document.getElementById("authStatus");
const form=document.getElementById("authForm");
const password=document.getElementById("authPassword");
let authBusy=false;
let authFa=false;
const authStrings=[
["Sign in to your account or count offline as a guest.","Email","Password","Sign in","Sign up","Continue as guest","Cloud is not configured. Guest mode is available offline.","Check your email, verify, then sign in.","Authentication failed. Check credentials or network."],
["وارد حساب خود شوید یا به‌صورت مهمان آفلاین شمارش کنید.","ایمیل","رمز عبور","ورود","ثبت‌نام","ادامه به‌صورت مهمان","اتصال ابری تنظیم نشده است. حالت مهمان در دسترس است.","ایمیل خود را تأیید کنید و سپس وارد شوید.","ورود یا ثبت‌نام ناموفق بود. اطلاعات حساب یا اتصال شبکه را بررسی کنید."]
];
let authMessage=-1;
function authText(n){authMessage=n;authStatus.textContent=n<0?"":authStrings[+authFa][n];}
function renderAuthLanguage(){
 const t=authStrings[+authFa];
 dialog.lang=authFa?"fa":"en";
 dialog.querySelector("p.sub").textContent=t[0];
 form.querySelectorAll("label").forEach((el,i)=>el.firstChild.nodeValue=t[i+1]);
 ["loginButton","signupButton","guestButton"].forEach((id,i)=>document.getElementById(id).textContent=t[i+3]);
 document.getElementById("authLanguage").textContent=authFa?"English":"فارسی";
 authText(authMessage);
}
document.getElementById("authLanguage").onclick=()=>{authFa=!authFa;renderAuthLanguage();};
renderAuthLanguage();
function showAuth(){
  authText(HemoCloud.configured?-1:6);
  form.querySelectorAll("input,button").forEach(el=>el.disabled=!HemoCloud.configured);
  if(!dialog.open)dialog.showModal();
}
async function authenticate(signup){
  if(authBusy || !form.reportValidity())return;
  authBusy=true;form.querySelectorAll("button").forEach(el=>el.disabled=true);
  document.getElementById("guestButton").disabled=true;
  try{
    const email=document.getElementById("authEmail").value.trim(), pw=password.value;
    if(signup){await HemoCloud.signup(email,pw);authText(7);}
    else {
      const user=await HemoCloud.login(email,pw);
      if(!switchAccount(user)){await HemoCloud.logout();throw Error("Storage unavailable");}
      dialog.close();syncPending();
    }
  }catch(error){
    authText(8);
    const messages={
      over_email_send_rate_limit:["Email sending limit reached. Try later.","محدودیت ارسال ایمیل؛ بعداً تلاش کنید."],
      email_not_confirmed:["Confirm your email first.","ابتدا ایمیل خود را تأیید کنید."],
      invalid_credentials:["Incorrect email or password.","ایمیل یا رمز عبور نادرست است."],
      weak_password:["Choose a stronger password.","رمز عبور قوی‌تری انتخاب کنید."],
      email_address_invalid:["Use a valid email address.","ایمیل معتبر وارد کنید."],
      signup_disabled:["Registration is disabled on the server.","ثبت‌نام در سرور غیرفعال است."]
    };
    const code=String(error.code||"");
    const safeCode=/^[a-z0-9_]{1,64}$/.test(code)?code:"";
    const status=Number.isInteger(error.status)?error.status:0;
    const detail=messages[safeCode] || (status===429?["Too many requests. Try later.","درخواست بیش از حد؛ بعداً تلاش کنید."]:null);
    if(detail)authStatus.textContent=detail[+authFa];
    if(status)authStatus.textContent+=" (HTTP "+status+(safeCode?", "+safeCode:"")+")";
  }
  finally{password.value="";authBusy=false;form.querySelectorAll("button").forEach(el=>el.disabled=!HemoCloud.configured);document.getElementById("guestButton").disabled=false;}
}
form.onsubmit=e=>{e.preventDefault();authenticate(false);};
document.getElementById("signupButton").onclick=()=>authenticate(true);
document.getElementById("guestButton").onclick=()=>{try{localStorage.setItem("hemo_guest_preference","1");}catch{} password.value="";dialog.close();};
dialog.addEventListener("cancel",e=>{e.preventDefault();if(!authBusy)dialog.close();});
document.getElementById("logoutQuick").onclick=async()=>{if(syncBusy||!account)return;if(!switchAccount(null))return;await HemoCloud.logout();renderAll();};
document.getElementById("accountButton").onclick=async()=>{
  if(syncBusy)return;
  if(account){document.getElementById("tabHistory").click();document.querySelector("#history .history-settings").open=true;}
  else showAuth();
};
// Discard email-confirmation fragment without persisting tokens; user signs in explicitly.
if(location.hash.includes("access_token=")||location.hash.includes("error="))history.replaceState(null,"",location.pathname+location.search);
replaceSession(db.drafts[db.activeProfileId]);renderAll();
let guestPreferred=false;try{guestPreferred=localStorage.getItem("hemo_guest_preference")==="1";}catch{}
HemoBoot.afterInstall(()=>{if(!guestPreferred)showAuth();});
const mobileTheme=document.getElementById("mobileTheme");
const uiSvg=path=>'<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+path+'</svg>';
function themeIcon(){
 const dark=document.documentElement.dataset.theme==="dark";HemoMobileShell.syncTheme();
 const icon=uiSvg(dark?'<path d="M20.5 15.1A8.8 8.8 0 0 1 8.9 3.5 9 9 0 1 0 20.5 15.1Z"/>':'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4"/>');
 mobileTheme.innerHTML=icon;document.getElementById("btnTheme").innerHTML=icon;
}
mobileTheme.onclick=()=>document.getElementById("btnTheme").click();themeIcon();
// The name field is a real editable text input from the first tap. On iOS
// a programmatic focus after turning a readonly input writable can miss the keyboard.
const quickName=document.getElementById("quickName"),renameButton=document.getElementById("quickRename");
let nameBeforeEdit="";
function saveQuickName(){
 const value=quickName.value.trim().slice(0,100);
 if(value&&value!==nameBeforeEdit){activeProfile().name=value;saveDb();}
 quickName.value=activeProfile().name==="Default Operator"&&db.lang!=="en"?"کاربر پیش‌فرض":activeProfile().name;
 nameBeforeEdit=quickName.value;
}
quickName.addEventListener("focus",()=>{nameBeforeEdit=quickName.value;});
renameButton.onclick=()=>{quickName.focus({preventScroll:true});quickName.select();};
quickName.addEventListener("blur",()=>{saveQuickName();renderProfileAndHistory();});
quickName.addEventListener("keydown",e=>{
 if(e.isComposing)return;
 if(e.key==="Enter"){e.preventDefault();quickName.blur();}
 if(e.key==="Escape"){e.preventDefault();e.stopPropagation();quickName.value=nameBeforeEdit;quickName.blur();}
});
const settingsButton=document.getElementById("mobileSettings");
const settingsHeader=document.querySelector("header"), settingsMenu=document.getElementById("settingsMenu"),mobileDock=document.getElementById("mobileDock"),mainControls=settingsHeader.querySelector(".controls"),mobileDockQuery=matchMedia("(max-width:760px)");
const dockSafeArea=document.getElementById("dockSafeArea"),dockSize=54,dockHeight=62,menuDockSize=38,edgeInset=8;
let dockAnchor={edge:"right",t:1},dockDrag=null,ignoreDockClickUntil=0;
try{const p=JSON.parse(localStorage.getItem("hemo_dock_anchor")||"null");if(p&&["left","right"].includes(p.edge)&&Number.isFinite(p.t))dockAnchor={edge:p.edge,t:Math.max(0,Math.min(1,p.t))};}catch{}
const clamp=(v,min,max)=>Math.min(Math.max(min,max),Math.max(min,v));
function dockBounds(){
 const r=dockSafeArea.getBoundingClientRect(),v=window.visualViewport;
 const left=Math.max(r.left,v?.offsetLeft||0),top=Math.max(r.top,v?.offsetTop||0),right=Math.min(r.right,(v?.offsetLeft||0)+(v?.width||innerWidth)),bottom=Math.min(r.bottom,(v?.offsetTop||0)+(v?.height||innerHeight));
 return {left,top,right,bottom};
}
function anchorPoint(b){
 const t=dockAnchor.t;
 return {x:dockAnchor.edge==="left"?b.left:b.right-dockSize,y:b.top+8+Math.max(0,b.bottom-b.top-dockHeight-16)*t};
}
function dockXY(x,y){
 mobileDock.style.setProperty("--dock-x",Math.round(x)+"px");mobileDock.style.setProperty("--dock-y",Math.round(y)+"px");
 mobileDock.style.setProperty("--dock-right","auto");mobileDock.style.setProperty("--dock-bottom","auto");
}
function positionDock(){
 if(mobileDock.hidden||dockDrag)return;
 const b=dockBounds(),point=anchorPoint(b),menu=document.body.dataset.settingsStyle==="menu";mobileDock.dataset.edge=dockAnchor.edge;
 const gap=8;
 if(menu){
  const hr=settingsHeader.getBoundingClientRect(),shortcuts=settingsHeader.querySelector(".header-shortcuts"),sr=shortcuts?.getBoundingClientRect(),size=menuDockSize;
  if(!mobileDock.classList.contains("open")){const x=sr&&sr.width?sr.left-size-6:hr.right-size-gap;dockXY(clamp(x,b.left+gap,b.right-size-gap),clamp(hr.top+(hr.height-size)/2,b.top+gap,b.bottom-size-gap));return;}
  mobileDock.style.setProperty("--dock-max-height",Math.max(120,b.bottom-hr.bottom-2*gap)+"px");mobileDock.style.width=Math.max(0,Math.min(340,b.right-b.left-2*gap))+"px";
  const w=mobileDock.offsetWidth,h=mobileDock.offsetHeight;dockXY(clamp(b.right-gap-w,b.left+gap,b.right-w-gap),clamp(hr.bottom+gap,b.top+gap,b.bottom-h-gap));return;
 }
 if(!mobileDock.classList.contains("open")){dockXY(point.x,point.y);return;}
 mobileDock.style.setProperty("--dock-max-height",Math.max(120,b.bottom-b.top-2*gap)+"px");mobileDock.style.width=Math.max(0,Math.min(350,b.right-b.left-2*gap))+"px";
 const w=mobileDock.offsetWidth,h=mobileDock.offsetHeight,x=dockAnchor.edge==="left"?b.left+gap:b.right-gap-w,y=clamp(point.y+dockHeight/2-h/2,b.top+gap,b.bottom-h-gap);
 dockXY(clamp(x,b.left+gap,b.right-w-gap),y);
}
const originalSettingsIcon='<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1M18.4 5.6l-2.1 2.1m-8.6 8.6-2.1 2.1"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2.2"/></svg>';
const hamburgerSettingsIcon='<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';
function setSettingsOpen(open){
 if(!open&&document.activeElement===quickName)quickName.blur();
 settingsHeader.classList.toggle("settings-open",open);mobileDock.classList.toggle("open",open);settingsButton.setAttribute("aria-expanded",String(open));
 if(mobileDockQuery.matches&&document.body.dataset.settingsStyle==="menu")mobileDock.hidden=!open;
 if(!open)mobileDock.style.removeProperty("width");positionDock();
}
function placeSettings(){
 const wasOpen=settingsHeader.classList.contains("settings-open");
 if(mobileDockQuery.matches){
  mobileDock.append(mainControls);
  if(document.body.dataset.settingsStyle==="menu"){
   settingsHeader.querySelector(".header-shortcuts")?.prepend(settingsButton);
   settingsButton.dataset.shortcut="settings";
   settingsButton.innerHTML=hamburgerSettingsIcon;
   settingsButton.setAttribute("aria-label",document.documentElement.lang==="fa"?"تنظیمات":"Settings");
   mobileDock.hidden=!wasOpen;
  }else{
   mainControls.insertBefore(settingsButton,settingsMenu);
   settingsButton.removeAttribute("data-shortcut");
   settingsButton.innerHTML=originalSettingsIcon;
   mobileDock.hidden=false;
  }
  settingsHeader.classList.toggle("settings-open",wasOpen);
  mobileDock.classList.toggle("open",wasOpen);
  settingsButton.setAttribute("aria-expanded",String(wasOpen));
  if(!wasOpen)mobileDock.style.removeProperty("width");
  positionDock();
 }else{
  // Changing a preference must not dismiss the desktop settings workspace.
  settingsHeader.append(mainControls);
  if(document.body.dataset.settingsStyle==="menu"){
    settingsHeader.querySelector(".header-shortcuts")?.prepend(settingsButton);
    settingsButton.dataset.shortcut="settings";
    settingsButton.innerHTML=hamburgerSettingsIcon;
    settingsButton.setAttribute("aria-label",document.documentElement.lang==="fa"?"تنظیمات":"Settings");
    mobileDock.hidden=true;
   }else{
    mainControls.insertBefore(settingsButton,settingsMenu);
    settingsButton.removeAttribute("data-shortcut");
    settingsButton.innerHTML=originalSettingsIcon;
    mobileDock.hidden=true;
   }
  setSettingsOpen(wasOpen);
 }
}
settingsButton.setAttribute("aria-controls","settingsMenu");
document.addEventListener("hemo-language",()=>{if(settingsButton.dataset.shortcut==="settings")settingsButton.setAttribute("aria-label",document.documentElement.lang==="fa"?"تنظیمات":"Settings");});
settingsButton.onclick=()=>{if(performance.now()<ignoreDockClickUntil)return;setSettingsOpen(!settingsHeader.classList.contains("settings-open"));};
// Move the collapsed handle to either side or anywhere on the bottom edge.
// A drag never toggles the settings and never enters the counter's swipe region.
settingsButton.addEventListener("pointerdown",e=>{
 if(!mobileDockQuery.matches||mobileDock.classList.contains("open")||document.body.dataset.settingsStyle==="menu"||!e.isPrimary||e.button!==0)return;
 const r=mobileDock.getBoundingClientRect();dockDrag={id:e.pointerId,x:e.clientX,y:e.clientY,left:r.left,top:r.top,moved:false};
 try{settingsButton.setPointerCapture(e.pointerId);}catch{}
});
settingsButton.addEventListener("pointermove",e=>{
 const d=dockDrag;if(!d||d.id!==e.pointerId)return;const dx=e.clientX-d.x,dy=e.clientY-d.y;
 if(!d.moved&&Math.hypot(dx,dy)<7)return;
 d.moved=true;mobileDock.classList.add("dragging");const b=dockBounds();
 dockXY(clamp(d.left+dx,b.left,b.right-dockSize),clamp(d.top+dy,b.top,b.bottom-dockHeight));
 if(e.cancelable)e.preventDefault();
});
function endDockDrag(e,cancel=false){
 const d=dockDrag;if(!d||e.pointerId!==d.id)return;dockDrag=null;mobileDock.classList.remove("dragging");
 if(d.moved){
  ignoreDockClickUntil=performance.now()+350;
  if(!cancel){
   const b=dockBounds(),r=mobileDock.getBoundingClientRect(),x=r.left+dockSize/2,y=r.top+dockHeight/2;
   let edge="left",distance=x-b.left;if(b.right-x<distance){edge="right";distance=b.right-x;}
   const t=(r.top-b.top-8)/Math.max(1,b.bottom-b.top-dockHeight-16);
   dockAnchor={edge,t:clamp(t,0,1)};try{localStorage.setItem("hemo_dock_anchor",JSON.stringify(dockAnchor));}catch{}
  }
 }
 positionDock();
}
settingsButton.addEventListener("pointerup",e=>endDockDrag(e));
settingsButton.addEventListener("pointercancel",e=>endDockDrag(e,true));
settingsButton.addEventListener("lostpointercapture",e=>endDockDrag(e,true));
window.addEventListener("resize",positionDock,{passive:true});
window.visualViewport?.addEventListener("resize",positionDock,{passive:true});
window.visualViewport?.addEventListener("scroll",positionDock,{passive:true});
 document.addEventListener("hemo-settings-style",placeSettings);
if(typeof ResizeObserver!=="undefined")new ResizeObserver(()=>{if(mobileDock.classList.contains("open"))positionDock();}).observe(mobileDock);
// Dismiss only a genuine outside click; scrolling (including dock padding/scrollbar) is not dismissal.
const settingsInside=target=>mainControls.contains(target)||mobileDock.contains(target)||settingsButton.contains(target);
let settingsPointer=null;
document.addEventListener("pointerdown",e=>{settingsPointer={id:e.pointerId,x:e.clientX,y:e.clientY,inside:settingsInside(e.target),moved:false};},true);
document.addEventListener("pointermove",e=>{if(settingsPointer?.id===e.pointerId&&Math.hypot(e.clientX-settingsPointer.x,e.clientY-settingsPointer.y)>8)settingsPointer.moved=true;},true);
document.addEventListener("pointercancel",e=>{if(settingsPointer?.id===e.pointerId)settingsPointer.moved=true;},true);
document.addEventListener("click",e=>{
 const gesture=settingsPointer;settingsPointer=null;
 if(!settingsHeader.classList.contains("settings-open"))return;
 if(settingsInside(e.target)||e.detail!==0&&(gesture?.inside||gesture?.moved))return;
 const tab=e.target.closest?.(".tabs button");
 setSettingsOpen(false);
 if(!tab&&!e.target.closest?.('#updateBanner,dialog,#headerVersion')){e.preventDefault();e.stopImmediatePropagation();}
},true);
document.getElementById("accountButton").addEventListener("click",()=>setSettingsOpen(false));
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&settingsHeader.classList.contains("settings-open")&&e.target!==quickName){e.preventDefault();setSettingsOpen(false);settingsButton.focus();}},true);
mobileDockQuery.addEventListener("change",placeSettings);placeSettings();

// ODS unified glass — scroll-linked shape, continuous in both directions.
(()=> {
 const tabs=document.querySelector(".tabs"),header=document.querySelector("header");
 if(!tabs||!header)return;
 const marker=document.createElement("span");
 marker.style.cssText="display:block;height:0;pointer-events:none";
 marker.setAttribute("aria-hidden","true");tabs.before(marker);
 const mobile=matchMedia("(max-width:600px)"),reduce=matchMedia("(prefers-reduced-motion:reduce)");
 let value=0,target=0,raf=0,last=0,release=0;
 function frame(now){
   const dt=last?Math.min(40,now-last):16;last=now;
   value=reduce.matches?target:value+(target-value)*(1-Math.exp(-dt/85));
   if(Math.abs(target-value)<.002)value=target;
   const age=release?now-release:9999;
   const ripple=reduce.matches||age>520?0:Math.sin(age/48)*Math.exp(-age/145)*2.8;
   tabs.style.setProperty("--recoil",ripple.toFixed(3)+"px");
   tabs.style.setProperty("--detach",value.toFixed(4));
   if(value!==target||age<520)raf=requestAnimationFrame(frame);else{raf=0;last=0;}
 }
 function update(){
   const headerRect=header.getBoundingClientRect();if(headerRect.height>0)document.documentElement.style.setProperty("--hemo-header-height",headerRect.height+"px");
   const top=headerRect.bottom;
   const distance=top-marker.getBoundingClientRect().top;
   const p=Math.max(0,Math.min(1,distance/72));
   const next=p*p*p*(p*(6*p-15)+10);
   if(next>=.94&&target<.94&&mobile.matches&&!reduce.matches)release=performance.now();
   if(next<.65)release=0;
   target=next;
   tabs.classList.toggle("ods-glass",mobile.matches);
   tabs.classList.toggle("is-floating",distance>1);
   if(!raf)raf=requestAnimationFrame(frame);
 }
 addEventListener("scroll",update,{passive:true});addEventListener("resize",update,{passive:true});
 mobile.addEventListener("change",update);reduce.addEventListener("change",update);
 if(typeof ResizeObserver!=="undefined")new ResizeObserver(update).observe(header);
 update();
})();

HemoBoot.markCore();
