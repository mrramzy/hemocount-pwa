/* Counter workspace: scoped to the current local draft. */
(()=>{
const C=CounterCore,$=id=>document.getElementById(id),host=$("counterManual"),diff=$("counterDifferential"),mode=$("counterMode");
if(!host||!mode)return;
const fa=()=>db.lang!=="en", tr=(en,ir)=>fa()?ir:en;
const titles={diff:["WBC differential","افتراق WBC"],plt:["Platelet smear","پلاکت اسمیر"],neub:["Neubauer chamber","لام نئوبار"],retic:["Reticulocytes","رتیکولوسیت"],marrow:["Bone marrow differential","افتراق مغز استخوان"],fluid:["Body fluid differential","افتراق مایعات بدن"],custom:["Custom tally","شمارنده سفارشی"]};
const card=document.createElement("div");card.className="card";host.append(card);
const advanced=document.createElement("details");advanced.className="card manual-settings";advanced.innerHTML='<summary>Other platelet calculations</summary>';host.append(advanced);
document.querySelectorAll('#calculatorList [data-counter-mode="plt"]').forEach(el=>advanced.append(el));
// The old one-number chamber calculator stays in Calculators for quick cross-checks.
const btn=(id,fn)=>$(id).onclick=fn;
const on=(id,fn)=>$(id).onchange=fn;
const num=(id,min,max,fn)=>on(id,()=>{const el=$(id),n=el.value===""?NaN:Number(el.value);if(Number.isFinite(n)&&n>=min&&n<=max&&el.checkValidity()){fn(n);changed();}else{render();}});
const field=(id,label,value,min,max,step="any")=>'<label>'+label+'<input id="'+id+'" type="number" min="'+min+'" max="'+max+'" step="'+step+'" value="'+(value??"")+'"></label>';
const action=(id,label,cls="")=>'<button type="button" id="'+id+'" class="'+cls+'">'+label+'</button>';
const metrics=(a)=>'<div class="manual-metrics">'+a.map(([k,v])=>'<div><small>'+k+'</small><strong>'+v+'</strong></div>').join("")+'</div>';
const title=t=>'<div class="manual-title"><span>'+t+'</span>'+action("manualReset",tr("Reset","صفر کردن"))+'</div>';
const reset=fn=>btn("manualReset",()=>{if(confirm(tr("Clear this counter only?","فقط این شمارنده پاک شود؟"))){stopCountVoice();fn();changed();}});
const progress=(n,d)=>'<progress class="manual-progress" max="'+d+'" value="'+Math.min(n,d)+'"></progress>';
const note=(x)=>'<p class="manual-note">'+x+'</p>';
const check=(id,label,value)=>'<label class="manual-check"><input type="checkbox" id="'+id+'" '+(value?'checked':'')+'> '+label+'</label>';
const openSettings=()=>card.querySelector("details.manual-settings")?.open;
let lastMode="",lastManual=null,lastLang="",side=0,square=0,selecting=false;
function changed(){persistDraft();renderReport();render();}
function sound(n,goal,scope=session.manual.mode){playClick(n===goal?"done":"normal");triggerVibrate(n===goal?[40,40,80]:18);announceCount(n,goal,scope);}
function renderPlate(){
 const p=session.manual.plt,a=C.plate(p),open=openSettings();
 card.innerHTML=title(tr("Platelet estimate · oil immersion","برآورد پلاکت · عدسی روغنی"))+
 metrics([[tr("Fields","میدان ثبت‌شده"),p.fields.length+" / "+p.goal],[tr("Total platelets","پلاکت ثبت‌شده"),a.total],[tr("Mean / field","میانگین میدان"),C.fmt(a.avg)]])+progress(p.fields.length,p.goal)+
 '<p class="manual-note">'+tr("Field","میدان")+' '+(p.fields.length+1)+' · '+tr("Tap + for each platelet","برای هر پلاکت + بزنید")+'</p><div class="manual-count-entry">'+action("pltMinus","−")+'<input id="pltCurrent" type="number" min="0" max="99999" step="1" aria-label="'+tr("Current field platelets","پلاکت‌های میدان جاری")+'" value="'+p.current+'">'+action("pltPlus","+","primary")+'</div>'+
 action("pltNext",tr("Record field & next","ثبت میدان و میدان بعد"),"primary manual-next")+
 '<div class="counter-actions" style="margin-top:6px">'+action("pltUndo",tr("Undo last field","بازگشت آخرین میدان"))+'</div>'+
 (p.fields.length?'<div class="manual-strip" aria-label="Recorded fields">'+p.fields.map((n,i)=>'<span>F'+(i+1)+': <b>'+n+'</b></span>').join("")+'</div>':'')+
 check("pltClumps",tr("Platelet clumps present (withhold estimate)","تجمع پلاکتی وجود دارد (عدم ارائه برآورد)"),p.clumps)+
 '<div class="manual-result"><small>'+tr("Estimated platelet count","برآورد تعداد پلاکت")+'</small><strong>'+ (a.estimate===null?"—":C.fmt(a.estimate/1000)+' ×10⁹/L')+'</strong><div class="manual-note">'+(p.clumps?tr("Clumps: review sample/SOP before reporting.","تجمع: نمونه و SOP بررسی شود."):p.fields.length<p.goal?tr("Complete the selected field target.","تعداد میدان تعیین‌شده را کامل کنید."):tr("Mean per field × ","میانگین میدان × ")+C.fmt(p.factor))+'</div>'+(!p.validated?'<div class="manual-warning">'+tr("Preset factor — local validation required.","ضریب پیشنهادی؛ نیازمند اعتبارسنجی محلی.")+'</div>':'')+'</div>'+
 '<details class="manual-settings" '+(open?'open':'')+'><summary>'+tr("Method settings & calibration","تنظیم روش و کالیبراسیون")+'</summary><div>'+
 field("pltGoal",tr("Target fields","تعداد میدان"),p.goal,1,200,1)+field("pltFactor",tr("Factor (/µL)","ضریب (/µL)"),p.factor,1,1000000)+field("pltFN",tr("Eyepiece FN (mm)","شماره میدان چشمی (mm)"),p.fn,1,40)+field("pltObj",tr("Objective ×","بزرگنمایی شیئی ×"),p.objective,1,200)+check("pltValid",tr("Factor validated by local laboratory","ضریب توسط آزمایشگاه اعتبارسنجی شده است"),p.validated)+'</div>'+
 note(tr("Use consecutive representative monolayer fields, 100× oil, and check feather edge for clumps. Nominal diameter: ","میدان‌های متوالی ناحیه مناسب اسمیر با عدسی روغنی ۱۰۰×؛ تجمع در لبه اسمیر بررسی شود. قطر اسمی: ")+(p.fn/p.objective).toFixed(3)+" mm. "+tr("FN does not determine calibration; changing optics requires revalidation.","شماره میدان به‌تنهایی ضریب را تعیین نمی‌کند؛ تغییر اپتیک نیازمند اعتبارسنجی مجدد است."))+
 '<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9506600/" target="_blank" rel="noopener">Platelet estimation study</a> · <a href="https://pubmed.ncbi.nlm.nih.gov/11246942/" target="_blank" rel="noopener">ICSH/ISLH reference method (flow cytometry)</a></details>';
 const readCurrent=()=>{const v=Number($("pltCurrent").value);return $("pltCurrent").value!==""&&C.integer(v)?v:null;};
 $("pltCurrent").oninput=()=>{const n=readCurrent();if(n!==null){stopCountVoice();p.current=n;persistDraft();renderReport();$("pltUndo").disabled=!p.fields.length||p.current!==0;}};
 btn("pltPlus",()=>{const n=readCurrent();if(n!==null&&n<99999){p.current=n+1;sound(p.current,0);changed();}});
 btn("pltMinus",()=>{const n=readCurrent();if(n!==null&&n>0){stopCountVoice();p.current=n-1;changed();}});
 btn("pltNext",()=>{const n=readCurrent();if(n===null||p.fields.length>=200)return;stopCountVoice();p.fields.push(n);p.current=0;playClick(p.fields.length===p.goal?"done":"normal");triggerVibrate([25,30,35]);changed();});
 $("pltUndo").disabled=!p.fields.length||p.current!==0;
 btn("pltUndo",()=>{if(!p.current&&p.fields.length){stopCountVoice();p.current=p.fields.pop();changed();}});
 on("pltClumps",()=>{p.clumps=$("pltClumps").checked;changed();});on("pltValid",()=>{p.validated=$("pltValid").checked;changed();});
 num("pltGoal",1,200,n=>p.goal=n);for(const [id,k,min,max] of [["pltFactor","factor",1,1000000],["pltFN","fn",1,40],["pltObj","objective",1,200]])num(id,min,max,n=>{if(p[k]!==n)p.validated=false;p[k]=n;});
 reset(()=>{p.fields=[];p.current=0;p.clumps=false;});
}
const ntypes={w:"WBC",r:"RBC",p:"PLT",c:"CSF WBC",cr:"CSF RBC"};
function renderNeub(){
 const m=session.manual.neub,k=m.type,n=m[k],z=C.neub(k,n),open=openSettings();if(side>=n.sides)side=0;const ids=n.selected[side];if(square>=n.data[side].length)square=0;
 const v=n.data[side][square];
 card.innerHTML=title(tr("Improved Neubauer","نئوبار بهبودیافته"))+
 '<label class="manual-note">'+tr("Cell type","نوع سلول")+'<select id="neubType">'+Object.keys(ntypes).map(x=>'<option value="'+x+'" '+(x===k?'selected':'')+'>'+ntypes[x]+'</option>').join("")+'</select></label>'+
 '<div class="neub-head"><div class="counter-actions">'+action("neubA",tr("Chamber A","محفظه A"),side===0?"primary":"")+(n.sides===2?action("neubB",tr("Chamber B","محفظه B"),side===1?"primary":""):"")+'</div>'+action("neubSelect",selecting?tr("Done selecting","پایان انتخاب"):tr("Select squares","انتخاب مربع‌ها"))+'</div>'+
 note(selecting?tr("Tap squares to include or exclude their area.","برای تعیین مساحت شمارش مربع‌ها را انتخاب کنید."):tr("Tap a square to enter its count. Highlighted squares are included.","مربع را لمس کنید و تعداد را ثبت کنید. مربع‌های رنگی جزو شمارش هستند."))+
 '<div class="neub-grid '+(k==='r'?'five':'')+'">'+n.data[side].map((x,i)=>'<button type="button" data-square="'+i+'" class="'+(ids.includes(i)?"selected ":"")+(square===i?"current":"")+'"><small>'+(i+1)+'</small><strong>'+(x===null?"—":x)+'</strong></button>').join("")+'</div>'+
 '<div class="manual-note">'+tr("Square","مربع")+' '+(square+1)+(ids.includes(square)?"":tr(" · excluded"," · خارج از شمارش"))+'</div>'+
 '<div class="manual-count-entry">'+action("neubMinus","−")+'<input id="neubCount" type="number" min="0" max="99999" step="1" placeholder="—" aria-label="Square cell count" value="'+(v??"")+'" '+(!ids.includes(square)?"disabled":"")+'>'+action("neubPlus","+","primary")+'</div>'+action("neubNext",tr("Record square & next","ثبت مربع و بعدی"),"primary manual-next")+
 metrics([[tr("Counted","تعداد"),z.cells],[tr("Area mm²","مساحت mm²"),C.fmt(z.area)],[tr("Difference %","اختلاف %"),C.fmt(z.disagreement)]])+
 '<div class="manual-result"><small>'+tr("Concentration","غلظت")+'</small><strong>'+(z.estimate===null||z.review?"—":C.fmt(z.estimate)+" /µL")+'</strong><div class="manual-note">'+(z.review?tr("Chamber difference above local limit — result withheld.","اختلاف محفظه بیش از حد محلی؛ نتیجه ارائه نمی‌شود."):z.estimate===null?tr("Record every selected square (including zeros).","همه مربع‌های انتخاب‌شده را ثبت کنید، حتی صفر."):tr("Count × dilution ÷ volume","تعداد × رقت ÷ حجم"))+'</div>'+ (n.sides===2&&n.limit===null?'<div class="manual-warning">'+tr("Configure permitted chamber difference from local SOP.","حد مجاز اختلاف را طبق SOP تعیین کنید.")+'</div>':'')+'</div>'+
 '<details class="manual-settings" '+(open?"open":"")+'><summary>'+tr("Chamber parameters","پارامترهای محفظه")+'</summary><div>'+
 field("neubDil",tr("Dilution factor","ضریب رقت"),n.dilution,1,100000)+field("neubDepth",tr("Depth (mm)","عمق (mm)"),n.depth,.001,1)+
 '<label>'+tr("Chambers","محفظه‌ها")+'<select id="neubSides"><option value="1" '+(n.sides===1?"selected":"")+'>1</option><option value="2" '+(n.sides===2?"selected":"")+'>2</option></select></label>'+field("neubLimit",tr("Max difference % (SOP)","حد اختلاف % (SOP)"),n.limit,0,100)+'</div>'+
 note(tr("Presets are examples, not universal SOP values. Area per square: ","پیش‌فرض‌ها نمونه روش هستند، نه SOP جهانی. مساحت هر مربع: ")+(k==='r'?"0.04":"1")+" mm². "+tr("Count top/left boundaries, exclude bottom/right (or consistently use local SOP).","مرز بالا/چپ را بشمارید و پایین/راست را حذف کنید؛ مطابق SOP ثابت عمل کنید."))+'</details>';
 on("neubType",()=>{stopCountVoice();m.type=$("neubType").value;side=0;square=m[m.type].selected[0][0]??0;selecting=false;changed();});
 btn("neubA",()=>{stopCountVoice();side=0;square=n.selected[0][0]??0;render();});if($("neubB"))btn("neubB",()=>{stopCountVoice();side=1;square=n.selected[1][0]??0;render();});
 btn("neubSelect",()=>{selecting=!selecting;render();});
 card.querySelectorAll("[data-square]").forEach(b=>b.onclick=()=>{const i=Number(b.dataset.square);stopCountVoice();if(selecting){const j=ids.indexOf(i);if(j>=0)ids.splice(j,1);else ids.push(i);ids.sort((a,b)=>a-b);changed();}else{square=i;render();}});
 const read=()=>{const el=$("neubCount"),x=el.value===""?null:Number(el.value);return x===null||C.integer(x)?x:undefined;};
 const set=v=>{if(!ids.includes(square)||!C.integer(v))return;n.data[side][square]=v;changed();};
 btn("neubPlus",()=>{const v=read();if(v!==undefined&&(v??0)<99999&&ids.includes(square)){set((v??0)+1);sound((v??0)+1,0);}});
 btn("neubMinus",()=>{const v=read();if(v>0){stopCountVoice();set(v-1);}});
 $("neubCount").oninput=()=>{const x=read();if(ids.includes(square)&&x!==undefined){stopCountVoice();n.data[side][square]=x;persistDraft();renderReport();}};
 btn("neubNext",()=>{if(!ids.includes(square))return;const v=read();if(v===undefined)return;stopCountVoice();n.data[side][square]=v??0;const next=ids.find(i=>i>square&&n.data[side][i]===null)??ids.find(i=>n.data[side][i]===null);if(next!==undefined)square=next;else if(side===0&&n.sides===2&&n.selected[1].some(i=>n.data[1][i]===null)){side=1;square=n.selected[1].find(i=>n.data[1][i]===null);}changed();});
 $("neubPlus").disabled=$("neubMinus").disabled=$("neubNext").disabled=!ids.includes(square);
 num("neubDil",1,100000,x=>n.dilution=x);num("neubDepth",.001,1,x=>n.depth=x);on("neubSides",()=>{n.sides=Number($("neubSides").value);side=0;changed();});
 on("neubLimit",()=>{const el=$("neubLimit");if(el.value==="")n.limit=null;else if(el.checkValidity())n.limit=Number(el.value);changed();});
 reset(()=>{n.data=n.data.map(s=>s.map(()=>null));side=0;square=n.selected[0][0]??0;});
}
function reticMethod(t){
 return '<div class="retic-method"><label>'+tr("Counting method","روش شمارش")+'<select id="reticMethod" '+(C.reticHasData(t)?"disabled":"")+'><option value="field" '+(t.method==="field"?"selected":"")+'>'+tr("Field by field","میدان به میدان")+'</option><option value="direct" '+(t.method==="direct"?"selected":"")+'>'+tr("Cell by cell","سلول به سلول")+'</option></select></label></div>';
}
function bindReticMethod(t){on("reticMethod",()=>{if(!C.reticHasData(t)){stopCountVoice();t.method=$("reticMethod").value;changed();}});}
function reticSettings(t,open){
 return '<details class="manual-settings" '+(open?"open":"")+'><summary>'+tr("Reticulocyte settings","تنظیم رتیکولوسیت")+'</summary><div>'+field("reticGoal",tr("RBC target (incl. retics)","هدف کل RBC شامل رتیک"),t.goal,1,99999,1)+field("reticCBC","CBC RBC (×10⁶/µL)",t.rbc,0,30)+'</div>'+note(tr("Use validated supravital staining and representative fields. Target is editable per local SOP. Reticulocytes are included in the total RBC denominator.","رنگ‌آمیزی حیاتی معتبر و میدان‌های مناسب استفاده شود. هدف مطابق SOP محلی قابل تغییر است. رتیک‌ها جزئی از مخرج کل RBC هستند."))+'<a href="https://www.sysmex.es/fileadmin/media/f100/Academy/Documents/SEED/Sysmex_SEED_The_importance_of_reticulocyte_detection.pdf" target="_blank" rel="noopener">'+tr("Manual reticulocyte method — reference","مرجع روش دستی رتیک")+'</a></details>';
}
function bindReticSettings(t){num("reticGoal",1,99999,v=>t.goal=v);on("reticCBC",()=>{const el=$("reticCBC");if(el.value==="")t.rbc=null;else if(el.checkValidity())t.rbc=Number(el.value);changed();});}
function resetRetic(t){t.counts=[0,0];t.hits=[];t.redo=[];t.fields=[];t.fieldTotal=null;t.current=0;}
function renderReticField(){
 const t=session.manual.retic,z=C.retic(t),open=openSettings();
 card.innerHTML=title(tr("Reticulocytes · field count","رتیکولوسیت · شمارش میدانی"))+reticMethod(t)+
 metrics([[tr("Fields recorded","میدان ثبت‌شده"),t.fields.length],[tr("RBC / target","کل RBC / هدف"),z.total+" / "+t.goal],[tr("Reticulocytes","رتیک ثبت‌شده"),z.count]])+progress(z.total,t.goal)+
 '<div class="retic-field-head"><strong>'+tr("Field","میدان")+' '+(t.fields.length+1)+'</strong><label class="retic-estimated"><input id="reticEstimated" type="checkbox" '+(t.estimated?"checked":"")+'>'+tr("Estimate RBC density","تخمین تعداد RBC")+'</label></div>'+
 '<div class="retic-denominator">'+field("reticFieldTotal",t.estimated?tr("Estimated RBC / field","تعداد تخمینی RBC در میدان"):tr("Total RBC in current field (incl. retics)","کل RBC میدان جاری (شامل رتیک)"),t.estimated?t.typical:t.fieldTotal,1,99999,1)+'</div>'+
 (t.estimated?note(tr("Approximate denominator; use your validated local SOP. 200 is an illustrative starting value.","مخرج تخمینی؛ مطابق SOP معتبر محلی. عدد ۲۰۰ فقط مقدار پیشنهادی اولیه است.")):"")+
 '<label class="retic-cell-label" for="reticCurrent">'+tr("Reticulocytes in current field","رتیکولوسیت میدان جاری")+'</label><div class="manual-count-entry">'+action("reticMinus","−")+'<input id="reticCurrent" type="number" min="0" max="99999" step="1" value="'+t.current+'" aria-label="'+tr("Reticulocytes in current field","رتیکولوسیت میدان جاری")+'">'+action("reticPlus","+","primary")+'</div>'+
 action("reticNext",tr("Record field & next","ثبت میدان و میدان بعد"),"primary manual-next")+
 '<div class="counter-actions" style="margin-top:6px">'+action("reticUndoField",tr("Undo last field","بازگشت آخرین میدان"))+'</div>'+
 (t.fields.length?'<div class="manual-strip" aria-label="'+tr("Reticulocytes / total RBC per field","رتیک / کل RBC هر میدان")+'">'+t.fields.map((f,i)=>'<span>F'+(i+1)+': <b>'+f.retics+'/'+f.total+(f.estimated?' ≈':'')+'</b></span>').join("")+'</div>':"")+
 '<div class="manual-result"><small>'+tr("Reticulocytes · recorded fields","رتیکولوسیت · میدان‌های ثبت‌شده")+'</small><strong>'+C.fmt(z.pct)+(z.pct===null?"":"%")+'</strong>'+note(tr("Absolute","مطلق")+": "+C.fmt(z.absolute)+" ×10³/µL")+
 (z.estimated?'<div class="manual-warning">'+tr("Approximate result — estimated denominator used.","نتیجه تقریبی؛ مخرج تخمینی استفاده شده است.")+'</div>':"")+
 (z.total<t.goal?note(tr("Count target not yet reached.","هدف شمارش هنوز کامل نشده است.")):"")+ '</div>'+reticSettings(t,open);
 bindReticMethod(t);bindReticSettings(t);
 const read=(id,min)=>{const e=$(id),n=Number(e.value);return e.value!==""&&C.integer(n)&&n>=min?n:null;};
 function valid(){const total=read("reticFieldTotal",1),n=read("reticCurrent",0);$("reticNext").disabled=total===null||n===null||n>total||t.fields.length>=500;$("reticUndoField").disabled=!t.fields.length||t.current!==0||t.fieldTotal!==null;$("reticMethod").disabled=C.reticHasData(t);}
 function capture(){const total=read("reticFieldTotal",1),n=read("reticCurrent",0);if(t.estimated){if(total!==null)t.typical=total;}else t.fieldTotal=total;if(n!==null)t.current=n;persistDraft();renderReport();valid();}
 $("reticFieldTotal").oninput=$("reticCurrent").oninput=()=>{stopCountVoice();capture();};
 on("reticEstimated",()=>{t.estimated=$("reticEstimated").checked;t.fieldTotal=null;changed();});
 btn("reticPlus",()=>{const n=read("reticCurrent",0);if(n===null||n>=99999)return;const total=read("reticFieldTotal",1);if(total!==null&&n>=total)return;t.current=n+1;sound(t.current,0,"retic-field");changed();});
 btn("reticMinus",()=>{const n=read("reticCurrent",0);if(n>0){stopCountVoice();t.current=n-1;changed();}});
 btn("reticNext",()=>{capture();if(!$("reticNext").disabled&&C.recordReticField(t)){stopCountVoice();sound(C.retic(t).total,t.goal,"retic-total");changed();}});
 btn("reticUndoField",()=>{if(C.undoReticField(t)){stopCountVoice();changed();}});
 valid();reset(()=>resetRetic(t));
}
function renderTally(key){
 const m=session.manual,t=m[key],r=key==="retic",labels=r?[tr("Mature RBC","RBC بالغ"),tr("Reticulocyte","رتیکولوسیت")]:key==="marrow"?C.marrow:key==="fluid"?C.fluid:t.labels;
 const total=C.sum(t.counts),z=r?C.retic(t):null,open=openSettings();
 const translatedMarrow=["بلاست نامشخص","پرومیلوسیت","میلوسیت","متامیلوسیت","باند","نوتروفیل سگمانته","رده ائوزینوفیل","رده بازوفیل","اریتروبلاست (همه مراحل)","لنفوسیت","مونوسیت","پلاسماسل","سایر سلول‌های خون‌ساز","میلوبلاست","پرومونوسیت","ماست‌سل","لنفوبلاست"];const translatedFluid=["نوتروفیل","لنفوسیت","مونوسیت / ماکروفاژ","ائوزینوفیل","مزوتلیال","سایر / آتیپیک"];const displayLabels=fa()&&key==="marrow"?translatedMarrow:fa()&&key==="fluid"?translatedFluid:labels;
 card.innerHTML=title(tr(...titles[key]))+(r?reticMethod(t):"")+
 metrics([[tr("Total / target","کل / هدف"),total+" / "+t.goal],[r?tr("Retic %","رتیک %"):tr("Categories","گروه‌ها"),r?C.fmt(z.pct):labels.length],[r?tr("Absolute ×10³/µL","مطلق ×10³/µL"):tr("Last category","آخرین گروه"),r?C.fmt(z.absolute):(t.hits.length?t.hits.at(-1)+1:"—")]])+
 progress(total,t.goal)+'<div class="manual-tally-grid">'+displayLabels.map((x,i)=>'<button type="button" data-tally="'+i+'"><span>'+escapeHtml(x)+'</span><span><strong>'+t.counts[i]+'</strong>'+(!r?'<small>'+ (total?(100*t.counts[i]/total).toFixed(1):'0.0')+'%</small>':'')+'</span></button>').join("")+'</div>'+
 '<div class="counter-actions">'+action("tallyUndo",tr("Undo","بازگشت"))+action("tallyRedo",tr("Redo","تکرار"))+'</div>'+
 (r?reticSettings(t,open):
 key==="marrow"?'<div class="manual-result"><small>'+tr("M:E ratio","نسبت میلوئید به اریتروئید")+'</small><strong>'+C.fmt(C.marrowRatio(t))+'</strong>'+note(C.marrowRatio(t)===null?tr("Requires classified lineage and erythroblasts; unclassified cells prevent calculation.","نیازمند تعیین رده و وجود اریتروبلاست؛ سلول نامشخص مانع محاسبه است."):tr("Includes granulocytes, monocytes and their precursors; review lineage and SOP.","شامل گرانولوسیت‌ها، مونوسیت‌ها و پیش‌سازهایشان؛ رده و SOP بررسی شود."))+'</div><details class="manual-settings" '+(open?"open":"")+'><summary>'+tr("Counting target & method","هدف شمارش و روش")+'</summary><div>'+field("tallyGoal",tr("Cell target","هدف سلول"),t.goal,1,99999,1)+'</div>'+note(tr("ICSH recommends at least 500 cells across at least two smears when precise abnormal cell quantitation is required; adjust per SOP. Exclude non-hematopoietic cells and megakaryocytes from NDC.","ICSH برای تعیین دقیق درصد سلول غیرطبیعی حداقل ۵۰۰ سلول در حداقل دو اسمیر را توصیه می‌کند؛ طبق SOP تنظیم کنید. سلول غیرخون‌ساز و مگاکاریوسیت در NDC وارد نشوند."))+'<a href="https://doi.org/10.1111/j.1751-553X.2008.01100.x" target="_blank" rel="noopener">ICSH bone marrow guideline</a></details>':
 key==="fluid"?'<details class="manual-settings" '+(open?"open":"")+'><summary>'+tr("Specimen & count target","نوع نمونه و هدف شمارش")+'</summary><div><label>'+tr("Specimen","نوع نمونه")+'<select id="fluidSpecimen">'+C.specimens.map(x=>'<option '+(x===t.specimen?"selected":"")+'>'+x+'</option>').join("")+'</select></label>'+field("tallyGoal",tr("Cell target (local SOP)","هدف سلولی (SOP)"),t.goal,1,99999,1)+'</div>'+note(tr("Differential only. Total concentration is counted separately with the validated method.","فقط افتراق سلولی؛ غلظت کل جداگانه با روش معتبر تعیین می‌شود."))+'</details>':
 '<details class="manual-settings" '+(open?"open":"")+'><summary>'+tr("Edit cell labels","ویرایش نام گروه‌ها")+'</summary><label>'+tr("One label per line (max 24) · clears tally when changed","هر سطر یک گروه، حداکثر ۲۴؛ تغییر نام‌ها شمارش را پاک می‌کند.")+'<textarea id="customLabels" rows="4" style="width:100%">'+escapeHtml(t.labels.join("\n"))+'</textarea></label><div>'+field("tallyGoal",tr("Count target","هدف شمارش"),t.goal,1,99999,1)+'</div>'+action("customApply",tr("Apply labels","اعمال نام‌ها"))+'</details>');
 card.querySelectorAll("[data-tally]").forEach(b=>b.onclick=()=>{const i=Number(b.dataset.tally),before=t.counts[i];C.hit(t,i);if(t.counts[i]!==before){sound(C.sum(t.counts),t.goal,r?"retic-direct":key);changed();}});
 $("tallyUndo").disabled=!t.hits.length;$("tallyRedo").disabled=!t.redo.length;
 btn("tallyUndo",()=>{stopCountVoice();C.undo(t);changed();});btn("tallyRedo",()=>{stopCountVoice();C.redo(t);changed();});
 if(r){bindReticMethod(t);bindReticSettings(t);}
 if(!r&&$("tallyGoal"))num("tallyGoal",1,99999,v=>t.goal=v);
 if(key==="fluid")on("fluidSpecimen",()=>{t.specimen=$("fluidSpecimen").value;changed();});
 if(key==="custom")btn("customApply",()=>{const l=$("customLabels").value.split("\n").map(x=>x.trim().slice(0,48)).filter(Boolean).slice(0,24);if(!l.length)return;if(total&&!confirm(tr("Clear current tally and change labels?","شمارش پاک و نام‌ها تغییر کنند؟")))return;stopCountVoice();m.custom={labels:l,counts:l.map(()=>0),hits:[],redo:[],goal:t.goal};activeProfile().counterPrefs.customLabels=l.slice();changed();});
 reset(()=>{if(r)resetRetic(t);else{t.counts=t.counts.map(()=>0);t.hits=[];t.redo=[];}});
}
function expand(panel,toggle,open){panel.classList.toggle("open",open);toggle.setAttribute("aria-expanded",String(open));panel.inert=!open;}
const menu=$("counterModeMenu"),toggle=$("counterModeToggle"),prefs=$("counterPrefs"),prefBtn=$("counterPrefsToggle");
function render(){const k=session.manual.mode;mode.value=k;diff.hidden=k!=="diff";host.hidden=k==="diff";advanced.hidden=k!=="plt";$("counterModeLabel").textContent=tr(...titles[k]);$("counterModeOptions").innerHTML=Object.entries(titles).map(([v,l])=>'<button type="button" role="option" aria-selected="'+(v===k)+'" data-mode="'+v+'">'+tr(...l)+'<span>'+(v===k?"✓":"")+'</span></button>').join("");$("counterModeOptions").querySelectorAll("button").forEach(b=>b.onclick=()=>{stopCountVoice();session.manual.mode=b.dataset.mode;arrangingCells=false;$("counterLayoutEdit").hidden=true;expand(menu,toggle,false);selecting=false;side=0;square=session.manual.neub[session.manual.neub.type].selected[0][0]??0;changed();renderCounter();});
 const p=activeProfile().counterPrefs;$("countDensity").value=String(validDensity(p.density));$("densityValue").textContent=validDensity(p.density)+"%";$("densitySetting").hidden=k!=="diff";$("columnsSetting").hidden=k!=="diff";$("counterFocusToggle").hidden=k!=="diff";if(k!=="diff")setCounterFocus(false);else updateFocusButton();$("countTarget").value=session.target;$("countVoice").value=String(p.voice);$("countVibration").value=p.vibration;$("countColumns").value=p.columns;$("targetSetting").hidden=k!=="diff";$("btnLayout").hidden=k!=="diff";$("countLayoutEdit").hidden=k!=="diff";$("countLayoutReset").hidden=k!=="diff";
 for(const [id,a,b] of [["targetSettingLabel","Differential target","هدف افتراق"],["voiceSettingLabel","Spoken count","اعلام صوتی تعداد"],["vibSettingLabel","Vibration","لرزش"],["columnsSettingLabel","Cell columns","تعداد ستون"],["densitySettingLabel","Cell size","اندازه کارت"],["countLayoutEdit","Arrange cells","چیدمان سلول‌ها"],["countLayoutReset","Reset layout","چیدمان پیش‌فرض"],["layoutEditInfo","Move cells; counting is paused.","سلول‌ها را جابه‌جا کنید؛ شمارش موقتاً متوقف است."],["layoutEditDone","Done","تمام"],["newSample","New sample · clear all","نمونه جدید · پاک کردن همه"]])$(id).textContent=tr(a,b);
 const options={countVoice:[["Off","خاموش"],["Every 10","هر ۱۰"],["Every 25","هر ۲۵"],["Every 50","هر ۵۰"]],countVibration:[["Normal","عادی"],["Strong","قوی"],["Off","خاموش"]]};for(const [id,labels] of Object.entries(options))[...$(id).options].forEach((o,i)=>o.textContent=tr(...labels[i]));
 advanced.querySelector("summary").textContent=tr("Other platelet calculations","روش‌های دیگر برآورد پلاکت");if(k!==lastMode||session.manual!==lastManual){card.replaceChildren();advanced.open=false;lastMode=k;lastManual=session.manual;}
 if(k==="plt")renderPlate();else if(k==="neub")renderNeub();else if(k==="retic"&&session.manual.retic.method==="field")renderReticField();else if(k!=="diff")renderTally(k);
 lastLang=db.lang;
}
function updateFocusButton(){
 const b=$("counterFocusToggle"),on=document.body.classList.contains("counter-focus");b.setAttribute("aria-pressed",String(on));b.title=on?tr("Exit counting focus","خروج از حالت تمرکز"):tr("Counting focus","حالت تمرکز شمارش");b.setAttribute("aria-label",b.title);
 b.querySelector("path").setAttribute("d",on?"M17 3l-6 6M11 4v5h5M3 17l6-6M4 11h5v5":"M12 3h5v5M17 3l-6 6M8 17H3v-5M3 17l6-6");
}
function setCounterFocus(on){
 document.body.classList.toggle("counter-focus",!!on);updateFocusButton();
 if(on){expand(prefs,prefBtn,false);expand(menu,toggle,false);window.scrollTo(0,0);}
}
btn("counterFocusToggle",()=>setCounterFocus(!document.body.classList.contains("counter-focus")));
$("countDensity").oninput=()=>{const n=validDensity(Number($("countDensity").value));activeProfile().counterPrefs.density=n;$("densityValue").textContent=n+"%";applyCounterDensity();};
on("countDensity",()=>{activeProfile().counterPrefs.density=validDensity(Number($("countDensity").value));saveDb();applyCounterDensity();});
btn("counterModeToggle",()=>{expand(prefs,prefBtn,false);expand(menu,toggle,!menu.classList.contains("open"));});
btn("counterPrefsToggle",()=>{expand(menu,toggle,false);expand(prefs,prefBtn,!prefs.classList.contains("open"));});
document.addEventListener("click",e=>{if(!e.target.closest(".counter-dropdown"))expand(menu,toggle,false);});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){expand(menu,toggle,false);expand(prefs,prefBtn,false);}});
on("countTarget",()=>{const el=$("countTarget"),n=Number(el.value);if(C.integer(n)&&n>0){stopCountVoice();session.target=n;persistDraft();renderCounter();renderReport();}else el.value=session.target;});
on("countVoice",()=>{stopCountVoice();activeProfile().counterPrefs.voice=Number($("countVoice").value);saveDb();});
on("countVibration",()=>{activeProfile().counterPrefs.vibration=$("countVibration").value;saveDb();triggerVibrate(25);});
on("countColumns",()=>{activeProfile().counterPrefs.columns=$("countColumns").value;saveDb();renderCounter();});
btn("countLayoutEdit",()=>{arrangingCells=true;$("counterLayoutEdit").hidden=false;expand(prefs,prefBtn,false);renderCounter();});
btn("layoutEditDone",()=>{arrangingCells=false;$("counterLayoutEdit").hidden=true;renderCounter();});
btn("newSample",()=>{if(confirm(tr("Start a new sample? All current unsaved counts, morphology and sample details will be cleared. Saved records stay intact.","نمونه جدید؟ تمام شمارش‌های ذخیره‌نشده، مورفولوژی و مشخصات نمونه پاک می‌شوند. سوابق ذخیره‌شده باقی می‌مانند."))){replaceSession(blankSession());expand(prefs,prefBtn,false);renderAll();}});
btn("countLayoutReset",()=>{activeProfile().counterPrefs.order=WBC.map(c=>c.id);activeProfile().counterPrefs.columns="auto";activeProfile().counterPrefs.density=90;activeProfile().counterPrefs.layout="grid";$("btnLayout").textContent=t().layoutGrid;saveDb();renderCounter();render();});
document.addEventListener("hemo-language",()=>{if(lastManual!==session.manual){arrangingCells=false;$("counterLayoutEdit").hidden=true;side=0;selecting=false;square=session.manual.neub[session.manual.neub.type].selected[0][0]??0;}if(lastManual!==session.manual||db.lang!==lastLang)render();});
expand(menu,toggle,false);expand(prefs,prefBtn,false);square=session.manual.neub[session.manual.neub.type].selected[0][0]??0;render();
})();
