/* Oligosoft Morphology Atlas: external, attributed reference directory.
   Images are not copied, hosted or cached until redistribution rights are verified. */
(()=>{
const rows=[
["Neutrophil & lymphocytes","نوتروفیل و لنفوسیت","WBC","Anirudh Raghuvir; Girish Venkataraman","https://imagebank.hematology.org/image/63363/neutrophil-and-lymphocytes?type=atlas"],
["Toxic neutrophil","نوتروفیل با تغییرات توکسیک","WBC","Girish Venkataraman","https://imagebank.hematology.org/image/61935/neutrophiltoxic?type=atlas"],
["Schistocyte","شیستوسیت","RBC","Teresa Scordino","https://imagebank.hematology.org/image/60306/schistocytes?type=upload"],
["Giant platelet","پلاکت غول‌آسا","PLT","Girish Venkataraman","https://imagebank.hematology.org/image/61858/bloodgiant-platelet"],
["Teardrop cells","سلول‌های اشکی","RBC","Girish Venkataraman","https://imagebank.hematology.org/image/61857/bloodtear-drop-cells?type=atlas"],
["Supravital stain: reticulocytosis & Heinz bodies","رنگ حیاتی: رتیکولوسیتوز و اجسام هاینز","RBC / Retic","Rory Bennett; Merit Hanna; Rajeev Rajagopal","https://imagebank.hematology.org/image/62326/supravital-stain-heinz-bodies-reticulocytosis"],
["ASH Image Bank — full atlas","اطلس کامل بانک تصاویر ASH","Blood / Marrow","American Society of Hematology","https://imagebank.hematology.org/atlas-images/"]
];
const dialog=document.createElement("dialog");dialog.style.cssText="width:min(500px,94vw);max-height:82dvh;overflow:auto;background:var(--surface);color:var(--text);border:1px solid var(--border);border-radius:14px";
dialog.innerHTML='<button type="button" id="atlasClose" style="float:right" aria-label="Close">×</button><strong>Oligosoft Morphology Atlas</strong><p class="manual-note" id="atlasInfo"></p><input id="atlasQuery" placeholder="Search / جستجو"><div class="atlas-links" id="atlasResults" style="margin-top:10px"></div>';document.body.append(dialog);
const $=id=>document.getElementById(id);
function render(){const fa=db.lang!=="en",q=$("atlasQuery").value.toLowerCase().trim();$("atlasInfo").textContent=fa?"منابع تصویری آموزشی با ذکر مؤلف؛ باز کردن پیوند نیازمند اینترنت است.":"Educational image references with attribution; opening links requires internet.";const out=$("atlasResults");out.replaceChildren();for(const r of rows.filter(r=>r.join(" ").toLowerCase().includes(q))){const a=document.createElement("a");a.href=r[4];a.target="_blank";a.rel="noopener noreferrer";a.textContent=(fa?r[1]:r[0])+" · "+r[2];const info=document.createElement("small");info.style.display="block";info.style.color="var(--muted)";info.textContent=r[3]+" · ASH Image Bank";a.append(info);out.append(a);}if(!out.children.length){out.textContent=fa?"موردی یافت نشد":"No matching reference";}}
$("atlasQuery").oninput=render;$("atlasClose").onclick=()=>dialog.close();function openAtlas(){$("atlasQuery").value="";render();if(!dialog.open)dialog.showModal();}window.HemoMorphologyAtlas=Object.freeze({open:openAtlas,close:()=>dialog.close()});for(const id of ["atlasCounter","atlasMorph"]){const el=$(id);el.onclick=openAtlas;}
document.addEventListener("hemo-language",()=>{const title=db.lang==="en"?"Morphology atlas":"اطلس مورفولوژی";for(const id of ["atlasMorph","atlasCounter"]){const el=$(id);el.title=title;el.setAttribute("aria-label",title);}if(dialog.open)render();});
})();
