(function(){
const valid=(...a)=>a.every(x=>Number.isFinite(x)&&x>=0);
const ratio=(n,d,k)=>valid(n,d,k)&&d>0?n/d*k:NaN;
const chamber=(n,d,a,h)=>valid(n,d,a,h)&&d>=1&&a>0&&h>0?n*d/(a*h):NaN;
const methods=[
["Platelets — oil immersion","Total platelets,Fields counted,Validated factor (/µL)",a=>ratio(...a),"Count representative monolayer fields at 100× oil; inspect feather edge for clumps. Use a locally validated factor; field number alone cannot establish it."],
["Platelets — Fonio ratio","Platelets counted,RBC counted,RBC count (10⁶/µL)",a=>ratio(a[0],a[1],a[2]*1e6),"Count platelets and RBC in the same representative areas. Requires reliable RBC count."],
["Platelets — Hb estimate","Platelets counted,Fields counted,Hb (g/dL)",a=>ratio(a[0],a[1],a[2]*1000),"Published alternative estimate; not a reference method. Validate locally."],
["Neubauer — RBC / WBC / PLT","Cells counted,Dilution factor,Total counted area (mm²),Chamber depth (mm)",a=>chamber(...a),"Improved Neubauer nominal depth 0.1 mm. Example areas: RBC five central groups = 0.2 mm²; WBC four corner squares = 4 mm²; PLT central square = 1 mm². Sum area for all counted chambers. Use SOP-specific dilution, preparation and boundary rule."],
["Microscope field diameter","Eyepiece field number (mm),Objective magnification,Intermediate magnification",a=>ratio(a[0],a[1]*a[2],1),"Diameter in mm; assumes stated optical factors. Not a platelet calibration factor."]
];
if(typeof module!=="undefined")module.exports={ratio,chamber,methods};
if(typeof document==="undefined")return;
const host=document.getElementById("calculatorList");
methods.forEach((s,i)=>{const d=document.createElement("details");d.className="card";d.innerHTML='<summary>'+s[0]+'</summary><p class="sub">'+s[3]+'</p><div class="row-inputs">'+s[1].split(",").map(x=>'<label>'+x+'<input type="number" min="0" step="any"></label>').join("")+'</div><output aria-live="polite">—</output>';d.oninput=()=>{const a=[...d.querySelectorAll("input")].map(x=>x.value===""?NaN:Number(x.value));const r=s[2](a);d.querySelector("output").textContent=Number.isFinite(r)?r.toLocaleString("en-US",{maximumFractionDigits:3})+(i===4?" mm":" /µL"):"—";};host.append(d);});
const refs=document.createElement("p");refs.className="sub";refs.innerHTML='Reading: <a href="https://eclinpath.com/hematology/tests/platelet-count/" target="_blank" rel="noopener">eClinpath</a> · <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9506600/" target="_blank" rel="noopener">Platelet estimation study</a> · <a href="https://clsjournal.ascls.org/content/20/3/154" target="_blank" rel="noopener">Hb-based method</a>. Clinical source review pending.';host.append(refs);
})();