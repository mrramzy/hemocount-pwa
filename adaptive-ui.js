/* Adaptive mobile controls, header shortcuts and persistent visual themes. */
(()=> {
 const root=document.documentElement,body=document.body,header=document.querySelector('body>header');
 const dock=document.getElementById('mobileDock'),settings=document.getElementById('settingsMenu');
 const settingsButton=document.getElementById('mobileSettings');
 if(!header||!dock||!settings||!settingsButton)return;
 const tr=(en,fa)=>document.documentElement.lang==='fa'?fa:en;
 const read=(key,fallback)=>{try{return localStorage.getItem(key)||fallback;}catch{return fallback;}};
 const write=(key,value)=>{try{localStorage.setItem(key,value);}catch{}};
 const allowedStyles=['pip','assistant','menu'],allowedBackgrounds=['clinical','bloodfilm','glass','oligosoft','plain'];
 let style=read('hemo_settings_style','pip'),background=read('hemo_background','clinical');
 if(!allowedStyles.includes(style))style='pip';
 if(!allowedBackgrounds.includes(background))background='clinical';
 let intensity=Number(read('hemo_background_intensity','34'));
 if(!Number.isFinite(intensity))intensity=34;
 intensity=Math.min(65,Math.max(0,intensity));
 const apply=()=>{
  body.dataset.settingsStyle=style;
  root.dataset.hemoBackground=background;
  root.style.setProperty('--hemo-bg-opacity',(intensity/100).toFixed(2));
  dock.dataset.style=style;
  document.dispatchEvent(new Event('hemo-settings-style'));
  settingsButton.setAttribute('aria-label',tr('Settings','تنظیمات'));
  settingsButton.title=tr('Settings','تنظیمات');
  settingsButton.dataset.controlStyle=style;
 };
 const shortcutBar=document.createElement('nav');
 shortcutBar.className='header-shortcuts';
 shortcutBar.setAttribute('aria-label','Quick settings');
 shortcutBar.innerHTML='<button type="button" data-shortcut="theme" aria-label="Toggle theme" title="Theme"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.6 8.6 0 1 0 20.2 15.4Z"/><path d="M16.5 3v4m-2-2h4"/></svg></button><button type="button" data-shortcut="language" aria-label="Switch language" title="Language"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18M5.6 6.5h12.8M5.6 17.5h12.8"/></svg></button>';
 header.insertBefore(shortcutBar,header.querySelector('.controls'));
 const pinned={theme:read('hemo_pin_theme','1')!=='0',language:read('hemo_pin_language','1')!=='0'};
 const renderPins=()=>{
  shortcutBar.querySelector('[data-shortcut="theme"]').hidden=!pinned.theme;
  shortcutBar.querySelector('[data-shortcut="language"]').hidden=!pinned.language;
  shortcutBar.hidden=!pinned.theme&&!pinned.language;
  const t=settings.querySelector('#pinTheme'),l=settings.querySelector('#pinLanguage');
  if(t)t.checked=pinned.theme;if(l)l.checked=pinned.language;
 };
 shortcutBar.addEventListener('click',e=>{
  const b=e.target.closest('[data-shortcut]');if(!b)return;
  if(b.dataset.shortcut==='theme')document.getElementById('mobileTheme')?.click();
  if(b.dataset.shortcut==='language')document.getElementById('btnLang')?.click();
 });
 const prefs=document.createElement('section');
 prefs.className='adaptive-preferences';
 prefs.innerHTML=
  '<div class="adaptive-pref-heading">'+tr('Interface preferences','شخصی‌سازی محیط')+'</div>'+
  '<label class="adaptive-pref-field"><span>'+tr('Settings control','نحوه نمایش تنظیمات')+'</span><select id="adaptiveSettingsStyle"><option value="pip">'+tr('Mini Dock · Picture-in-Picture','مینی‌داک · پنجره شناور')+'</option><option value="assistant">'+tr('Floating Assistant','دستیار شناور')+'</option><option value="menu">'+tr('Minimal hamburger','منوی همبرگری')+'</option></select></label>'+
  '<label class="adaptive-pref-field"><span>'+tr('Background theme','پس‌زمینه')+'</span><select id="adaptiveBackground"><option value="clinical">'+tr('Hematology Bokeh','بوکه هماتولوژی')+'</option><option value="bloodfilm">'+tr('Blood Film','اسمیر خون')+'</option><option value="glass">'+tr('Clinical Glass','شیشه‌ای بالینی')+'</option><option value="oligosoft">'+tr('Oligosoft Signature','امضای الیگوسافت')+'</option><option value="plain">'+tr('Plain / Performance','ساده / کم‌مصرف')+'</option></select></label>'+
  '<label class="adaptive-pref-field adaptive-intensity"><span>'+tr('Background intensity','شدت پس‌زمینه')+' <output id="adaptiveIntensityValue"></output></span><input id="adaptiveIntensity" type="range" min="0" max="65" step="5"></label>'+
  '<div class="adaptive-pin-heading">'+tr('Pin shortcuts to header','پین میانبرها در هدر')+'</div>'+
  '<label class="adaptive-pin"><input id="pinTheme" type="checkbox"><span>'+tr('Theme','تم')+'</span></label>'+
  '<label class="adaptive-pin"><input id="pinLanguage" type="checkbox"><span>'+tr('Language','زبان')+'</span></label>'+
  '<p class="adaptive-pref-note">'+tr('Your choices are saved on this device and remain available after app updates.','انتخاب‌ها روی همین دستگاه ذخیره می‌شوند و پس از به‌روزرسانی باقی می‌مانند.')+'</p>';
 settings.append(prefs);
 const styleSelect=prefs.querySelector('#adaptiveSettingsStyle'),bgSelect=prefs.querySelector('#adaptiveBackground'),slider=prefs.querySelector('#adaptiveIntensity'),value=prefs.querySelector('#adaptiveIntensityValue');
 styleSelect.value=style;bgSelect.value=background;slider.value=String(intensity);value.value=intensity+'%';
 styleSelect.addEventListener('change',()=>{style=styleSelect.value;write('hemo_settings_style',style);apply();});
 bgSelect.addEventListener('change',()=>{background=bgSelect.value;write('hemo_background',background);apply();});
 slider.addEventListener('input',()=>{intensity=Number(slider.value);value.value=intensity+'%';write('hemo_background_intensity',String(intensity));apply();});
 prefs.querySelector('#pinTheme').addEventListener('change',e=>{pinned.theme=e.target.checked;write('hemo_pin_theme',pinned.theme?'1':'0');renderPins();});
 prefs.querySelector('#pinLanguage').addEventListener('change',e=>{pinned.language=e.target.checked;write('hemo_pin_language',pinned.language?'1':'0');renderPins();});
 apply();renderPins();
 // The assistant fades only while idle; focus, hover and touch reveal it immediately.
 let fadeTimer=0;
 const scheduleFade=()=>{
  clearTimeout(fadeTimer);
  dock.classList.remove('assistant-idle');
  if(style==='assistant')fadeTimer=setTimeout(()=>{
   const hoverCapable=matchMedia('(hover:hover)').matches,active=dock.contains(document.activeElement)?document.activeElement:null,editing=!!active?.matches('input,select,textarea,[contenteditable=true]'),keyboardFocus=!!active?.matches(':focus-visible');if((!hoverCapable||(!dock.matches(':hover')&&!editing&&!keyboardFocus))&&!dock.classList.contains('open'))dock.classList.add('assistant-idle');
  },2600);
 };
 ['pointerdown','pointermove','focusin','click'].forEach(type=>dock.addEventListener(type,scheduleFade,{passive:true}));
 dock.addEventListener('focusout',()=>setTimeout(scheduleFade,100));
 dock.addEventListener('pointerenter',()=>dock.classList.remove('assistant-idle'));
 dock.addEventListener('pointerleave',scheduleFade);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)scheduleFade();});
 const languageObserver=new MutationObserver(()=>{prefs.querySelector('.adaptive-pref-heading').textContent=tr('Interface preferences','شخصی‌سازی محیط');});
 languageObserver.observe(root,{attributes:true,attributeFilter:['lang']});
 scheduleFade();
})();