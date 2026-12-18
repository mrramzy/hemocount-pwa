const WBC = [
  { id: "neut", code: "NEU", en: "Segmented Neutrophil", fa: "نوتروفیل سگمانته", imm: false },
  { id: "band", code: "BND", en: "Band Neutrophil", fa: "نوتروفیل باند", imm: false },
  { id: "lymph", code: "LYM", en: "Lymphocyte", fa: "لنفوسیت", imm: false },
  { id: "mono", code: "MON", en: "Monocyte", fa: "منوسیت", imm: false },
  { id: "eos", code: "EOS", en: "Eosinophil", fa: "ائوزینوفیل", imm: false },
  { id: "baso", code: "BAS", en: "Basophil", fa: "بازوفیل", imm: false },
  { id: "blast", code: "BLT", en: "Blast", fa: "بلاست", imm: true },
  { id: "promyelo", code: "PRO", en: "Promyelocyte", fa: "پرومیلوسیت", imm: true },
  { id: "myelo", code: "MYE", en: "Myelocyte", fa: "میلوسیت", imm: true },
  { id: "metamyelo", code: "MET", en: "Metamyelocyte", fa: "متامیلوسیت", imm: true },
  { id: "atyp_lym", code: "ALY", en: "Reactive / Atypical Lymph", fa: "لنفوسیت آتیپیک", imm: false },
  { id: "abn_lym", code: "ABL", en: "Abnormal Lymphocyte", fa: "لنفوسیت غیرطبیعی", imm: true },
  { id: "plasma", code: "PLS", en: "Plasma Cell", fa: "پلاسما سل", imm: false },
  { id: "smudge", code: "SMG", en: "Smudge / Basket Cell", fa: "اسمادج سل", imm: false },
  { id: "nrbc", code: "NRBC", en: "Nucleated RBC (/100 WBC)", fa: "RBC هسته‌دار", imm: true, nrbc: true }
];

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
  lang: "both",
  syncUrl: "",
  syncToken: "",
  profiles: [defaultProfile()]
}, JSON.parse(localStorage.getItem(DB_KEY) || "{}"));

function activeProfile() {
  return db.profiles.find(p => p.id === db.activeProfileId) || db.profiles[0];
}

const session = {
  target: 100,
  counts: {},
  history: [],
  grades: {},
  plt: "Adequate",
  lastId: null,
  header: { sampleId: "", patientName: "", rawWbc: "" }
};

function saveDb() { localStorage.setItem(DB_KEY, JSON.stringify(db)); }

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

function totalWbc() {
  return WBC.filter(c => !c.nrbc).reduce((s, c) => s + (session.counts[c.id] || 0), 0);
}

function renderNetStatus() {
  const online = navigator.onLine;
  const dot = document.getElementById("netDot");
  dot.classList.toggle("offline", !online);
  dot.title = online ? "Online" : "Offline";
}

function renderCounter() {
  const tot = totalWbc();
  const nrbc = session.counts.nrbc || 0;
  document.getElementById("totalLabel").textContent = `${tot} / ${session.target}`;
  document.getElementById("nrbcLabel").textContent = `NRBC: ${nrbc} / ${tot || session.target} WBC`;
  document.getElementById("progressBar").style.width = `${Math.min(100, (tot / session.target) * 100)}%`;

  document.querySelectorAll(".target-btn").forEach(b => {
    b.classList.toggle("active", Number(b.dataset.target) === session.target);
  });

  const lastCell = WBC.find(c => c.id === session.lastId);
  document.getElementById("lastHitLabel").textContent = lastCell
    ? `Last: ${lastCell.code} (${session.counts[lastCell.id] || 0}) — ${lastCell.en}`
    : "Last: —";

  const alerts = [];
  const blastPct = tot > 0 ? ((session.counts.blast || 0) * 100) / tot : 0;
  if (blastPct >= 20) alerts.push(`Blast ${blastPct.toFixed(1)}% (Review)`);
  if (nrbc >= 10) alerts.push(`NRBC ${nrbc} (Verify Corrected WBC)`);
  if (session.grades.schisto) alerts.push(`Schistocyte ${session.grades.schisto}`);
  document.getElementById("clsiAlerts").innerHTML = alerts.map(a => `<span class="alert-chip">${a}</span>`).join("");

  const grid = document.getElementById("cellGrid");
  grid.innerHTML = "";
  WBC.forEach((c, idx) => {
    const cnt = session.counts[c.id] || 0;
    const pct = !c.nrbc && tot > 0 ? `${((cnt * 100) / tot).toFixed(1)}%` : "";
    const btn = document.createElement("button");
    btn.className = `cell-btn ${session.lastId === c.id ? "last-hit" : ""}`;
    btn.innerHTML = `
      <div class="cell-top">
        <span class="code ${c.imm ? "imm" : ""}">${c.code}${idx < 9 ? ` [${idx + 1}]` : ""}</span>
        <span class="cnt num">${cnt}</span>
      </div>
      <div>
        <div style="font-size:12px;font-weight:600">${c.en}</div>
        <div class="sub">${db.lang === "en" ? pct : `<span class="rtl">${c.fa}</span>${pct ? ` • <span class="num">${pct}</span>` : ""}`}</div>
      </div>`;
    btn.onclick = () => {
      if (navigator.vibrate) navigator.vibrate(14);
      session.counts[c.id] = cnt + 1;
      session.history.push(c.id);
      session.lastId = c.id;
      const newTot = totalWbc();
      if (!c.nrbc && newTot === session.target) playClick("done");
      else playClick(c.imm ? "imm" : "normal");
      renderAll();
    };
    grid.appendChild(btn);
  });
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
  lines.push("", "Generated by HemoCount v2.0 • Oligosoft");
  return lines.join("\n");
}

function renderReport() {
  document.getElementById("reportOut").textContent = buildReportText(session);
}

function renderProfileAndHistory() {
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
  list.innerHTML = p.records.length ? "" : `<div class="sub">No saved reports yet.</div>`;
  p.records.forEach(r => {
    const div = document.createElement("div");
    div.className = "hist-item";
    div.innerHTML = `
      <div>
        <div style="font-weight:600">${r.header.sampleId || "Untitled"} ${r.dirty ? "• [Unsynced]" : "• [Synced]"}</div>
        <div class="sub num">${new Date(r.updatedAt).toLocaleString()}</div>
      </div>
      <div class="controls">
        <button data-act="load">Load</button>
        <button data-act="del">Delete</button>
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
    const res = await fetch(db.syncUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(db.syncToken ? { Authorization: `Bearer ${db.syncToken}` } : {})
      },
      body: JSON.stringify({ profileId: p.id, records: dirty })
    });
    if (res.ok) {
      dirty.forEach(r => { r.dirty = false; });
      saveDb();
    }
  } catch {}
  renderProfileAndHistory();
}

function renderAll() {
  document.getElementById("btnSound").textContent = `Sound: ${db.sound ? "ON" : "OFF"}`;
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
document.getElementById("btnSound").onclick = () => { db.sound = !db.sound; saveDb(); renderAll(); };
document.getElementById("btnLang").onclick = () => { db.lang = db.lang === "both" ? "en" : "both"; saveDb(); renderAll(); };
document.getElementById("btnTheme").onclick = () => {
  const h = document.documentElement;
  h.dataset.theme = h.dataset.theme === "dark" ? "light" : "dark";
};
document.querySelectorAll(".target-btn").forEach(b => b.onclick = () => { session.target = Number(b.dataset.target); renderCounter(); });
document.querySelectorAll(".plt-btn").forEach(b => b.onclick = () => { session.plt = b.dataset.plt; renderMorph(); renderReport(); });

function decId(id) {
  if (!id || !session.counts[id]) return;
  const cur = session.counts[id] - 1;
  if (cur <= 0) delete session.counts[id]; else session.counts[id] = cur;
}
document.getElementById("btnDecLast").onclick = () => { decId(session.lastId); renderAll(); };
document.getElementById("btnUndo").onclick = () => { const last = session.history.pop(); decId(last); renderAll(); };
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
    id,
    updatedAt: Date.now(),
    dirty: true,
    target: session.target,
    counts: { ...session.counts },
    grades: { ...session.grades },
    plt: session.plt,
    header: { ...session.header }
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
  const name = prompt("Profile name / نام پروفایل:");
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
    if (cell) {
      session.counts[cell.id] = (session.counts[cell.id] || 0) + 1;
      session.history.push(cell.id);
      session.lastId = cell.id;
      playClick(cell.imm ? "imm" : "normal");
      renderAll();
    }
  } else if (e.key === "Backspace") {
    const last = session.history.pop();
    decId(last);
    renderAll();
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
