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

const STORAGE_KEY = "hemocount_state_v1";
const state = Object.assign({
  target: 100,
  counts: {},
  history: [],
  grades: {},
  plt: "Adequate",
  lang: "both",
  header: { sampleId: "", patientName: "", rawWbc: "" }
}, JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"));

function save() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }

function beep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    osc.frequency.value = 880;
    osc.connect(ctx.destination);
    osc.start();
    setTimeout(() => { osc.stop(); ctx.close(); }, 180);
  } catch {}
}

function totalWbc() {
  return WBC.filter(c => !c.nrbc).reduce((s, c) => s + (state.counts[c.id] || 0), 0);
}

function renderCounter() {
  const tot = totalWbc();
  const nrbc = state.counts.nrbc || 0;
  document.getElementById("totalLabel").textContent = `${tot} / ${state.target}`;
  document.getElementById("nrbcLabel").textContent = `NRBC: ${nrbc} / ${tot || state.target} WBC`;
  document.getElementById("progressBar").style.width = `${Math.min(100, (tot / state.target) * 100)}%`;

  document.querySelectorAll(".target-btn").forEach(b => {
    b.classList.toggle("active", Number(b.dataset.target) === state.target);
  });

  const grid = document.getElementById("cellGrid");
  grid.innerHTML = "";
  WBC.forEach(c => {
    const cnt = state.counts[c.id] || 0;
    const pct = !c.nrbc && tot > 0 ? ((cnt * 100) / tot).toFixed(1) + "%" : "";
    const btn = document.createElement("button");
    btn.className = "cell-btn";
    btn.innerHTML = `
      <div class="cell-top">
        <span class="code ${c.imm ? "imm" : ""}">${c.code}</span>
        <span class="cnt num">${cnt}</span>
      </div>
      <div>
        <div style="font-size:12px;font-weight:600">${c.en}</div>
        <div class="sub">${state.lang === "en" ? pct : `${c.fa} ${pct ? "• " + pct : ""}`}</div>
      </div>`;
    btn.onclick = () => {
      if (navigator.vibrate) navigator.vibrate(15);
      state.counts[c.id] = cnt + 1;
      state.history.push(c.id);
      if (!c.nrbc && totalWbc() === state.target) beep();
      save();
      renderAll();
    };
    grid.appendChild(btn);
  });
}

function renderMorph() {
  const q = (document.getElementById("morphSearch").value || "").trim().toLowerCase();
  const wrap = document.getElementById("morphList");
  wrap.innerHTML = "";

  document.querySelectorAll(".plt-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.plt === state.plt);
  });

  MORPH.forEach(([catEn, catFa, gradeable, items]) => {
    const filtered = items.filter(([, en, fa]) => !q || en.toLowerCase().includes(q) || fa.includes(q));
    if (!filtered.length) return;
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `<div style="font-weight:700;color:var(--accent);margin-bottom:6px">${catEn} ${state.lang === "en" ? "" : "— " + catFa}</div>`;
    filtered.forEach(([id, en, fa]) => {
      const cur = state.grades[id] || "-";
      const row = document.createElement("div");
      row.className = "morph-row";
      const opts = gradeable ? ["-", "1+", "2+", "3+", "4+"] : ["-", "Present"];
      row.innerHTML = `
        <div>
          <div style="font-size:13px;font-weight:600">${en}</div>
          <div class="sub">${state.lang === "en" ? "" : fa}</div>
        </div>
        <div class="grades">${opts.map(o => `<button class="${cur === o ? "active" : ""}" data-id="${id}" data-val="${o}">${o}</button>`).join("")}</div>`;
      row.querySelectorAll("button").forEach(b => {
        b.onclick = () => {
          const val = b.dataset.val;
          if (val === "-") delete state.grades[id]; else state.grades[id] = val;
          save();
          renderMorph();
          renderReport();
        };
      });
      card.appendChild(row);
    });
    wrap.appendChild(card);
  });
}

function renderReport() {
  const tot = totalWbc();
  const nrbc = state.counts.nrbc || 0;
  const raw = parseFloat(state.header.rawWbc);
  const lines = [
    "PERIPHERAL BLOOD SMEAR REPORT (CLSI H20-A2)",
    "-----------------------------------------",
    state.header.sampleId ? `Sample ID: ${state.header.sampleId}` : null,
    state.header.patientName ? `Patient:   ${state.header.patientName}` : null,
    `Total WBC Counted: ${tot}`,
    nrbc > 0 ? `NRBC: ${nrbc} / ${tot || state.target} WBC` : null,
    (nrbc > 0 && !Number.isNaN(raw) && tot > 0)
      ? `Corrected WBC: ${((raw * tot) / (tot + nrbc)).toFixed(2)} x10³/µL`
      : null,
    "",
    "[WBC DIFFERENTIAL]",
    ...WBC.filter(c => !c.nrbc && (state.counts[c.id] || 0) > 0).map(c => {
      const cnt = state.counts[c.id];
      return `- ${c.en}: ${cnt} (${tot ? ((cnt * 100) / tot).toFixed(1) : "0.0"}%)`;
    }),
    "",
    "[PLATELET ESTIMATE]",
    `- Estimate: ${state.plt}`
  ].filter(Boolean);

  MORPH.forEach(([catEn, , , items]) => {
    const active = items.filter(([id]) => state.grades[id]);
    if (active.length) {
      lines.push("", `[${catEn.toUpperCase()}]`);
      active.forEach(([id, en]) => lines.push(`- ${en}: ${state.grades[id]}`));
    }
  });

  document.getElementById("reportOut").textContent = lines.join("\n");
}

function renderAll() {
  renderCounter();
  renderMorph();
  renderReport();
}

document.querySelectorAll(".tabs button").forEach(b => {
  b.onclick = () => {
    document.querySelectorAll(".tabs button").forEach(x => x.classList.remove("active"));
    document.querySelectorAll(".panel").forEach(p => p.classList.remove("active"));
    b.classList.add("active");
    document.getElementById(b.dataset.tab).classList.add("active");
    renderReport();
  };
});

document.querySelectorAll(".target-btn").forEach(b => {
  b.onclick = () => { state.target = Number(b.dataset.target); save(); renderCounter(); };
});
document.querySelectorAll(".plt-btn").forEach(b => {
  b.onclick = () => { state.plt = b.dataset.plt; save(); renderMorph(); renderReport(); };
});

document.getElementById("btnUndo").onclick = () => {
  const last = state.history.pop();
  if (!last) return;
  const cur = (state.counts[last] || 0) - 1;
  if (cur <= 0) delete state.counts[last]; else state.counts[last] = cur;
  save(); renderAll();
};
document.getElementById("btnReset").onclick = () => {
  state.counts = {}; state.history = []; save(); renderAll();
};
document.getElementById("btnLang").onclick = () => {
  state.lang = state.lang === "both" ? "en" : "both"; save(); renderAll();
};
document.getElementById("btnTheme").onclick = () => {
  const html = document.documentElement;
  html.dataset.theme = html.dataset.theme === "dark" ? "light" : "dark";
};
document.getElementById("morphSearch").oninput = renderMorph;

["sampleId", "patientName", "rawWbc"].forEach(id => {
  const el = document.getElementById(id);
  el.value = state.header[id] || "";
  el.oninput = () => { state.header[id] = el.value; save(); renderReport(); };
});

document.getElementById("btnCopy").onclick = () => navigator.clipboard?.writeText(document.getElementById("reportOut").textContent);
document.getElementById("btnPrint").onclick = () => window.print();
document.getElementById("btnJson").onclick = () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `${state.header.sampleId || "hemocount"}.json`;
  a.click();
};

let deferredPrompt;
window.addEventListener("beforeinstallprompt", e => {
  e.preventDefault();
  deferredPrompt = e;
  const btn = document.getElementById("btnInstall");
  btn.style.display = "inline-block";
  btn.onclick = async () => { deferredPrompt.prompt(); deferredPrompt = null; btn.style.display = "none"; };
});

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js");
}

renderAll();
