// Configurable Support & Community Links (edit here without touching HTML)
const APP_CONFIG = {
  supportUrl: "https://t.me/oligosoft",
  feedbackUrl: "https://t.me/oligosoft",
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
    sampleId: "Sample ID", patientName: "Patient Name (Local Only)", rawWbc: "Raw WBC (x10³/µL)",
    saveCase: "Save to Profile", copy: "Copy Report", print: "Print / Save PDF", exportJson: "Export JSON",
    profileTitle: "User Profile & Cloud Sync (Supabase / Offline-First)",
    privacy: "Privacy: Patient names are never sent to the server — only anonymized sample codes & counts sync.",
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
    sampleId: "کد نمونه", patientName: "نام بیمار (فقط محلی)", rawWbc: "WBC خام (x10³/µL)",
    saveCase: "ذخیره در پروفایل", copy: "کپی گزارش", print: "چاپ / ذخیره PDF", exportJson: "خروجی JSON",
    profileTitle: "پروفایل کاربر و همگام‌سازی ابری (Supabase / آفلاین)",
    privacy: "حریم خصوصی: نام بیمار به سرور ارسال نمی‌شود — فقط کد نمونه و شمارش‌ها همگام می‌شوند.",
    newProfile: "پروفایل جدید", syncNow: "همگام‌سازی", backupAll: "بکاپ کل JSON", restore: "بازیابی JSON",
    historyTitle: "گزارش‌های ذخیره‌شده", noRecords: "هنوز گزارشی ذخیره نشده است.",
    load: "باز کردن", del: "حذف", support: "پشتیبانی / ادمین", feedback: "ارسال فیدبک"
  }
};

const MORPH = [
  ["RBC Size", "اندازه RBC", true, [
    ["aniso", "Anisocytosis", "آنیزوسیتوز"],
    ["micro", "Microcytosis", "میکروسیتوز"],
    ["macro", "Macrocytosis", "ماکروسیتوز"]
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
    ["lgl", "Large Granular Lymphocytes", "LGL"],
    ["barr_body", "Barr Body (Drumstick)", "جسم بار"]
  ]],
  ["Platelets", "پلاکت", false, [
    ["giant_plt", "Giant Platelets", "پلاکت غول‌پیکر"],
    ["large_plt", "Large Platelets", "پلاکت بزرگ"],
    ["plt_clump", "Platelet Clumping", "تجمع پلاکتی"],
    ["plt_sat", "Platelet Satellitism", "ستلایتیسم"],
    ["hypogran_plt", "Hypogranular Platelets", "هیپوگرانولار"]
  ]]
];

const DB_KEY = "hemocount_v2_db";
const defaultProfile = (id = "default", name = "Default Operator", code = "") => ({
  id, name, code, records: []
});

const db = Object.assign({
  activeProfileId: "default",
  sound: true,
  vibrate: true,
  layout: "grid", // "grid" | "grouped"
  lang: "both",   // "both" (FA UI + EN/FA cells) | "en"
  syncUrl: "",
  syncToken: "",
  profiles: [defaultProfile()]
}, JSON.parse(localStorage.getItem(DB_KEY) || "{}"));

const openGroups = { white: true, abnormal: true, red: true };

function t() { return db.lang === "en" ? UI_TEXT.en : UI_TEXT.fa; }
function activeProfile() { return db.profiles.find(p => p.id === db.activeProfileId) || db.profiles[0]; }
function saveDb() { localStorage.setItem(DB_KEY, JSON.stringify(db)); }

const session = {
  target: 100, counts: {}, history: [], grades: {},
  plt: "Adequate", lastId: null,
  header: { sampleId: "", patientName: "", rawWbc: "" }
};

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
  if (!db.vibrate || !navigator.vibrate) return;
  try { navigator.vibrate(ms); } catch {}
}

function totalWbc() {
  return WBC.filter(c => !c.nrbc).reduce((s, c) => s + (session.counts[c.id] || 0), 0);
}

function incrementCell(c) {
  session.counts[c.id] = (session.counts[c.id] || 0) + 1;
  session.history.push(c.id);
  session.lastId = c.id;
  const newTot = totalWbc();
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
  if (!id || !session.counts[id]) return;
  const cur = session.counts[id] - 1;
  if (cur <= 0) delete session.counts[id]; else session.counts[id] = cur;
  triggerVibrate(10);
  renderAll();
}

function applyUiLanguage() {
  const tx = t();
  document.getElementById("tabCounter").textContent = tx.counter;
  document.getElementById("tabMorph").textContent = tx.morphology;
  document.getElementById("tabReport").textContent = tx.report;
  document.getElementById("tabHistory").textContent = tx.history;
  document.getElementById("btnUndo").textContent = tx.undo;
  document.getElementById("btnReset").textContent = tx.reset;
  document.getElementById("btnDecLast").textContent = tx.decLast;
  document.getElementById("btnLayout").textContent = db.layout === "grouped" ? tx.layoutGrouped : tx.layoutGrid;
  document.getElementById("btnSound").textContent = db.sound ? tx.soundOn : tx.soundOff;
  document.getElementById("btnVibrate").textContent = db.vibrate ? tx.vibOn : tx.vibOff;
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
  document.getElementById("profileCardTitle").textContent = tx.profileTitle;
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
      <span class="code ${c.imm ? "imm" : ""}">${c.code}${idx < 9 ? ` [${idx + 1}]` : ""}</span>
      <span class="cnt num">${cnt}</span>
    </div>
    <div style="margin-top:6px;">
      <div style="font-size:12px;font-weight:600">${c.en}</div>
      <div class="sub">${db.lang === "en" ? pct : `<span class="rtl">${c.fa}</span>${pct ? ` • <span class="num">${pct}</span>` : ""}`}</div>
    </div>
    <div class="cell-actions">
      <span class="sub num">${pct || (c.nrbc ? "/100 WBC" : "0.0%")}</span>
      <button type="button" class="btn-minus" title="-1">−</button>
    </div>`;
  el.onclick = () => incrementCell(c);
  el.querySelector(".btn-minus").onclick = (e) => { e.stopPropagation(); decrementCell(c.id); };
  return el;
}

function renderCounter() {
  const tot = totalWbc();
  const nrbc = session.counts.nrbc || 0;
  const tx = t();
  document.getElementById("totalLabel").textContent = `${tot} / ${session.target}`;
  document.getElementById("nrbcLabel").textContent = `NRBC: ${nrbc} / ${tot || session.target} WBC`;
  document.getElementById("progressBar").style.width = `${Math.min(100, (tot / session.target) * 100)}%`;

  document.querySelectorAll(".target-btn").forEach(b => {
    b.classList.toggle("active", Number(b.dataset.target) === session.target);
  });

  const lastCell = WBC.find(c => c.id === session.lastId);
  document.getElementById("lastHitLabel").textContent = lastCell
    ? `${tx.last}: ${lastCell.code} (${session.counts[lastCell.id] || 0}) — ${lastCell.en}`
    : `${tx.last}: —`;

  const alerts = [];
  const blastPct = tot > 0 ? ((session.counts.blast || 0) * 100) / tot : 0;
  if (blastPct >= 20) alerts.push(`Blast ${blastPct.toFixed(1)}% (Review)`);
  if (nrbc >= 10) alerts.push(`NRBC ${nrbc} (Verify Corrected WBC)`);
  if (session.grades.schisto) alerts.push(`Schistocyte ${session.grades.schisto}`);
  document.getElementById("clsiAlerts").innerHTML = alerts.map(a => `<span class="alert-chip">${a}</span>`).join("");

  const container = document.getElementById("cellContainer");
  container.innerHTML = "";

  if (db.layout === "grouped") {
    ["white", "abnormal", "red"].forEach(groupKey => {
      const cells = WBC.filter(c => c.group === groupKey);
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
      cells.forEach(c => {
        const cnt = session.counts[c.id] || 0;
        const pct = !c.nrbc && tot > 0 ? `${((cnt * 100) / tot).toFixed(1)}%` : "";
        const card = document.createElement("div");
        card.className = `grouped-card ${session.lastId === c.id ? "last-hit" : ""}`;
        card.innerHTML = `
          <div class="grouped-badge num">${cnt}</div>
          <div class="grouped-mid">
            <div class="code ${c.imm ? "imm" : ""}">${c.code}</div>
            <div style="font-size:12px;font-weight:600">${c.en}</div>
            ${db.lang === "en" ? "" : `<div class="sub rtl">${c.fa}</div>`}
          </div>
          <div class="grouped-foot">
            <span class="num">${pct || (c.nrbc ? "NRBC" : "0%")}</span>
            <button type="button" class="btn-minus" title="-1">−</button>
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
    WBC.forEach((c, idx) => grid.appendChild(renderCellCardGrid(c, idx, tot)));
    container.appendChild(grid);
  }
}

function renderMorph() {
  const q = (document.getElementById("morphSearch").value || "").trim().toLowerCase();
  const wrap = document.getElementById("morphList");
  wrap.innerHTML = "";
  document.querySelectorAll(".plt-btn").forEach(b => b.classList.toggle("active", b.dataset.plt === session.plt));

  MORPH.forEach(([catEn, catFa, gradeable, items]) => {
    const filtered = items.filter(([, en, fa]) => !q || en.toLowerCase().includes(q) || fa.includes(q));
    if (!filtered.length) return;
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `<div style="font-weight:700;color:var(--accent);margin-bottom:6px">${catEn} ${db.lang === "en" ? "" : `— <span class="rtl">${catFa}</span>`}</div>`;
    filtered.forEach(([id, en, fa]) => {
      const cur = session.grades[id] || "-";
      const row = document.createElement("div");
      row.className = "morph-row";
      const opts = gradeable ? ["-", "1+", "2+", "3+", "4+"] : ["-", "Present"];
      row.innerHTML = `
        <div>
          <div style="font-size:13px;font-weight:600">${en}</div>
          <div class="sub rtl">${db.lang === "en" ? "" : fa}</div>
        </div>
        <div class="grades">${opts.map(o => `<button class="${cur === o ? "active" : ""}" data-val="${o}">${o}</button>`).join("")}</div>`;
      row.querySelectorAll("button").forEach(b => {
        b.onclick = () => {
          if (b.dataset.val === "-") delete session.grades[id]; else session.grades[id] = b.dataset.val;
          renderMorph(); renderReport(); renderCounter();
        };
      });
      card.appendChild(row);
    });
    wrap.appendChild(card);
  });
}

function buildReportText(rec = session) {
  const tot = WBC.filter(c => !c.nrbc).reduce((s, c) => s + (rec.counts[c.id] || 0), 0);
  const nrbc = rec.counts.nrbc || 0;
  const raw = parseFloat(rec.header.rawWbc);
  const p = activeProfile();
  const lines = [
    "PERIPHERAL BLOOD SMEAR REPORT (CLSI H20-A2)",
    "-----------------------------------------",
    `Operator:  ${p.name}${p.code ? ` (${p.code})` : ""}`,
    rec.header.sampleId ? `Sample ID: ${rec.header.sampleId}` : null,
    rec.header.patientName ? `Patient:   ${rec.header.patientName}` : null,
    `Total WBC Counted: ${tot}`,
    nrbc > 0 ? `NRBC: ${nrbc} / ${tot || rec.target} WBC` : null,
    (nrbc > 0 && !Number.isNaN(raw) && tot > 0) ? `Corrected WBC: ${((raw * tot) / (tot + nrbc)).toFixed(2)} x10³/µL` : null,
    "", "[WBC DIFFERENTIAL]",
    ...WBC.filter(c => !c.nrbc && (rec.counts[c.id] || 0) > 0).map(c => {
      const cnt = rec.counts[c.id];
      return `- ${c.en}: ${cnt} (${tot ? ((cnt * 100) / tot).toFixed(1) : "0.0"}%)`;
    }),
    "", "[PLATELET ESTIMATE]", `- Estimate: ${rec.plt}`
  ].filter(Boolean);

  MORPH.forEach(([catEn, , , items]) => {
    const active = items.filter(([id]) => rec.grades[id]);
    if (active.length) {
      lines.push("", `[${catEn.toUpperCase()}]`);
      active.forEach(([id, en]) => lines.push(`- ${en}: ${rec.grades[id]}`));
    }
  });
  lines.push("", "Generated by HemoCount v2.1 • Oligosoft");
  return lines.join("\n");
}

function renderReport() {
  document.getElementById("reportOut").textContent = buildReportText(session);
}

function renderProfileAndHistory() {
  const tx = t();
  const sel = document.getElementById("profileSelect");
  sel.innerHTML = db.profiles.map(p => `<option value="${p.id}" ${p.id === db.activeProfileId ? "selected" : ""}>${p.name}</option>`).join("");
  const p = activeProfile();
  document.getElementById("profName").value = p.name;
  document.getElementById("profCode").value = p.code;
  document.getElementById("syncUrl").value = db.syncUrl || "";
  document.getElementById("syncToken").value = db.syncToken || "";

  const pending = p.records.filter(r => r.dirty).length;
  document.getElementById("syncStatus").textContent = `Pending sync: ${pending} • Total saved: ${p.records.length}`;

  const list = document.getElementById("historyList");
  list.innerHTML = p.records.length ? "" : `<div class="sub">${tx.noRecords}</div>`;
  p.records.forEach(r => {
    const div = document.createElement("div");
    div.className = "hist-item";
    div.innerHTML = `
      <div>
        <div style="font-weight:600">${r.header.sampleId || "Untitled"} ${r.dirty ? "• [Unsynced]" : "• [Synced]"}</div>
        <div class="sub num">${new Date(r.updatedAt).toLocaleString()}</div>
      </div>
      <div class="controls">
        <button data-act="load">${tx.load}</button>
        <button data-act="del">${tx.del}</button>
      </div>`;
    div.querySelector('[data-act="load"]').onclick = () => {
      Object.assign(session, JSON.parse(JSON.stringify(r)));
      ["sampleId", "patientName", "rawWbc"].forEach(k => document.getElementById(k).value = session.header[k] || "");
      renderAll();
    };
    div.querySelector('[data-act="del"]').onclick = () => {
      p.records = p.records.filter(x => x.id !== r.id);
      saveDb(); renderProfileAndHistory();
    };
    list.appendChild(div);
  });
}

async function syncPending() {
  const p = activeProfile();
  const dirty = p.records.filter(r => r.dirty);
  if (!db.syncUrl || !navigator.onLine || !dirty.length) {
    renderProfileAndHistory();
    return;
  }
  try {
    // Strip patientName before sending to cloud server for privacy
    const sanitized = dirty.map(r => ({
      id: r.id,
      sample_code: r.header.sampleId || null,
      target_count: r.target,
      counts: r.counts,
      grades: r.grades,
      platelet_estimate: r.plt,
      raw_wbc: r.header.rawWbc ? parseFloat(r.header.rawWbc) : null,
      updated_at: new Date(r.updatedAt).toISOString()
    }));

    const isSupabase = db.syncUrl.includes("supabase.co");
    const headers = {
      "Content-Type": "application/json",
      ...(db.syncToken ? { Authorization: `Bearer ${db.syncToken}` } : {}),
      ...(isSupabase && db.syncToken ? { apikey: db.syncToken, Prefer: "resolution=merge-duplicates" } : {})
    };
    const res = await fetch(db.syncUrl, {
      method: "POST",
      headers,
      body: JSON.stringify(isSupabase ? sanitized : { profileId: p.id, records: sanitized })
    });
    if (res.ok) {
      dirty.forEach(r => { r.dirty = false; });
      saveDb();
    }
  } catch {}
  renderProfileAndHistory();
}

function renderAll() {
  applyUiLanguage();
  renderNetStatus();
  renderCounter();
  renderMorph();
  renderReport();
  renderProfileAndHistory();
}

document.querySelectorAll(".tabs button").forEach(b => {
  b.onclick = () => {
    document.querySelectorAll(".tabs button").forEach(x => x.classList.remove("active"));
    document.querySelectorAll(".panel").forEach(p => p.classList.remove("active"));
    b.classList.add("active");
    document.getElementById(b.dataset.tab).classList.add("active");
    renderAll();
  };
});

document.getElementById("profileSelect").onchange = e => { db.activeProfileId = e.target.value; saveDb(); renderAll(); };
document.getElementById("btnLayout").onclick = () => { db.layout = db.layout === "grid" ? "grouped" : "grid"; saveDb(); renderAll(); };
document.getElementById("btnVibrate").onclick = () => { db.vibrate = !db.vibrate; if (db.vibrate) triggerVibrate(25); saveDb(); renderAll(); };
document.getElementById("btnSound").onclick = () => { db.sound = !db.sound; saveDb(); renderAll(); };
document.getElementById("btnLang").onclick = () => { db.lang = db.lang === "both" ? "en" : "both"; saveDb(); renderAll(); };
document.getElementById("btnTheme").onclick = () => {
  const h = document.documentElement;
  h.dataset.theme = h.dataset.theme === "dark" ? "light" : "dark";
};
document.querySelectorAll(".target-btn").forEach(b => b.onclick = () => { session.target = Number(b.dataset.target); renderCounter(); });
document.querySelectorAll(".plt-btn").forEach(b => b.onclick = () => { session.plt = b.dataset.plt; renderMorph(); renderReport(); });

document.getElementById("btnDecLast").onclick = () => decrementCell(session.lastId);
document.getElementById("btnUndo").onclick = () => { const last = session.history.pop(); decrementCell(last); };
document.getElementById("btnReset").onclick = () => { session.counts = {}; session.history = []; session.lastId = null; renderAll(); };
document.getElementById("morphSearch").oninput = renderMorph;

["sampleId", "patientName", "rawWbc"].forEach(id => {
  const el = document.getElementById(id);
  el.oninput = () => { session.header[id] = el.value; renderReport(); };
});

document.getElementById("btnSaveCase").onclick = () => {
  const p = activeProfile();
  const id = session.id || (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()));
  const rec = {
    id, updatedAt: Date.now(), dirty: true, target: session.target,
    counts: { ...session.counts }, grades: { ...session.grades },
    plt: session.plt, header: { ...session.header }
  };
  const idx = p.records.findIndex(x => x.id === id);
  if (idx >= 0) p.records[idx] = rec; else p.records.unshift(rec);
  session.id = id;
  saveDb();
  syncPending();
};

document.getElementById("profName").oninput = e => { activeProfile().name = e.target.value || "Operator"; saveDb(); renderProfileAndHistory(); };
document.getElementById("profCode").oninput = e => { activeProfile().code = e.target.value; saveDb(); };
document.getElementById("syncUrl").oninput = e => { db.syncUrl = e.target.value.trim(); saveDb(); };
document.getElementById("syncToken").oninput = e => { db.syncToken = e.target.value.trim(); saveDb(); };

document.getElementById("btnAddProfile").onclick = () => {
  const name = prompt(db.lang === "en" ? "Profile name:" : "نام پروفایل:");
  if (!name) return;
  const p = defaultProfile(`p_${Date.now()}`, name.trim(), "");
  db.profiles.push(p);
  db.activeProfileId = p.id;
  saveDb(); renderAll();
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
  const parsed = JSON.parse(await f.text());
  if (Array.isArray(parsed.profiles)) {
    Object.assign(db, parsed);
    saveDb(); renderAll();
  }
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
  if (["INPUT", "SELECT"].includes(document.activeElement?.tagName)) return;
  if (e.key >= "1" && e.key <= "9") {
    const cell = WBC[Number(e.key) - 1];
    if (cell) incrementCell(cell);
  } else if (e.key === "Backspace") {
    const last = session.history.pop();
    decrementCell(last);
  }
});

window.addEventListener("online", () => { renderNetStatus(); syncPending(); });
window.addEventListener("offline", renderNetStatus);

let deferredPrompt;
window.addEventListener("beforeinstallprompt", e => {
  e.preventDefault(); deferredPrompt = e;
  const btn = document.getElementById("btnInstall");
  btn.style.display = "inline-block";
  btn.onclick = async () => { deferredPrompt.prompt(); deferredPrompt = null; btn.style.display = "none"; };
});

if ("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js");
renderAll();
