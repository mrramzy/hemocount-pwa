/* Adaptive controls, compact settings and persistent visual preferences. */
(()=> {
 const root=document.documentElement,body=document.body,header=document.querySelector('body>header');
 const dock=document.getElementById('mobileDock'),settings=document.getElementById('settingsMenu'),settingsButton=document.getElementById('mobileSettings');
 if(!header||!dock||!settings||!settingsButton)return;
 const tr=(en,fa)=>root.lang==='fa'?fa:en;
 const read=(key,fallback)=>{try{return localStorage.getItem(key)??fallback;}catch{return fallback;}};
 const write=(key,value)=>{try{localStorage.setItem(key,value);}catch{}};
 const allowedStyles=['pip','assistant','menu'],allowedBackgrounds=['clinical','bloodfilm','glass','oligosoft','plain'];
 let style=read('hemo_settings_style',matchMedia('(max-width:768px)').matches?'menu':'pip'),background=read('hemo_background','clinical');
 if(!allowedStyles.includes(style))style='pip';
 if(!allowedBackgrounds.includes(background))background='clinical';
 let intensity=Number(read('hemo_background_intensity','34'));
 if(!Number.isFinite(intensity))intensity=34;
 intensity=Math.min(65,Math.max(0,intensity));
 let labelsVisible=read('hemo_nav_labels','1')!=='0',compactOnScroll=read('hemo_nav_compact','1')!=='0';
 const tabs=document.querySelector('.tabs');
 const applyNavPrefs=()=>{
  if(tabs)tabs.classList.toggle('labels-hidden',!labelsVisible);
  body.dataset.navLabels=labelsVisible?'visible':'hidden';
  body.dataset.navCompact=compactOnScroll?'1':'0';
  updateCompact();
 };
 const updateCompact=()=>{
  if(!tabs)return;
  tabs.classList.toggle('is-compact',(matchMedia("(max-width:768px)").matches&&document.body.dataset.navPosition!=="top")||(compactOnScroll&&window.scrollY>18));
 };
 const apply=()=>{
  body.dataset.settingsStyle=style;
  root.dataset.hemoBackground=background;
  root.style.setProperty('--hemo-bg-opacity',(intensity/100).toFixed(2));
  dock.dataset.style=style;
  if(shortcutBar)shortcutBar.hidden=matchMedia('(max-width:768px)').matches&&!pinned.theme&&!pinned.language&&!pinned.profile&&style!=='menu';
  applyNavPrefs();
  document.dispatchEvent(new Event('hemo-settings-style'));
  settingsButton.setAttribute('aria-label',tr('Settings','تنظیمات'));
  settingsButton.title=tr('Settings','تنظیمات');
  settingsButton.dataset.controlStyle=style;
 };
 const shortcutBar=document.createElement('nav');
 shortcutBar.className='header-shortcuts';
 shortcutBar.setAttribute('aria-label',tr('Quick settings','تنظیمات سریع'));
 shortcutBar.innerHTML='<button type="button" data-shortcut="theme" aria-label="Toggle theme" title="Theme"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.6 8.6 0 1 0 20.2 15.4Z"/><path d="M16.5 3v4m-2-2h4"/></svg></button><button type="button" data-shortcut="language" aria-label="Switch language" title="Language"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18M5.6 6.5h12.8M5.6 17.5h12.8"/></svg></button>';
 header.insertBefore(shortcutBar,header.querySelector('.controls'));
 const pinned={theme:read('hemo_pin_theme','1')!=='0',language:read('hemo_pin_language','1')!=='0',profile:read('hemo_pin_profile','0')==='1'};
 const profileShortcut=document.createElement('button');profileShortcut.type='button';profileShortcut.dataset.shortcut='profile';profileShortcut.setAttribute('aria-label',tr('Profile','پروفایل'));profileShortcut.title=tr('Profile','پروفایل');profileShortcut.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="8" r="3"/><path d="M5 20v-2a7 7 0 0 1 14 0v2"/></svg>';shortcutBar.append(profileShortcut);
 const renderPins=()=>{
  profileShortcut.hidden=!pinned.profile;
  const p=settings.querySelector('#pinProfile');if(p)p.checked=pinned.profile;
  shortcutBar.querySelector('[data-shortcut="theme"]').hidden=!pinned.theme;
  shortcutBar.querySelector('[data-shortcut="language"]').hidden=!pinned.language;
  shortcutBar.hidden=matchMedia('(max-width:768px)').matches&&!pinned.theme&&!pinned.language&&!pinned.profile&&style!=='menu';
  const t=settings.querySelector('#pinTheme'),l=settings.querySelector('#pinLanguage');
  if(t)t.checked=pinned.theme;if(l)l.checked=pinned.language;
 };
 shortcutBar.addEventListener('click',e=>{
  const b=e.target.closest('[data-shortcut]');if(!b)return;
  if(b.dataset.shortcut==='profile')document.getElementById('accountButton')?.click();
  if(b.dataset.shortcut==='theme')document.getElementById('mobileTheme')?.click();
  if(b.dataset.shortcut==='language')document.getElementById('btnLang')?.click();
 });
 const original={
  name:settings.querySelector('.name-edit'),
  profile:settings.querySelector('#profileSelect'),
  sound:settings.querySelector('#btnSound'),
  language:settings.querySelector('#btnLang'),
  install:settings.querySelector('#btnInstall'),
  update:settings.querySelector('#btnCheckUpdate'),
  logout:settings.querySelector('#logoutQuick'),
  status:settings.querySelector('#pwaStatus'),
  account:document.getElementById('accountButton'),
  theme:document.getElementById('mobileTheme'),
  desktopTheme:document.getElementById('btnTheme')
 };
 const layout=document.createElement('div');layout.className='settings-layout';
 const makeSection=(name,en,fa,cls='')=>{
  const section=document.createElement('section');section.className='settings-section '+cls;
  const heading=document.createElement('div');heading.className='settings-section-title';heading.dataset.en=en;heading.dataset.fa=fa;heading.textContent=tr(en,fa);
  section.append(heading);return {section,heading};
 };
 const profile=makeSection('','Account & profile','حساب کاربری و پروفایل','settings-profile');
 const profileRow=document.createElement('div');profileRow.className='settings-profile-row';
 if(original.name)profileRow.append(original.name);
 if(original.account){const accountWrap=document.createElement('div');accountWrap.className='settings-account-action';original.account.setAttribute('aria-label',tr('Account','حساب کاربری'));original.account.title=tr('Account','حساب کاربری');accountWrap.append(original.account);const accountLabel=document.createElement('small');accountLabel.textContent=tr('Account','حساب کاربری');accountLabel.dataset.en='Account';accountLabel.dataset.fa='حساب کاربری';accountWrap.append(accountLabel);profileRow.append(accountWrap);}
 profile.section.append(profileRow);
 if(original.profile)profile.section.append(original.profile);
 const quick=makeSection('','Quick controls','دسترسی سریع','settings-quick');
 const quickGrid=document.createElement('div');quickGrid.className='settings-quick-grid';
 const action=(el,en,fa,glyph)=>{
  if(!el)return;
  const wrap=document.createElement('div');wrap.className='settings-action';
  el.classList.add('settings-action-button');el.dataset.glyph=glyph;el.type='button';
  el.setAttribute('aria-label',tr(en,fa));el.title=tr(en,fa);
  const label=document.createElement('span');label.className='settings-action-label';label.dataset.en=en;label.dataset.fa=fa;label.textContent=tr(en,fa);
  wrap.append(el,label);quickGrid.append(wrap);
 };
 action(original.theme,'Theme','تم','theme');
 action(original.language,'Language','زبان','language');
 action(original.sound,'Sound','صدا','sound');
 action(original.update,'Check updates','بررسی به‌روزرسانی','update');
 quick.section.append(quickGrid);
 const secondary=document.createElement('div');secondary.className='settings-secondary-actions';
 if(original.install)secondary.append(original.install);
 if(original.logout)secondary.append(original.logout);
 if(original.status)secondary.append(original.status);
 quick.section.append(secondary);
 const prefs=document.createElement('section');prefs.className='adaptive-preferences settings-preferences';
 prefs.innerHTML=
  '<div class="adaptive-pref-heading" data-en="Personalize your workspace" data-fa="شخصی‌سازی محیط">'+tr('Personalize your workspace','شخصی‌سازی محیط')+'</div>'+
  '<div class="adaptive-pref-section" id="appearancePrefs"><div class="adaptive-pref-subtitle" data-en="Appearance" data-fa="ظاهر و پس‌زمینه">'+tr('Appearance','ظاهر و پس‌زمینه')+'</div>'+
  '<label class="adaptive-pref-field"><span data-en="Background theme" data-fa="پس‌زمینه">'+tr('Background theme','پس‌زمینه')+'</span><select id="adaptiveBackground"><option value="clinical">'+tr('Hematology Bokeh','بوکه هماتولوژی')+'</option><option value="bloodfilm">'+tr('Blood Film','اسمیر خون')+'</option><option value="glass">'+tr('Clinical Glass','شیشه‌ای بالینی')+'</option><option value="oligosoft">'+tr('Oligosoft Signature','امضای الیگوسافت')+'</option><option value="plain">'+tr('Plain / Performance','ساده / کم‌مصرف')+'</option></select></label>'+
  '<label class="adaptive-pref-field adaptive-intensity"><span><span data-en="Background intensity" data-fa="شدت پس‌زمینه">'+tr('Background intensity','شدت پس‌زمینه')+'</span> <output id="adaptiveIntensityValue"></output></span><input id="adaptiveIntensity" type="range" min="0" max="65" step="5"></label></div>'+
  '<div class="adaptive-pref-section" id="navPrefs"><div class="adaptive-pref-subtitle" data-en="Header & main menu" data-fa="سربرگ و منوی اصلی">'+tr('Header & main menu','سربرگ و منوی اصلی')+'</div>'+
  '<label class="adaptive-pref-field"><span data-en="Settings control" data-fa="نحوه نمایش تنظیمات">'+tr('Settings control','نحوه نمایش تنظیمات')+'</span><select id="adaptiveSettingsStyle"><option value="pip">'+tr('Mini Dock · Picture-in-Picture','مینی‌داک · پنجره شناور')+'</option><option value="assistant">'+tr('Floating Assistant','دستیار شناور')+'</option><option value="menu">'+tr('Minimal hamburger','منوی همبرگری')+'</option></select></label>'+
  '<label class="adaptive-pin"><input id="navLabelsVisible" type="checkbox"><span data-en="Show menu labels" data-fa="نمایش نام بخش‌های سربرگ">'+tr('Show menu labels','نمایش نام بخش‌های سربرگ')+'</span></label>'+
  '<label class="adaptive-pin"><input id="navCompactEnabled" type="checkbox"><span data-en="Compact header on scroll" data-fa="فشرده‌شدن سربرگ هنگام اسکرول">'+tr('Compact header on scroll','فشرده‌شدن سربرگ هنگام اسکرول')+'</span></label>'+
  '<div class="adaptive-pin-heading" data-en="Header shortcuts" data-fa="میانبرهای سربرگ">'+tr('Header shortcuts','میانبرهای سربرگ')+'</div>'+
  '<label class="adaptive-pin"><input id="pinTheme" type="checkbox"><span data-en="Theme" data-fa="تم">Theme</span></label>'+
  '<label class="adaptive-pin"><input id="pinLanguage" type="checkbox"><span data-en="Language" data-fa="زبان">Language</span></label>'+
  '<p class="adaptive-pref-note" data-en="Your choices are saved on this device and remain available after app updates." data-fa="انتخاب‌ها روی همین دستگاه ذخیره می‌شوند و پس از به‌روزرسانی باقی می‌مانند.">'+tr('Your choices are saved on this device and remain available after app updates.','انتخاب‌ها روی همین دستگاه ذخیره می‌شوند و پس از به‌روزرسانی باقی می‌مانند.')+'</p></div>'+
  '<div class="adaptive-pref-section" id="accessibilityPrefs"><div class="adaptive-pref-subtitle" data-en="Accessibility" data-fa="دسترس‌پذیری">'+tr('Accessibility','دسترس‌پذیری')+'</div></div>';
 for(const section of prefs.querySelectorAll('.adaptive-pref-section')){
  const heading=section.querySelector('.adaptive-pref-subtitle');if(!heading)continue;
  const disclosure=document.createElement('details');disclosure.className='adaptive-pref-section ods-settings-disclosure';disclosure.id=section.id;
  const summary=document.createElement('summary');summary.className=heading.className;
  summary.dataset.en=heading.dataset.en;summary.dataset.fa=heading.dataset.fa;summary.textContent=heading.textContent;
  heading.remove();disclosure.append(summary,...section.childNodes);section.replaceWith(disclosure);
 }
 const sources=document.createElement('details');sources.className='settings-section settings-disclosure';sources.id='settingsResources';
 const sourcesSummary=document.createElement('summary');sourcesSummary.className='settings-section-title';sourcesSummary.dataset.en='Resources & references';sourcesSummary.dataset.fa='منابع و مراجع';sourcesSummary.textContent=tr('Resources & references','منابع و مراجع');
 const sourceContent=document.createElement('div');sourceContent.className='settings-resource-content';
 const atlasAction=document.createElement('button');atlasAction.id='settingsOpenAtlas';atlasAction.type='button';atlasAction.className='settings-atlas-open';atlasAction.innerHTML='<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5.5C9 3.5 6 3.5 3 5v14c3-1.5 6-1.5 9 .5 3-2 6-2 9-.5V5c-3-1.5-6-2-9 .5Zm0 0v14"/></svg><span data-en="Open morphology atlas" data-fa="بازکردن اطلس مورفولوژی">'+tr('Open morphology atlas','بازکردن اطلس مورفولوژی')+'</span>';
 atlasAction.addEventListener('click',()=>{if(header.classList.contains('settings-open')||dock.classList.contains('open'))settingsButton.click();window.HemoMorphologyAtlas?.open();});
 sourceContent.append(atlasAction);
 const calculatorRefs=document.getElementById('calculatorReferences');
 if(calculatorRefs){calculatorRefs.classList.add('settings-reference-block');sourceContent.append(calculatorRefs);}
 const methodNote=document.createElement('p');methodNote.className='settings-resource-note';methodNote.dataset.en='Method-specific citations remain available beside the relevant clinical method.';methodNote.dataset.fa='ارجاعات اختصاصی هر روش نیز کنار همان روش بالینی حفظ می‌شوند.';methodNote.textContent=tr(methodNote.dataset.en,methodNote.dataset.fa);sourceContent.append(methodNote);
 sources.append(sourcesSummary,sourceContent);
 const support=makeSection('','Support & about','پشتیبانی و درباره','settings-support');
 const footerLinks=settings.querySelector('#appLinks')||document.querySelector('footer .footer-links');
 const supportList=document.createElement('div');supportList.className='settings-support-links';
 if(footerLinks){
  for(const id of ['linkSupport','linkFeedback','linkTelegram']){
   const a=footerLinks.querySelector('#'+id);if(a){a.classList.add('settings-support-link');supportList.append(a);}
  }
  const github=footerLinks.querySelector('a[href*="github.com/mrramzy/hemocount-pwa"]');if(github){github.classList.add('settings-support-link');supportList.append(github);}
 }
 support.section.append(supportList);
 const native=document.createElement('div');native.className='settings-native-controls';if(original.desktopTheme)native.append(original.desktopTheme);
 settings.replaceChildren(layout);
 layout.append(profile.section,quick.section,prefs,sources,support.section,native);
 const pageHead=document.createElement('div');pageHead.className='ods-settings-head';
 const pageTitle=document.createElement('strong');pageTitle.dataset.en='Settings';pageTitle.dataset.fa='تنظیمات';pageTitle.textContent=tr('Settings','تنظیمات');
 const close=document.createElement('button');close.type='button';close.className='ods-settings-close';close.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>';close.setAttribute('aria-label',tr('Close settings','بستن تنظیمات'));close.onclick=()=>settingsButton.click();
 pageHead.append(pageTitle,close);layout.prepend(pageHead);
 const group=(id,en,fa,nodes)=>{
  const d=document.createElement('details');d.id=id;d.className='settings-section ods-settings-disclosure';
  const h=document.createElement('summary');h.className='settings-section-title';h.dataset.en=en;h.dataset.fa=fa;h.textContent=tr(en,fa);d.append(h,...nodes);return d;
 };
 const counting=group('odsCounting','Counting & laboratory','شمارش و آزمایشگاه',[]);
 const counterLink=document.createElement('button');counterLink.type='button';counterLink.dataset.en='Open counter preferences';counterLink.dataset.fa='تنظیمات اختصاصی شمارنده';counterLink.textContent=tr(counterLink.dataset.en,counterLink.dataset.fa);
 counterLink.onclick=()=>{settingsButton.click();document.getElementById('tabCounter')?.click();const b=document.getElementById('counterPrefsToggle');if(b?.getAttribute('aria-expanded')!=='true')b?.click();};counting.append(counterLink);
 const language=group('odsLanguage','Language','زبان',[]);
 const languageAction=original.language?.closest('.settings-action');
 // Preserve the original language toggle for header shortcuts; present an explicit choice in settings.
 if(languageAction){languageAction.hidden=true;language.append(languageAction);}
 const languageChoice=document.createElement('select');languageChoice.id='odsLanguageChoice';languageChoice.className='ods-language-choice';languageChoice.innerHTML='<option value="fa" lang="fa" dir="rtl">فارسی</option><option value="en" lang="en" dir="ltr">English</option>';language.append(languageChoice);
 languageChoice.addEventListener('change',()=>{if(languageChoice.value!==root.lang)original.language?.click();});
 const updates=group('odsUpdates','App & updates','برنامه و به‌روزرسانی',[]);
 const updateAction=original.update?.closest('.settings-action');
 const releaseCard=document.createElement('div');releaseCard.className='ods-release-card';releaseCard.innerHTML='<div class="ods-release-copy"><span data-en="Installed version" data-fa="نسخه نصب‌شده"></span><strong id="odsInstalledVersion" dir="ltr"></strong><code id="odsInstalledBuild" dir="ltr"></code><span data-en="Latest published version" data-fa="آخرین نسخه منتشرشده"></span><strong id="odsLatestVersion" dir="auto"></strong><code id="odsLatestBuild" dir="ltr"></code></div>';
 if(original.update){original.update.classList.add('ods-refresh-button');original.update.classList.remove('settings-action-button');releaseCard.append(original.update);updateAction?.remove();}
 updates.append(releaseCard);
 if(original.install)updates.append(original.install);if(original.status)updates.append(original.status);
 if(original.logout)profile.section.append(original.logout);
 // The settings-control style is about access to settings, not main-menu navigation.
 const settingsAccess=group('odsSettingsAccess','Settings access','دسترسی به تنظیمات',[prefs.querySelector('#adaptiveSettingsStyle').closest('label')]);prefs.insertBefore(settingsAccess,prefs.querySelector('#navPrefs'));
 layout.insertBefore(counting,sources);layout.insertBefore(language,sources);layout.insertBefore(updates,support.section);
 // One settings workspace, with a single expanded category and preserved controls.
 layout.classList.add('ods-settings-workspace');
 const sections=[...layout.querySelectorAll('details.ods-settings-disclosure'),sources].filter(x=>x instanceof HTMLDetailsElement);
 for(const section of sections){
  section.addEventListener('toggle',()=>{if(section.open)for(const other of sections)if(other!==section&&!other.contains(section)&&!section.contains(other))other.open=false;});
 }
 const search=document.createElement('input');search.type='search';search.className='ods-settings-search';
 search.placeholder=tr('Find a setting…','جستجوی تنظیمات…');search.setAttribute('aria-label',search.placeholder);
 const searchBox=document.createElement('div');searchBox.className='ods-settings-searchbox';searchBox.append(search);pageHead.after(searchBox);
 const noResults=document.createElement('p');noResults.className='ods-settings-empty';noResults.dataset.en='No matching settings';noResults.dataset.fa='تنظیماتی یافت نشد';noResults.textContent=tr(noResults.dataset.en,noResults.dataset.fa);noResults.hidden=true;searchBox.after(noResults);
 const searchGroups=[profile.section,quick.section,...sections,support.section];
 const filterSettings=()=>{const q=search.value.trim().toLocaleLowerCase();let matches=0;for(const section of searchGroups){const terms=[section.textContent,...[...section.querySelectorAll('[data-en],[data-fa]')].flatMap(el=>[el.dataset.en||'',el.dataset.fa||''])].join(' ').toLocaleLowerCase();section.hidden=!!q&&!terms.includes(q);if(!section.hidden)matches++;}prefs.hidden=sections.filter(s=>prefs.contains(s)).every(s=>s.hidden);noResults.hidden=matches!==0;};
 search.addEventListener('input',filterSettings);
 new MutationObserver(()=>{search.placeholder=tr('Find a setting…','جستجوی تنظیمات…');search.setAttribute('aria-label',search.placeholder);}).observe(root,{attributes:true,attributeFilter:['lang']});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&(dock.classList.contains('open')||header.classList.contains('settings-open'))){e.preventDefault();settingsButton.click();}});
 const styleSelect=prefs.querySelector('#adaptiveSettingsStyle'),bgSelect=prefs.querySelector('#adaptiveBackground'),slider=prefs.querySelector('#adaptiveIntensity'),value=prefs.querySelector('#adaptiveIntensityValue');
 styleSelect.value=style;bgSelect.value=background;slider.value=String(intensity);value.value=intensity+'%';
 styleSelect.addEventListener('change',()=>{style=styleSelect.value;write('hemo_settings_style',style);apply();});
 bgSelect.addEventListener('change',()=>{background=bgSelect.value;write('hemo_background',background);apply();});
 slider.addEventListener('input',()=>{intensity=Number(slider.value);value.value=intensity+'%';write('hemo_background_intensity',String(intensity));apply();});
 prefs.querySelector('#navLabelsVisible').checked=labelsVisible;
 prefs.querySelector('#navLabelsVisible').addEventListener('change',e=>{labelsVisible=e.target.checked;write('hemo_nav_labels',labelsVisible?'1':'0');applyNavPrefs();});
 prefs.querySelector('#navCompactEnabled').checked=compactOnScroll;
 prefs.querySelector('#navCompactEnabled').addEventListener('change',e=>{compactOnScroll=e.target.checked;write('hemo_nav_compact',compactOnScroll?'1':'0');applyNavPrefs();});
 prefs.querySelector('#pinTheme').addEventListener('change',e=>{pinned.theme=e.target.checked;write('hemo_pin_theme',pinned.theme?'1':'0');renderPins();});
 const profilePin=document.createElement('label');profilePin.className='adaptive-pin';profilePin.innerHTML='<input id="pinProfile" type="checkbox"><span data-en="Profile" data-fa="پروفایل">Profile</span>';prefs.querySelector('#pinLanguage').closest('label').after(profilePin);profilePin.querySelector('input').addEventListener('change',e=>{pinned.profile=e.target.checked;write('hemo_pin_profile',pinned.profile?'1':'0');renderPins();});
 prefs.querySelector('#pinLanguage').addEventListener('change',e=>{pinned.language=e.target.checked;write('hemo_pin_language',pinned.language?'1':'0');renderPins();});
 apply();renderPins();
 const optionLabels={adaptiveBackground:[['Hematology Bokeh','بوکه هماتولوژی'],['Blood Film','اسمیر خون'],['Clinical Glass','شیشه‌ای بالینی'],['Oligosoft Signature','امضای الیگوسافت'],['Plain / Performance','ساده / کم‌مصرف']],adaptiveSettingsStyle:[['Mini Dock','مینی‌داک'],['Floating Assistant','دستیار شناور'],['Hamburger menu','منوی همبرگری']]};
 for(const [id,pairs] of Object.entries(optionLabels))pairs.forEach((pair,i)=>{const option=document.getElementById(id).options[i];option.dataset.en=pair[0];option.dataset.fa=pair[1];});
 for(const [id,glyph] of Object.entries({appearancePrefs:'appearance',odsSettingsAccess:'quick',navPrefs:'navigation',accessibilityPrefs:'accessibility',odsCounting:'counting',odsLanguage:'language',settingsResources:'resources',odsUpdates:'updates'})){document.getElementById(id).dataset.settingsGlyph=glyph;}
 profile.section.dataset.settingsGlyph='profile';quick.section.dataset.settingsGlyph='quick';support.section.dataset.settingsGlyph='support';
 for(const wrap of layout.querySelectorAll('.settings-action')){const b=wrap.querySelector('button'),label=wrap.querySelector('.settings-action-label');label.addEventListener('click',()=>b.click());}
 const versionMeta=document.querySelector('meta[name="hemo-build"]')?.content||'';
 releaseCard.querySelector('#odsInstalledVersion').textContent=document.getElementById('headerVersion')?.textContent||'';
 releaseCard.querySelector('#odsInstalledBuild').textContent=versionMeta.split('-').at(-1)||'—';
 document.dispatchEvent(new Event('hemo-release-ui-ready'));
 const renderLanguage=()=>{
  settings.querySelectorAll('[data-en][data-fa]').forEach(el=>{const label=tr(el.dataset.en,el.dataset.fa);if(el.textContent!==label)el.textContent=label;});
  layout.dir='ltr';layout.lang=root.lang;languageChoice.value=root.lang==='fa'?'fa':'en';languageChoice.setAttribute('aria-label',tr('Application language','زبان برنامه'));close.setAttribute('aria-label',tr('Close settings','بستن تنظیمات'));search.placeholder=tr('Find a setting…','جستجوی تنظیمات…');search.setAttribute('aria-label',search.placeholder);filterSettings();
  shortcutBar.setAttribute('aria-label',tr('Quick settings','تنظیمات سریع'));
  settingsButton.setAttribute('aria-label',tr('Settings','تنظیمات'));
  settingsButton.title=tr('Settings','تنظیمات');
  if(original.account){original.account.setAttribute('aria-label',tr('Account','حساب کاربری'));original.account.title=tr('Account','حساب کاربری');}
  if(atlasAction.querySelector('span'))atlasAction.querySelector('span').textContent=tr('Open morphology atlas','بازکردن اطلس مورفولوژی');
  if(sourcesSummary)sourcesSummary.textContent=tr('Resources & references','منابع و مراجع');
  if(methodNote)methodNote.textContent=tr(methodNote.dataset.en,methodNote.dataset.fa);
  if(footerDate){const d=new Date(),fa=root.lang==='fa';footerDate.dateTime=[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');footerDate.dir=fa?'rtl':'ltr';footerDate.lang=fa?'fa':'en';const f=new Intl.DateTimeFormat(fa?'fa-IR-u-ca-persian-nu-arabext':'en-GB',{day:'numeric',month:'long',year:'numeric'});const parts=f.formatToParts(d);footerDate.textContent=['day','month','year'].map(k=>parts.find(p=>p.type===k)?.value||'').join(' ');}
 };
 const footerDate=document.getElementById('footerDate');
 const version=document.getElementById('headerVersion');
 if(version&&original.update){version.setAttribute('role','button');version.tabIndex=0;const update=()=>original.update.click();version.addEventListener('click',update);version.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();update();}});const labelVersion=()=>{version.title=tr('Check for updates','بررسی به‌روزرسانی');version.setAttribute('aria-label',version.textContent+' — '+version.title);};labelVersion();new MutationObserver(labelVersion).observe(root,{attributes:true,attributeFilter:['lang']});}
 setInterval(()=>{if(!document.hidden)renderLanguage();},60000);
 renderLanguage();document.addEventListener('hemo-language',renderLanguage);
 const languageObserver=new MutationObserver(renderLanguage);languageObserver.observe(root,{attributes:true,attributeFilter:['lang']});
 addEventListener('scroll',updateCompact,{passive:true});addEventListener('resize',updateCompact,{passive:true});
 // Assistant fades only while idle; interaction and keyboard focus reveal it.
 let fadeTimer=0;
 const scheduleFade=()=>{
  clearTimeout(fadeTimer);dock.classList.remove('assistant-idle');
  if(style==='assistant')fadeTimer=setTimeout(()=>{
   const hoverCapable=matchMedia('(hover:hover)').matches,active=dock.contains(document.activeElement)?document.activeElement:null,editing=!!active?.matches('input,select,textarea,[contenteditable=true]'),keyboardFocus=!!active?.matches(':focus-visible');
   if((!hoverCapable||(!dock.matches(':hover')&&!editing&&!keyboardFocus))&&!dock.classList.contains('open'))dock.classList.add('assistant-idle');
  },2600);
 };
 ['pointerdown','pointermove','focusin','click'].forEach(type=>dock.addEventListener(type,scheduleFade,{passive:true}));
 dock.addEventListener('focusout',()=>setTimeout(scheduleFade,100));
 dock.addEventListener('pointerenter',()=>dock.classList.remove('assistant-idle'));
 dock.addEventListener('pointerleave',scheduleFade);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)scheduleFade();});
 scheduleFade();
 // Persist a movable assistant handle, snapping to the nearest side.
 let drag=null,suppressClick=false;
 const placeAssistant=(side,y)=>{
  dock.style.setProperty('--ods-assistant-x',side);
  dock.style.setProperty('--ods-assistant-y',Math.max(0,Math.min(1,y)));
  dock.dataset.odsEdge=side;
 };
 const savedSide=read('hemo_assistant_edge','right');
 placeAssistant(savedSide==='left'?'left':'right',Number(read('hemo_assistant_y','0.65'))||0);
 settingsButton.addEventListener('pointerdown',e=>{
  if(style!=='assistant'||dock.classList.contains('open')||e.button!==0)return;
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false};settingsButton.setPointerCapture(e.pointerId);
 });
 settingsButton.addEventListener('pointermove',e=>{
  if(!drag||drag.id!==e.pointerId)return;
  if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>8)drag.moved=true;
  if(drag.moved){dock.classList.remove('assistant-idle');placeAssistant(e.clientX<innerWidth/2?'left':'right',e.clientY/innerHeight);}
 });
 const endDrag=e=>{
  if(!drag||drag.id!==e.pointerId)return;
  if(drag.moved){suppressClick=true;write('hemo_assistant_edge',dock.dataset.odsEdge);write('hemo_assistant_y',dock.style.getPropertyValue('--ods-assistant-y'));setTimeout(()=>suppressClick=false,350);}
  drag=null;
 };
 settingsButton.addEventListener('pointerup',endDrag);settingsButton.addEventListener('pointercancel',endDrag);
 settingsButton.addEventListener('click',e=>{if(suppressClick){e.preventDefault();e.stopImmediatePropagation();suppressClick=false;}},true);
 new MutationObserver(updateCompact).observe(body,{attributes:true,attributeFilter:['data-nav-position']});
 // Collect method references into the central resource index without deleting
 // citations shown at the point of use in clinical workflows.
 const sourceHost=sourceContent;
 const sourceSeen=new Set([...sourceHost.querySelectorAll('a[href]')].map(a=>a.href));
 const collectMethodSources=()=>{
  document.querySelectorAll('#counterManual a[href^="http"],#pltEstimateControls a[href^="http"],#morphList a[href^="http"]').forEach(a=>{
   if(sourceSeen.has(a.href))return;sourceSeen.add(a.href);
   const row=document.createElement('a');row.className='settings-reference-link';row.href=a.href;row.target='_blank';row.rel='noopener noreferrer';row.textContent=a.textContent.trim()||a.href;sourceHost.append(row);
  });
 };
 collectMethodSources();
 const sourceObserver=new MutationObserver(collectMethodSources);
 const sourceRoot=document.getElementById('counterManual');if(sourceRoot)sourceObserver.observe(sourceRoot,{childList:true,subtree:true});
})();
