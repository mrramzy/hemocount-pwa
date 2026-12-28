/* Beta 5 mobile UX: fixed navigation, clinical action affordances and user-controlled zoom lock. */
(()=>{
 const root=document.documentElement,body=document.body,small=matchMedia('(max-width:760px)');
 const tabs=[...document.querySelectorAll('.tabs button[data-tab]')];
 const labelsFa={counter:'شمارش',morphology:'مورفولوژی',calculators:'محاسبات',smartReview:'بازبینی هوشمند',report:'گزارش',history:'سوابق'};
 const labelsEn={counter:'Counter',morphology:'Morphology',calculators:'Calculators',smartReview:'Smart Review',report:'Report',history:'History'};
 const syncTabLanguage=()=>{
  const labels=root.lang==='fa'?labelsFa:labelsEn;
  for(const b of tabs){
   const key=b.dataset.tab;let label=b.querySelector('.tab-label');
   if(!label){const original=b.textContent.trim();b.textContent='';label=document.createElement('span');label.className='tab-label';b.append(label);if(!labels[key])label.textContent=original;}
   if(labels[key])label.textContent=labels[key];
   b.setAttribute('aria-label',label.textContent);b.setAttribute('aria-pressed',String(b.classList.contains('active')));
  }
 };
 syncTabLanguage();document.addEventListener('hemo-language',syncTabLanguage);
 new MutationObserver(syncTabLanguage).observe(root,{attributes:true,attributeFilter:['lang']});
 // ODS elastic selection: a shared, interruptible spring, independent of tab layout.
 const tabBar=document.querySelector('.tabs');
 if(tabBar&&tabs.length){
  const indicator=document.createElement('span');indicator.className='ods-nav-selection';indicator.setAttribute('aria-hidden','true');tabBar.prepend(indicator);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let target=null,value=null,velocity={x:0,y:0,w:0,h:0},stretch=0,last=0,motion=0,measure=0;
  const keys=['x','y','w','h'];
  const draw=()=>{
   if(!value||!target)return;
   const width=Math.min(value.w*(1+stretch),target.right-target.left),left=Math.max(target.left,Math.min(target.right-width,value.x-width/2));
   indicator.style.width=width.toFixed(3)+'px';indicator.style.height=value.h.toFixed(3)+'px';
   indicator.style.transform='translate3d('+left.toFixed(3)+'px,'+(value.y-value.h/2).toFixed(3)+'px,0)';
  };
  const settle=()=>{if(motion)cancelAnimationFrame(motion);motion=0;last=0;value={...target};velocity={x:0,y:0,w:0,h:0};stretch=0;draw();};
  const frame=now=>{
   motion=0;if(!target||!value)return;if(reduced.matches){settle();return;}
   let dt=last?Math.min(0.04,Math.max(0.001,(now-last)/1000)):1/60;last=now;
   // Semi-implicit integration with bounded substeps keeps the spring stable on slow frames.
   const steps=Math.ceil(dt/0.008),h=dt/steps;
   for(let i=0;i<steps;i++)for(const k of keys){velocity[k]+=(420*(target[k]-value[k])-35*velocity[k])*h;value[k]+=velocity[k]*h;}
   const goal=Math.min(0.24,Math.abs(velocity.x)/Math.max(150,value.w*12));stretch+=(goal-stretch)*(1-Math.exp(-dt*20));
   const done=keys.every(k=>Math.abs(target[k]-value[k])<0.18&&Math.abs(velocity[k])<1.5)&&stretch<0.003;
   if(done){settle();return;}draw();motion=requestAnimationFrame(frame);
  };
  const position=()=>{
   measure=0;const active=tabBar.querySelector('button.active');if(!active)return;
   const base=tabBar.getBoundingClientRect(),r=active.getBoundingClientRect();if(!r.width||!r.height)return;
   const toLeft=b=>b.left-base.left-tabBar.clientLeft+tabBar.scrollLeft;
   const rects=tabs.map(b=>b.getBoundingClientRect()).filter(b=>b.width>0),left=Math.min(...rects.map(toLeft)),right=Math.max(...rects.map(b=>toLeft(b)+b.width));
   const next={x:toLeft(r)+r.width/2,y:r.top-base.top-tabBar.clientTop+tabBar.scrollTop+r.height/2,w:r.width,h:r.height,left,right,active};
   const layoutChanged=target&&target.active===active&&keys.some(k=>Math.abs(next[k]-target[k])>0.5);
   const changed=!target||next.active!==target.active||keys.some(k=>Math.abs(next[k]-target[k])>0.1);target=next;
   if(!value||reduced.matches||(layoutChanged&&!motion)){settle();tabBar.classList.add('ods-selection-ready');return;}
   if(changed&&!motion){last=0;motion=requestAnimationFrame(frame);}
  };
  const schedule=()=>{if(!measure)measure=requestAnimationFrame(position);};
  new MutationObserver(schedule).observe(tabBar,{subtree:true,attributes:true,attributeFilter:['class']});
  if(typeof ResizeObserver!=='undefined'){const ro=new ResizeObserver(schedule);ro.observe(tabBar);tabs.forEach(t=>ro.observe(t));}
  tabBar.addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});document.addEventListener('hemo-language',schedule);
  reduced.addEventListener?.('change',()=>{if(reduced.matches&&target)settle();schedule();});position();
 }
 const header=document.querySelector('body>header'),updateHeaderHeight=()=>{if(header)root.style.setProperty('--hemo-header-height',Math.ceil(header.getBoundingClientRect().height)+'px');};
 updateHeaderHeight();if(typeof ResizeObserver!=='undefined'&&header)new ResizeObserver(updateHeaderHeight).observe(header);addEventListener('resize',updateHeaderHeight,{passive:true});
 const counterToolbar=document.querySelector('#counter .counter-toolbar'),updateCounterToolbarHeight=()=>{if(counterToolbar)root.style.setProperty('--hemo-counter-toolbar-height',Math.ceil(counterToolbar.getBoundingClientRect().height)+'px');};
 updateCounterToolbarHeight();if(typeof ResizeObserver!=='undefined'&&counterToolbar)new ResizeObserver(updateCounterToolbarHeight).observe(counterToolbar);addEventListener('resize',updateCounterToolbarHeight,{passive:true});
 const zoomKey='hemo_zoom_lock';let zoomLocked=true;try{zoomLocked=localStorage.getItem(zoomKey)!=='0';}catch{}
 const zoomAuth=document.getElementById('authZoomToggle');
 const settings=document.getElementById('settingsMenu'),prefs=settings?.querySelector('.adaptive-preferences'),accessibilityPrefs=prefs?.querySelector('#accessibilityPrefs');
 const zoomPref=document.createElement('label');zoomPref.className='adaptive-pin beta5-zoom-pref';zoomPref.innerHTML='<input id="zoomLockPreference" type="checkbox"><span></span>';
 const zoomPrefText=zoomPref.querySelector('span');if(prefs){if(accessibilityPrefs)accessibilityPrefs.append(zoomPref);else prefs?.append(zoomPref);}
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
  session.grades={};session.morphEvidence={};session.plt='Adequate';const search=document.getElementById('morphSearch');if(search)search.value='';renderAll();
 });
 const morphStatus=document.getElementById('morphResetStatus'),morphButton=morphReset?.querySelector('span');
 const syncMorph=()=>{const fa=root.lang==='fa';if(morphStatus)morphStatus.textContent=fa?'فقط یافته‌های مورفولوژی':'Morphology findings only';if(morphButton)morphButton.textContent=fa?'پاک‌کردن مورفولوژی':'Reset morphology';if(morphReset)morphReset.setAttribute('aria-label',fa?'پاک‌کردن مورفولوژی':'Reset morphology');};
 syncMorph();document.addEventListener('hemo-language',syncMorph);
})();

  // Main workspace navigation can be docked at either edge on mobile.
(()=>{
 const root=document.documentElement,body=document.body,settings=document.getElementById('settingsMenu');
 const nav=document.querySelector('main>.tabs');
 const navPrefs=settings?.querySelector('#navPrefs');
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
  navFieldTitle.textContent=fa?'موقعیت سربرگ':'Header position';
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
 if(navPrefs)navPrefs.append(navField);
 renderNavPosition();
 document.addEventListener('hemo-language',renderNavPosition);
})();

/* ODS adaptive differential header; presentation only, no counter state mutation. */
(()=>{
 const root=document.documentElement,body=document.body,header=document.querySelector('body>header'),brand=header?.querySelector('.brand'),summary=document.querySelector('#counterDifferential .counter-summary'),total=document.getElementById('totalLabel'),bar=document.getElementById('progressBar'),counter=document.getElementById('counter'),mode=document.getElementById('counterMode');
 if(!brand||!summary||!total||!bar||!counter)return;
 const track=bar.parentElement; const mobile=matchMedia('(max-width:768px)'),key='hemo_adaptive_progress';let enabled=true;try{enabled=localStorage.getItem(key)!=='0'}catch{}
 const panel=document.createElement('div');panel.className='ods-header-progress';panel.hidden=true;panel.innerHTML='<div class="ods-progress-line"><strong></strong><span></span></div><div class="ods-progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100"><i></i></div>';brand.after(panel);
 const pref=document.createElement('label');pref.className='adaptive-pin';pref.innerHTML='<input type="checkbox" id="adaptiveProgressEnabled"><span></span>';document.getElementById('navPrefs')?.append(pref);const input=pref.querySelector('input');input.checked=enabled;
 const lang=()=>{pref.querySelector('span').textContent=root.lang==='fa'?'نمایش پیشرفت در سربرگ':'Adaptive progress header';panel.querySelector('[role=progressbar]').setAttribute('aria-label',root.lang==='fa'?'پیشرفت شمارش':'Differential progress');};
 const sync=()=>{const label=total.textContent.trim(),nums=label.match(/([0-9]+)\s*\/\s*([0-9]+)/),pct=nums&&Number(nums[2])>0?Math.round(Number(nums[1])*100/Number(nums[2])):0;panel.querySelector('strong').textContent=label;panel.querySelector('.ods-progress-line span').textContent=pct+'%';panel.querySelector('i').style.width=Math.min(100,Math.max(0,pct))+'%';panel.querySelector('[role=progressbar]').setAttribute('aria-valuenow',String(Math.min(100,Math.max(0,pct))));
 const show=enabled&&mobile.matches&&counter.classList.contains('active')&&(!mode||mode.value==='diff')&&!body.classList.contains('counter-focus')&&track.getBoundingClientRect().bottom<=header.getBoundingClientRect().bottom+(header.classList.contains('ods-progress-active')?4:0)&&track.getBoundingClientRect().height>0;
 header.classList.toggle('ods-progress-active',show);panel.hidden=!show;brand.inert=show;};
 input.addEventListener('change',()=>{enabled=input.checked;try{localStorage.setItem(key,enabled?'1':'0')}catch{}sync()});
 new MutationObserver(sync).observe(total,{childList:true,characterData:true,subtree:true});new MutationObserver(sync).observe(counter,{attributes:true,attributeFilter:['class']});new MutationObserver(sync).observe(body,{attributes:true,attributeFilter:['class']});
 if('IntersectionObserver' in window)new IntersectionObserver(sync,{threshold:[0,1]}).observe(track);
 addEventListener('scroll',sync,{passive:true});addEventListener('resize',sync,{passive:true});mode?.addEventListener('change',sync);document.addEventListener('hemo-language',()=>{lang();sync()});lang();sync();
})();