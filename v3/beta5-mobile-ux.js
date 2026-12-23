/* Beta 5 mobile UX: fixed navigation, clinical action affordances and user-controlled zoom lock. */
(()=>{
 const root=document.documentElement,body=document.body,small=matchMedia('(max-width:760px)');
 const tabs=[...document.querySelectorAll('.tabs button[data-tab]')];
 const icons={
  counter:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h2m4 0h2m-8 4h2m4 0h2"/>',
  morphology:'<path d="M12 3v18M4 7h16M6 7l-2 8h6L6 7Zm12 0-4 8h6l-2-8ZM8 21h8"/>',
  calculators:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h2m4 0h2m-8 4h2m4 0h2m-8 3h8"/>',
  smartReview:'<path d="m12 3 2.2 5.2L20 10l-5.8 1.8L12 17l-2.2-5.2L4 10l5.8-1.8L12 3Z"/><path d="m19 16 .9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9L19 16Z"/>',
  report:'<path d="M7 3h8l4 4v14H7z"/><path d="M15 3v5h4M10 12h6m-6 4h6"/>',
  history:'<path d="M4 7v5h5"/><path d="M5.5 17a8 8 0 1 0-.8-8"/> <path d="M12 7v5l3 2"/>'
 };
 const labelsFa={counter:'شمارش',morphology:'مورفولوژی',calculators:'محاسبات',smartReview:'بازبینی هوشمند',report:'گزارش',history:'سوابق'};
 const labelsEn={counter:'Counter',morphology:'Morphology',calculators:'Calculators',smartReview:'Smart Review',report:'Report',history:'History'};
 for(const b of tabs){
  const key=b.dataset.tab,svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','1.7');svg.setAttribute('stroke-linecap','round');svg.setAttribute('stroke-linejoin','round');svg.setAttribute('aria-hidden','true');svg.classList.add('tab-icon');svg.innerHTML=icons[key]||icons.report;
  const label=document.createElement('span');label.className='tab-label';label.textContent=b.textContent.trim();b.replaceChildren(svg,label);
  b.setAttribute('aria-label',label.textContent);b.setAttribute('aria-pressed',String(b.classList.contains('active')));
 }
 const syncTabLanguage=()=>{const fa=root.lang==='fa';for(const b of tabs){const key=b.dataset.tab;let svg=b.querySelector('.tab-icon');if(!svg){svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','1.7');svg.setAttribute('stroke-linecap','round');svg.setAttribute('stroke-linejoin','round');svg.setAttribute('aria-hidden','true');svg.classList.add('tab-icon');svg.innerHTML=icons[key]||icons.report;}let label=b.querySelector('.tab-label');if(!label){label=document.createElement('span');label.className='tab-label';}label.textContent=(fa?labelsFa:labelsEn)[key]||label.textContent;b.replaceChildren(svg,label);b.setAttribute('aria-label',label.textContent);}};
 document.addEventListener('hemo-language',syncTabLanguage);new MutationObserver(syncTabLanguage).observe(root,{attributes:true,attributeFilter:['lang']});syncTabLanguage();
 const header=document.querySelector('body>header'),updateHeaderHeight=()=>{if(header)root.style.setProperty('--hemo-header-height',Math.ceil(header.getBoundingClientRect().height)+'px');};
 updateHeaderHeight();if(typeof ResizeObserver!=='undefined'&&header)new ResizeObserver(updateHeaderHeight).observe(header);addEventListener('resize',updateHeaderHeight,{passive:true});
 const counterToolbar=document.querySelector('#counter .counter-toolbar'),updateCounterToolbarHeight=()=>{if(counterToolbar)root.style.setProperty('--hemo-counter-toolbar-height',Math.ceil(counterToolbar.getBoundingClientRect().height)+'px');};
 updateCounterToolbarHeight();if(typeof ResizeObserver!=='undefined'&&counterToolbar)new ResizeObserver(updateCounterToolbarHeight).observe(counterToolbar);addEventListener('resize',updateCounterToolbarHeight,{passive:true});
 const zoomKey='hemo_zoom_lock';let zoomLocked=true;try{zoomLocked=localStorage.getItem(zoomKey)!=='0';}catch{}
 const zoomAuth=document.getElementById('authZoomToggle');
 const settings=document.getElementById('settingsMenu'),prefs=settings?.querySelector('.adaptive-preferences');
 const zoomPref=document.createElement('label');zoomPref.className='adaptive-pin beta5-zoom-pref';zoomPref.innerHTML='<input id="zoomLockPreference" type="checkbox"><span></span>';
 const zoomPrefText=zoomPref.querySelector('span');if(prefs){const note=prefs.querySelector('.adaptive-pref-note');note?.before(zoomPref);}
 const zoomPrefInput=zoomPref.querySelector('input');
 function renderZoom(){root.dataset.zoomLocked=zoomLocked?'true':'false';if(zoomPrefInput)zoomPrefInput.checked=zoomLocked;if(zoomAuth){zoomAuth.setAttribute('aria-pressed',String(zoomLocked));zoomAuth.textContent=root.lang==='fa'?(zoomLocked?'قفل بزرگ‌نمایی: روشن':'قفل بزرگ‌نمایی: خاموش'):(zoomLocked?'Zoom locked':'Zoom enabled');}if(zoomPrefText)zoomPrefText.textContent=root.lang==='fa'?'جلوگیری از بزرگ‌نمایی صفحه':'Prevent page zoom';}
 function setZoom(v){zoomLocked=!!v;try{localStorage.setItem(zoomKey,zoomLocked?'1':'0');}catch{}renderZoom();}
 zoomPrefInput?.addEventListener('change',e=>setZoom(e.target.checked));zoomAuth?.addEventListener('click',()=>setZoom(!zoomLocked));renderZoom();
 document.addEventListener('hemo-language',renderZoom);
 const prevent=e=>{if(zoomLocked&&small.matches&&e.cancelable)e.preventDefault();};
 document.addEventListener('gesturestart',prevent,{passive:false,capture:true});document.addEventListener('gesturechange',prevent,{passive:false,capture:true});document.addEventListener('gestureend',prevent,{passive:false,capture:true});
 document.addEventListener('touchstart',e=>{if(zoomLocked&&small.matches&&e.touches.length>1&&e.cancelable)e.preventDefault();},{passive:false,capture:true});
 document.addEventListener('touchmove',e=>{if(zoomLocked&&small.matches&&e.touches.length>1&&e.cancelable)e.preventDefault();},{passive:false,capture:true});
 document.addEventListener('wheel',e=>{if(zoomLocked&&small.matches&&(e.ctrlKey||e.metaKey)&&e.cancelable)e.preventDefault();},{passive:false,capture:true});
 document.addEventListener('keydown',e=>{if(zoomLocked&&small.matches&&(e.ctrlKey||e.metaKey)&&['+','=','-','0'].includes(e.key)){e.preventDefault();e.stopPropagation();}},true);
 const morphReset=document.getElementById('morphReset');
 morphReset?.addEventListener('click',()=>{
  const fa=root.lang==='fa';if(!confirm(fa?'تمام یافته‌های مورفولوژی و برآورد پلاکت پاک شود؟ شمارش‌ها و گزارش‌های ذخیره‌شده تغییر نمی‌کنند.':'Clear morphology findings and platelet estimate? Counts and saved reports will remain unchanged.'))return;
  session.grades={};session.plt='Adequate';const search=document.getElementById('morphSearch');if(search)search.value='';renderAll();
 });
 const morphStatus=document.getElementById('morphResetStatus'),morphButton=morphReset?.querySelector('span');
 const syncMorph=()=>{const fa=root.lang==='fa';if(morphStatus)morphStatus.textContent=fa?'فقط یافته‌های مورفولوژی':'Morphology findings only';if(morphButton)morphButton.textContent=fa?'پاک‌کردن مورفولوژی':'Reset morphology';if(morphReset)morphReset.setAttribute('aria-label',fa?'پاک‌کردن مورفولوژی':'Reset morphology');};
 syncMorph();document.addEventListener('hemo-language',syncMorph);
})();

  // Main workspace navigation can be docked at either edge on mobile.
(()=>{
 const root=document.documentElement,body=document.body,settings=document.getElementById('settingsMenu');
 const nav=document.querySelector('main>.tabs');
 const navPrefs=settings?.querySelector('.adaptive-preferences');
 const navPositionKey='hemo_navigation_position';
 let navPosition='bottom';
 try{navPosition=localStorage.getItem(navPositionKey)||'bottom';}catch{}
 if(!['top','bottom'].includes(navPosition))navPosition='bottom';
 const navField=document.createElement('label');
 navField.className='adaptive-pref-field beta6-nav-position';
 navField.innerHTML='<span></span><select id="adaptiveNavPosition"><option value="top"></option><option value="bottom"></option></select>';
 const navFieldTitle=navField.querySelector('span'),navSelect=navField.querySelector('select');
 const renderNavPosition=()=>{
  const fa=root.lang==='fa';
  navFieldTitle.textContent=fa?'جایگاه منوی اصلی':'Main navigation position';
  navSelect.options[0].textContent=fa?'بالای صفحه':'Top of workspace';
  navSelect.options[1].textContent=fa?'پایین صفحه':'Bottom of workspace';
  navSelect.value=navPosition;
  body.dataset.navPosition=navPosition;
  if(nav)nav.setAttribute('aria-label',fa?'منوی اصلی برنامه':'Main navigation');
 };
 const setNavPosition=value=>{
  if(!['top','bottom'].includes(value))return;
  navPosition=value;
  try{localStorage.setItem(navPositionKey,value);}catch{}
  renderNavPosition();
 };
 navSelect.addEventListener('change',()=>setNavPosition(navSelect.value));
 if(navPrefs){const note=navPrefs.querySelector('.adaptive-pref-note');if(note)note.before(navField);else navPrefs.append(navField);}
 renderNavPosition();
 document.addEventListener('hemo-language',renderNavPosition);
})();
