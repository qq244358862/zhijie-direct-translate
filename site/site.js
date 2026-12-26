// All pages include their own localized HTML and work when opened from disk.
(() => {
  'use strict';
  const {locales} = window.directTranslateSite;
  const {examples,copy} = window.directTranslateDemo;
  const byId = id => document.getElementById(id);
  const findLocale = tag => Object.keys(locales).find(id=>locales[id].tag === tag);
  const browserLocale = () => {
    for(const choice of navigator.languages || [navigator.language]){
      const [language,...regions] = choice.toLowerCase().replaceAll('_','-').split('-');
      if(language==='zh')return !regions.includes('hans') && regions.some(r=>['tw','hk','mo','hant'].includes(r)) ? 'zh_TW' : 'zh_CN';
      if(Object.hasOwn(locales,language))return language;
    }
    return 'en';
  };
  const preferenceKey='zt-site-language';
  let preference='auto';
  try{
    const saved=localStorage.getItem(preferenceKey);
    if(Object.hasOwn(locales,saved))preference=saved;
  }catch{}
  function remember(id){
    try{localStorage.setItem(preferenceKey,id);}catch{}
  }
  const preferred=preference==='auto'?browserLocale():preference;
  const link=id=>'./'+locales[id].tag+'.html';
  const locale=findLocale(document.documentElement.lang);
  const text=(key,id=locale)=>copy[key][id];

  if(document.body.hasAttribute('data-privacy')){
    function renderPolicy(){
      const id=findLocale(location.hash.slice(1)) || preferred;
      const {tag,name}=locales[id];
      document.documentElement.lang=tag;
      document.title=byId(tag).querySelector('h1').textContent;
      document.querySelector('meta[name=description]').content=document.title;
      for(const section of document.querySelectorAll('section[lang]'))section.hidden=section.lang!==tag;
      for(const a of document.querySelectorAll('nav a'))a.setAttribute('aria-current',String(a.lang===tag));
      document.querySelector('nav').setAttribute('aria-label',text('language',id));
      for(const back of document.querySelectorAll('[data-back]')){
        back.href=link(id);
        back.textContent='← '+text('home',id);
      }
    }
    for(const anchor of document.querySelectorAll('nav a[lang]')){
      anchor.addEventListener('click',event=>{
        if(!event.ctrlKey&&!event.metaKey&&!event.altKey&&!event.shiftKey)remember(findLocale(anchor.lang));
      });
    }
    renderPolicy();
    window.addEventListener('hashchange',()=>{renderPolicy();window.scrollTo({top:0,behavior:'instant'});});
    return;
  }
  const selector=byId('language');
  const autoPage=document.body.hasAttribute('data-auto');
  if(autoPage && preferred!==locale){
    location.replace(link(preferred)+location.search+location.hash);
    return;
  }
  selector.value=autoPage?preference:locale;
  selector.addEventListener('change',()=>{
    const selected=selector.value;
    if(selected!=='auto'&&!Object.hasOwn(locales,selected))return;
    remember(selected);
    const next=selected==='auto'?browserLocale():selected;
    if(next!==locale||autoPage)location.assign(link(next)+location.hash);
  });
  // When navigating back, some browsers restore the selection from the
  // page being left. The address is authoritative on localized pages.
  window.addEventListener('pageshow',event=>{
    if(event.persisted)selector.value=autoPage?preference:locale;
  });
  const from=byId('from'),to=byId('to'),swap=byId('swap');
  const tabs=[...document.querySelectorAll('[data-demo]')];
  const options=[...document.querySelectorAll('[data-code]')];
  let source=from.value,target=to.value,translated=false;
  function updateExample(){
    from.value=source;to.value=target;
    const input=byId('demo-input-value');
    input.dataset.example=translated?'to':'from';
    for(const section of document.querySelectorAll('[data-example]')){
      const code=section.dataset.example==='from'?source:target;
      section.lang=code==='zh'?'zh-Hans':code;
      const parts=section.hasAttribute('data-part')?[section]:section.querySelectorAll('[data-part]');
      for(const part of parts)part.textContent=examples[code][part.dataset.part];
    }
    const trigger=byId('demo-trigger');
    trigger.querySelector('b').textContent=text(translated?'restore':'demoTry');
    trigger.setAttribute('aria-pressed',String(translated));
    for(const item of options)item.setAttribute('aria-pressed',String(item.dataset.code===target));
  }
  function direction(a,b){
    if(a===b||!Object.hasOwn(examples,a)||!Object.hasOwn(examples,b))return;
    source=a;target=b;translated=false;updateExample();
    byId('site-status').textContent=from.selectedOptions[0].textContent+' → '+to.selectedOptions[0].textContent;
  }
  from.addEventListener('change',()=>direction(from.value,from.value===target?source:target));
  const choose=code=>direction(code===source?target:source,code);
  to.addEventListener('change',()=>choose(to.value));
  swap.addEventListener('click',()=>direction(target,source));
  function showDemo(name){
    for(const tab of tabs){
      const selected=tab.dataset.demo===name;
      tab.setAttribute('aria-selected',String(selected));tab.tabIndex=selected?0:-1;
      byId('demo-'+tab.dataset.demo).hidden=!selected;
    }
  }
  tabs.forEach((tab,i)=>{
    tab.addEventListener('click',()=>showDemo(tab.dataset.demo));
    tab.addEventListener('keydown',event=>{
      const index={ArrowRight:(i+1)%tabs.length,ArrowLeft:(i+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1}[event.key];
      if(!Number.isInteger(index))return;
      event.preventDefault();showDemo(tabs[index].dataset.demo);tabs[index].focus();
    });
  });
  const trigger=byId('demo-trigger');
  trigger.addEventListener('click',()=>{
    translated=!translated;updateExample();
    byId('site-status').textContent=text(translated?'demoTranslated':'demoRestored');
  });
  const expand=byId('show-languages');
  expand.addEventListener('click',()=>{
    const open=expand.getAttribute('aria-expanded')!=='true';
    expand.setAttribute('aria-expanded',String(open));
    expand.firstElementChild.textContent=text(open?'lessLanguages':'allLanguages');
    expand.lastElementChild.textContent=open?'↑':'↓';
    for(const item of options.slice(8))item.hidden=!open;
  });
  for(const item of options)item.addEventListener('click',()=>{
    choose(item.dataset.code);
    to.focus({preventScroll:true});
    byId('demo').scrollIntoView({block:'center'});
  });
  updateExample();
})();
