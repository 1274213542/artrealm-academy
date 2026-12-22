/* Codex · 2026-12-20 */
(() => {
  'use strict';
  const one = s => document.querySelector(s);
  const all = s => Array.from(document.querySelectorAll(s));
  const menu = one('.menuButton'), drawer = one('#drawer'), topBar = one('header');
  const modal = one('#detail'), sheet = one('#sheet'), close = one('#close');
  const toTop = one('.pagetop');
  const touchLayout = matchMedia('(max-width:839px), (pointer:coarse)');
  const phoneFields = matchMedia('(max-width:839px), (max-height:540px) and (pointer:coarse)');
  const summary = one('#results');
  const route = () => location.hash.slice(1).replace(/^ja\//,'') || 'home';
  const getLang = () => location.hash.startsWith('#ja/') ? 'ja' : 'zh';
  const hash = id => '#' + (lang === 'ja' ? 'ja/' : '') + id;
  const panel = id => document.getElementById('panel-' + (id === 'privacy' ? 'contact' : id));
  let lang = getLang(), base = panel(route()) ? 'home' : route(), source = null;
  const prefersStill = window.matchMedia('(prefers-reduced-motion: reduce)');
  const still = () => document.documentElement.dataset.motion === 'reduce';
  const root = document.body;
  const homeFooter = one('body > footer');
  const glass = topBar.querySelector('.glass');
  let lastTone='', queued=0, lastTop;
  const scheduleBar=()=>{if (!queued) queued=requestAnimationFrame(sync)};
  function restoreBar() {
    cancelAnimationFrame(queued);
    queued = 0;
    sync();
  }
  function sync(){
    queued=0;
    const inPage=modal.open;
    const y=inPage?Math.max(0,modal.scrollTop):Math.max(0,scrollY);
    const photograph=!inPage || !!sheet.querySelector('.cover');
    const span=Math.min(inPage?168:215,innerHeight*.206);
    const t=photograph && drawer.hidden ? Math.min(1,y/span) : 1;
    const amount=t*t*(3-2*t);
    const alpha=amount.toFixed(3);
    const visible=!inPage && y>460 && y+innerHeight<document.documentElement.scrollHeight-120 && drawer.hidden;
    if(alpha!==lastTone){
      lastTone=alpha;
      glass.style.setProperty('--veil',alpha);
      topBar.classList.toggle('paper', amount>=.46);
    }
    if(lastTop!==visible){
      lastTop=visible;toTop.classList.toggle('show',visible);toTop.tabIndex=visible?0:-1;
    }
    const lock = !drawer.hidden || inPage;
    if (root.classList.contains('lock') !== lock) {
      if (lock) root.style.setProperty('--scroll-gap', (innerWidth - document.documentElement.clientWidth) + 'px');
      else root.style.removeProperty('--scroll-gap');
      root.classList.toggle('lock',lock);
    }
  }
  // Full-width mobile links use the destination images, not the small index icons.
  function layoutFields(){
    const page=sheet.querySelector('.specialty');
    if(!page)return;
    const rail=page.querySelector('.fieldRail');
    const gallery=phoneFields.matches;
    if(rail.classList.contains('gallery')===gallery)return;
    rail.classList.toggle('gallery',gallery);
    page.classList.toggle('withFields',gallery);
    const label=rail.querySelector('.railLabel');
    const footer=sheet.querySelector('.insideEnd');
    footer.classList.toggle('lightEnd',gallery);
    if(gallery){
      label.id='otherMajors';
      rail.setAttribute('aria-labelledby',label.id);
      sheet.querySelector('.turn')?.remove();
      rail.querySelectorAll('a').forEach(link=>{
        const image=panel(link.hash.slice(1))?.content.querySelector('.chapterImage');
        if(!image)return;
        const thumb=new Image();
        thumb.alt='';
        thumb.loading='lazy';
        thumb.decoding='async';
        thumb.src=image.getAttribute('src');
        link.prepend(thumb);
      });
    }else{
      label.removeAttribute('id');
      rail.removeAttribute('aria-labelledby');
      rail.querySelectorAll('img').forEach(img=>img.remove());
      const next=panel(page.dataset.part).content.querySelector('.turn');
      if(next){
        footer.before(next.cloneNode(true));
        prepareTurn();
      }
    }
  }
  if(phoneFields.addEventListener)phoneFields.addEventListener('change',layoutFields);
  else phoneFields.addListener?.(layoutFields);
  function attachEnd(id){
    const footer=document.createElement('footer');
    footer.className=sheet.querySelector('.turn') ? 'insideEnd' : 'insideEnd lightEnd';
    const paper=homeFooter.querySelector('.endPaper').cloneNode(true);
    paper.removeAttribute('id');
    const top=paper.querySelector('.returnTop');
    top.setAttribute('data-start','');
    top.setAttribute('href','#'+id);
    footer.append(paper);
    sheet.append(footer);
    layoutFields();
    prepareTurn();
  }
  function prepareTurn(){
    const turn=sheet.querySelector('.turn');
    if(turn) {
      const photo=turn.querySelector('img');
      photo.addEventListener('load',()=>turn.classList.add('ready'),{once:true});
      if(photo.complete)turn.classList.add('ready');
    }
  }
  const say = (zh,ja) => lang === 'ja' ? ja : zh;
  function labels() {
    menu.setAttribute('aria-label', drawer.hidden ? say('菜单','メニュー') : say('关闭菜单','メニューを閉じる'));
    const directions = sheet.querySelector('.mapOpen');
    if (directions) directions.setAttribute('aria-label', directions.textContent.trim() + ' · Google Maps');
    close.setAttribute('aria-label', say('返回首页','ホームへ戻る'));
    toTop.setAttribute('aria-label', say('回到顶部','ページ上部へ'));
    all('.tabs').forEach(el=>el.setAttribute('aria-label', say('按学习阶段筛选','課程を選ぶ')));
    one('.map-pin').setAttribute('aria-label', say('校舍与交通','アクセス'));
  }
  function translate(scope) {
    scope.querySelectorAll('[data-zh]').forEach(el => { el.textContent = el.dataset[lang]; });
  }
  function language(next) {
    lang = next;
    document.documentElement.lang = say('zh-CN', 'ja');
    document.title = say('艺之境学苑｜日本音乐与映像升学指导','藝之境学苑｜音楽・映像分野の進学指導');
    one('meta[name=description]').content = one('#about>p').dataset[lang];
    translate(document);
    chooseSubject(sheet.querySelector('.consult')?.dataset.topic);
    labelPage();
    all('.quick a').forEach(a=>a.setAttribute('aria-label',a.querySelector('.tip').textContent));
    all('[data-language]').forEach(el => el.setAttribute('aria-pressed', String(el.dataset.language === lang)));
    labels();
  }
  let leaveTimer, hovered;
  const fine = matchMedia('(hover:hover) and (pointer:fine)');
  function fold(keep) {
    clearTimeout(leaveTimer);
    hovered = null;
    all('.toggle').forEach(btn => {
      const opened = btn === keep;
      const pop = document.getElementById(btn.getAttribute('aria-controls'));
      pop.inert = !opened;
      pop.hidden = !opened;
      btn.setAttribute('aria-expanded', String(opened));
    });
  }
  for (const group of all('.l-header .dropdown')) {
    const toggle = group.querySelector('.toggle');
    group.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'mouse' || !fine.matches) return;
      clearTimeout(leaveTimer);
      if (toggle.getAttribute('aria-expanded') === 'true') return;
      fold(toggle);
      hovered = toggle;
    });
    group.addEventListener('pointerleave', event => {
      if (event.pointerType !== 'mouse') return;
      clearTimeout(leaveTimer);
      leaveTimer = setTimeout(() => {
        if (toggle.getAttribute('aria-expanded') === 'true' &&
            !group.querySelector('.pop').contains(document.activeElement)) fold();
      }, 145);
    });
  }
  function navigation(open) {
    fold();
    menu.setAttribute('aria-expanded', String(open));
    topBar.classList.toggle('menuOpen',open);
    drawer.inert = !open;
    drawer.hidden = !open;
    if (open) drawer.scrollTop = 0;
    one('main').inert = homeFooter.inert = toTop.inert = open;
    sheet.inert = open;
    modal.classList.toggle('hasMenu',open);
    if(open)menu.focus({preventScroll:true});
    labels();
    sync();
  }
  function hide(restore) {
    if (modal.open) {
      if(!drawer.hidden)navigation(false);
      remember();activeKey=null;
      modal.close();
      root.insertBefore(topBar,one('main'));
      topBar.after(drawer);
      topBar.classList.remove('onPage');
      bookmark=null;
      sheet.replaceChildren();labelPage();
      if (restore && source && source.isConnected) source.focus({preventScroll:true});
      source = null;
      modal.removeAttribute('data-branch');
    }
    sync();
  }
  let retainPage=false, bookmark=null, activeKey=null, serial=0;
  const reads = new Map();
  const origins = new Map();
  const views = new Map();
  const topics = {
    music:['音乐课程咨询','音楽コースについて'], film:['映像课程咨询','映像コースについて'],
    visit:['来访预约','校舎見学の予約'], partners:['机构合作','法人・学校連携について']
  };
  function subjectFor(branch){
    if (['film','cinema','media','animation','photo','sound'].includes(branch)) return 'film';
    if (branch==='access') return 'visit';
    return branch==='partners'?'partners':'music';
  }
  function chooseSubject(topic){
    const contact=sheet.querySelector('.consult');
    if (!contact) return;
    const key=Object.prototype.hasOwnProperty.call(topics,topic)?topic:'music';
    contact.querySelector('input[value="'+key+'"]').checked=true;
    contact.dataset.topic=key;
    const text=say(...topics[key]);
    contact.querySelector('.mailSubject').textContent=text;
    contact.querySelector('.compose').href='mailto:artrealm.team@gmail.com?subject='+encodeURIComponent(text);
  }
  function station(key){
    if(!sheet.querySelector('.location'))return;
    sheet.querySelectorAll('[data-stop]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.stop===key)));
    sheet.querySelectorAll('[data-from]').forEach(link=>link.hidden=link.dataset.from!==key);
    sheet.querySelector('.accessChart').dataset.selected=key;
  }
  sheet.addEventListener('change',e=>{
    if(e.target.matches('[name="topic"]'))chooseSubject(e.target.value);
  });
  sheet.addEventListener('click',e=>{
    const stop=e.target.closest('[data-stop]');
    if(stop)station(stop.dataset.stop);
  });
  function currentView(){
    return {admission:sheet.querySelector('.admissions .tabs')?.dataset.choice,
            topic:sheet.querySelector('.consult')?.dataset.topic, open:sheet.querySelector('.privacy')?.open,
            station:sheet.querySelector('.accessChart')?.dataset.selected};
  }
  function saveOrigin(a){
    if(!activeKey || !modal.open)return;
    const items=Array.from(sheet.querySelectorAll('a[href^="#"]'));
    const where=a.closest('#drawer')?menu:a;
    origins.set(activeKey, sheet.contains(a)?{index:items.indexOf(a)}:{node:where});
  }
  function labelPage(){
    const title=sheet.querySelector('h2');
    document.title=title?title.textContent+' | '+say('艺之境学苑','藝之境学苑'):say('艺之境学苑｜日本音乐与映像升学指导','藝之境学苑｜音楽・映像分野の進学指導');
  }
  function remember(){
    if(activeKey && modal.open){reads.set(activeKey,modal.scrollTop);views.set(activeKey,currentView())}
  }
  function openEntry(){
    if(!history.state?.pageKey)history.replaceState({...history.state,pageKey:'entry-'+Date.now()+'-'+(++serial)},'');
    activeKey=history.state.pageKey;
  }
  function dismiss() {

    const depth=history.state?.depth||0;
    if(window===window.top && depth && history.length>depth){ retainPage=true; history.go(-depth);hide(true);return; }
    history.replaceState(null,'',hash(base));
    hide(true);
  }
  function visit(id, animate = true, origin = null, returnTrip = false) {
    const tpl = panel(id);
    const target = document.getElementById(id);
    if (!tpl && !target) return;
    if(!tpl && modal.open) animate=false;
    if (tpl && !modal.open) {
      source = !drawer.hidden ? menu : origin?.closest('.pop')?.parentElement.querySelector('.toggle') || origin;
    }
    navigation(false);
    if (tpl) {
      remember();
      openEntry();
      const prior=returnTrip?views.get(activeKey):null;
      const originOnReturn=returnTrip?origins.get(activeKey):null;
      const carried=currentView();
      const previous=modal.dataset.branch;
      const restoring=bookmark && bookmark.parent===id && bookmark.child===previous;
      if (modal.open && sheet.querySelector('.majorlinks a[href="#'+id+'"]')) {
        bookmark={parent:previous,child:id,y:modal.scrollTop};
      }
      const quietReturn=returnTrip || restoring;
      modal.classList.toggle('returnTrip',!!quietReturn);
      modal.classList.toggle('freshPage',!modal.open && !quietReturn);
      modal.dataset.branch=id;
      sheet.replaceChildren(tpl.content.cloneNode(true));
      // On a cold mobile connection the entrance can finish before the cover arrives.
      const cover = sheet.querySelector('.chapterImage');
      if (!quietReturn && cover && !cover.complete && matchMedia('(max-width:839px), (pointer:coarse)').matches) {
        cover.classList.add('loadingCover');
        const show = () => cover.classList.remove('loadingCover');
        cover.addEventListener('load',show,{once:true});
        cover.addEventListener('error',show,{once:true});
      }
      sheet.querySelector('h2').id = 'panelTitle';
      attachEnd(id);
      updateAdmissionLinks(sheet);
      if (id==='admissions') {
        const fromHome=origin?.classList.contains('admissionIndex');
        buildAdmissions(prior?.admission || origin?.dataset.result ||
          (fromHome ? summary.querySelector('.tabs').dataset.choice : 'all'));
      }
      translate(sheet);
      labels();
      const previousTopic=(previous==='privacy'||previous==='contact')?carried.topic:null;
      chooseSubject(prior?.topic||previousTopic||subjectFor(previous||history.state?.from));
      station(prior?.station||'ike');
      const privacy=sheet.querySelector('.privacy');
      if(privacy)privacy.open=id==='privacy'||!!prior?.open;
      labelPage();
      if(!modal.open){
        topBar.classList.add('onPage');
        modal.prepend(topBar,drawer);
      }
      if (!modal.open) modal.showModal();
      const title=sheet.querySelector('h2');
      title.setAttribute('tabindex','-1');
      title.focus({preventScroll:true});
      if (restoring) {
        sheet.querySelector('.majorlinks a[href="#'+previous+'"]')?.focus({preventScroll:true});
        modal.scrollTop=bookmark.y;
        bookmark=null;
      } else modal.scrollTop=returnTrip ? (reads.get(activeKey)||0) : 0;
      if(originOnReturn){
        const item=originOnReturn.node||sheet.querySelectorAll('a[href^="#"]')[originOnReturn.index];
        if(item?.isConnected)item.focus({preventScroll:true});
      }else if(id==='privacy'&&privacy){
        privacy.querySelector('summary').focus({preventScroll:true});
        modal.scrollTop=Math.max(0,privacy.getBoundingClientRect().top-modal.getBoundingClientRect().top+modal.scrollTop-topBar.offsetHeight-25);
      }
      sync();
    } else {
      hide(false);
      base = id;
      target.setAttribute('tabindex','-1');
      target.focus({preventScroll:true});
      target.scrollIntoView({block:'start',behavior:animate && !still() ? 'smooth' : 'instant'});
    }
  }
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.addEventListener('popstate', () => {
    if (lang!==getLang()) history.replaceState(history.state,'',hash(route()));
    const id = route();
    if(retainPage){retainPage=false;if(id===base)return;}
    if (modal.open && base === id) hide(true);
    else visit(id,false,null,true);
  });
  window.addEventListener('scroll', scheduleBar, {passive:true});
  window.addEventListener('pageshow',restoreBar);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)restoreBar()});
  modal.addEventListener('scroll', scheduleBar,{passive:true});
  window.addEventListener('resize', () => {
    if (root.classList.contains('lock')) {
      const scroller=drawer.hidden?modal:drawer;
      root.style.setProperty('--scroll-gap',(scroller.offsetWidth-scroller.clientWidth)+'px');
    }
    sync();
  });
  document.addEventListener('focusin', e => {
    const group = e.target.closest('.dropdown');
    if (!group || group.querySelector('.pop').hidden) fold();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      const opened = one('.toggle[aria-expanded="true"]');
      if (opened) {
        e.preventDefault(); fold(); opened.focus({preventScroll:true});
      } else if (!drawer.hidden) {
        e.preventDefault(); navigation(false); menu.focus({preventScroll:true});
      }
    }
    const list = e.target.closest('.pop');
    if (list && ['ArrowUp','ArrowDown','Home','End'].includes(e.key)) {
      e.preventDefault();
      const entries = [...list.querySelectorAll('a,button')];
      const i = entries.indexOf(document.activeElement);
      const next = e.key === 'Home' ? 0 : e.key === 'End' ? entries.length-1 :
        (i + (e.key === 'ArrowDown' ? 1 : -1) + entries.length) % entries.length;
      entries[next].focus();
    }
    if (e.key === 'ArrowDown' && e.target.matches('.toggle')) {
      e.preventDefault();
      fold(e.target);
      e.target.nextElementSibling.querySelector('a,button').focus();
    }
  });
  modal.addEventListener('cancel', e => { e.preventDefault(); if(!drawer.hidden)navigation(false);else dismiss(); });
  modal.addEventListener('click', e => {
    if (e.target !== modal) return;
    const r = modal.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dismiss();
  });
  close.addEventListener('click', dismiss);
  menu.addEventListener('click', () => navigation(drawer.hidden));
  function systemChange() {
    const mode=touchLayout.matches || !prefersStill.matches ? 'full' : 'reduce';
    if (document.documentElement.dataset.motion===mode) return;
    document.documentElement.dataset.motion=mode;
    window.dispatchEvent(new Event('artrealm:motion'));
  }
  if (prefersStill.addEventListener) prefersStill.addEventListener('change',systemChange);
  else prefersStill.addListener?.(systemChange);

  function updateAdmissionLinks(scope) {
    // Keep the existing desktop anchors. A copied mobile link opens the full record.
    scope.querySelectorAll('a[href="#results"],a[data-admission-link]').forEach(link=>{
      link.setAttribute('data-admission-link','');
      link.setAttribute('href',touchLayout.matches ? '#admissions' : '#results');
    });
  }
  function layoutChanged(){
    systemChange();
    updateAdmissionLinks(document);
  }
  if(touchLayout.addEventListener)touchLayout.addEventListener('change',layoutChanged);
  else touchLayout.addListener?.(layoutChanged);
  layoutChanged();

  function buildAdmissions(choice){
    const page=sheet.querySelector('.admissions');
    const groups=page.querySelector('.admissionGroups');
    groups.before(summary.querySelector('.tabs').cloneNode(true));
    const byYear=new Map();
    for (const record of summary.querySelectorAll('.school')) {
      const row=record.cloneNode(true);
      const year=row.querySelector('.year');
      const key=year.dataset.zh;
      if(!byYear.has(key)){
        const group=document.createElement('section');
        const title=document.createElement('h3');
        title.append(year);
        group.append(title);
        groups.append(group);
        byYear.set(key,group);
      }else year.remove();
      byYear.get(key).append(row);
    }
    selectResults(choice,page);
  }
  function selectResults(value,scope) {
    const tabs = scope.querySelector('.tabs');
    tabs.dataset.choice = value;
    tabs.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === value)));
    scope.querySelectorAll('[data-level]').forEach(el => el.hidden = value !== 'all' && el.dataset.level !== value);
    scope.querySelectorAll('.admissionGroups section').forEach(group=>{
      group.hidden=!group.querySelector('.school:not([hidden])');
    });
  }
  document.addEventListener('click', e => {
    const trigger = e.target.closest('.toggle');
    if (trigger) {
      if (hovered === trigger && e.detail) { hovered = null; return; }
      fold(trigger.getAttribute('aria-expanded') !== 'true' ? trigger : null);
      return;
    }
    const locale = e.target.closest('[data-language]');
    if (locale) {
      language(locale.dataset.language);
      history.replaceState(history.state, '', hash(route()));
      fold();

      sync();
      if (locale.closest('#langs')) one('.language .toggle').focus({preventScroll:true});
      return;
    }
    const filter = e.target.closest('[data-filter],[data-result]');
    if (filter?.hasAttribute('data-filter')) {
      selectResults(filter.dataset.filter,filter.closest('.results,.admissions'));
      fold();sync();return;
    }
    if (filter && !touchLayout.matches) selectResults(filter.dataset.result,summary);
    const a = e.target.closest('a[href^="#"]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) { fold(); return; }
    if (a.hasAttribute('data-start')) {
      e.preventDefault();
      modal.scrollTo({top:0,behavior:still()?'instant':'smooth'});
      one('#panelTitle').focus({preventScroll:true});
      return;
    }
    const id = a.getAttribute('href').slice(1);
    e.preventDefault();
    if(modal.open && route()===id){
      navigation(false);
      if(id==='admissions' && filter)selectResults(filter.dataset.result,sheet.querySelector('.admissions'));
      const item=id==='privacy'?sheet.querySelector('.privacy'):null;
      if(item)item.open=true;
      (item?.querySelector('summary')||one('#panelTitle')).focus({preventScroll:true});
      const top=item?item.getBoundingClientRect().top+modal.scrollTop-topBar.offsetHeight-25:0;
      modal.scrollTo({top,behavior:still()?'instant':'smooth'});
      return;
    }
    if (route() !== id) {
      saveOrigin(a);
      const deeper=modal.open && (a.closest('.majorlinks,.turn') || (panel(id) && !a.matches('.back')));
      if(window===window.top && modal.open && a.matches('.back') && history.state?.from===id) {history.back();return}
      const depth=panel(id)?(modal.open?(history.state?.depth||0)+(deeper?1:0):1):0;
      history[(window!==window.top || (modal.open && !deeper)) ? 'replaceState' : 'pushState']({from:route(),depth},'',hash(id));
    }
    visit(id,true,a);
  });
  language(lang);
  sync();
  if(touchLayout.matches && route()==='results'){
    base='home';
    history.replaceState(history.state,'',hash('admissions'));
  }
  if (location.hash && route() !== 'home') visit(route(), false);
})();

(() => {
  const find = s => document.querySelector(s);
  const pointer = matchMedia('(min-width:840px) and (hover:hover) and (pointer:fine)');
  if (matchMedia('(hover:none) and (pointer:coarse)').matches) return;
  const hero=find('.p-hero'), pair=find('.stillPair'), label=find('.p-hero__copy');
  const disc=find('.record'), film=find('.filmFrame');
  let current, which, mouse, hidden=false, busy=0, subtitle;
  function measureTitle(){
    const bounds=label.firstElementChild.getBoundingClientRect();
    const rect=hero.getBoundingClientRect();
    const size=disc.offsetWidth/2;
    subtitle=[bounds.left-size+9, bounds.right+size+8, bounds.top-rect.top-size+24, bounds.bottom-rect.top+size-24];
  }
  if (window.ResizeObserver) {
    const sizes=new ResizeObserver(measureTitle);
    sizes.observe(hero);sizes.observe(label);
  } else window.addEventListener('resize',measureTitle);
  new MutationObserver(measureTitle).observe(label,{subtree:true,childList:true});
  document.fonts?.ready?.then(measureTitle);
  measureTitle();
  const dim = on=>{if(hidden!==on){label.classList.toggle('ghost',on);hidden=on}};
  function clear(){
    if(current)current.classList.remove('active');
    current=which=mouse=null;
    dim(false);
  }
  function place(){
    busy=0;
    if(!mouse||!which||!pointer.matches||document.body.classList.contains('lock'))return clear();
    const x=mouse[0], y=mouse[1]+scrollY;
    const pos='translate3d('+x+'px,'+y+'px,0)';
    if(current!==which){
      if(current)current.classList.remove('active');
      current=which;
      current.classList.add('active');
    }
    current.style.transform=pos;
    if(subtitle)dim(x>subtitle[0]&&x<subtitle[1]&&y>subtitle[2]&&y<subtitle[3]);
  }
  function schedule(){if(!busy)busy=requestAnimationFrame(place)}
  function move(e){
    if(e.pointerType==='touch'||!pointer.matches||document.documentElement.dataset.motion==='reduce')return;
    const pane=e.target.closest('.pane');
    if(!pane)return clear();
    which=pane.classList.contains('music')?disc:film;
    mouse=[e.clientX,e.clientY];schedule();
  }
  pair.addEventListener('pointermove',move,{passive:true});

  for (const name of ['pointerleave','pointercancel','click','focusout'])pair.addEventListener(name,clear);
  pair.addEventListener('focusin',e=>{
    if(!e.target.matches('.pane:focus-visible')||!pointer.matches)return;
    const box=e.target.getBoundingClientRect();
    which=e.target.matches('.music')?disc:film;
    mouse=[box.left+box.width/2,box.top+box.height/2];schedule()
  });
  addEventListener('scroll',()=>{if(current)schedule()},{passive:true});
  addEventListener('resize',clear); addEventListener('blur',clear);
  document.addEventListener('keydown',e=>{if(e.key==='Escape')clear()});

})();

// Mobile WebKit can report a running CSS animation while the displayed slide
// remains unchanged. Commit each fade to a real opacity value, even after a
// suspended frame. The two panels advance alternately, four seconds apart.
(() => {
  const hero = document.querySelector('.p-hero');
  const slides = [...hero.querySelectorAll('.pane .second')];
  const mobile = matchMedia('(max-width:839px), (pointer:coarse)');
  const gap = 4000;
  let timer, frame, settle, epoch, running = false;

  function stop() {
    clearTimeout(timer);
    clearTimeout(settle);
    cancelAnimationFrame(frame);
    running = false;
  }
  function advance() {
    const t = performance.now() - epoch;
    const slot = Math.floor(t/gap);
    const phase = slot % 4;
    const state = [phase===1 || phase===2, phase===2 || phase===3];
    const duration = document.documentElement.dataset.motion === 'reduce' ? 380 : 1100;
    const start = slides.map(img => Number(img.style.opacity));
    const finish = () => {
      cancelAnimationFrame(frame);
      slides.forEach((img,i) => {img.style.opacity=String(Number(state[i]))});
    };
    function fade() {
      const f = Math.min(1, Math.max(0,(performance.now()-epoch-slot*gap)/duration));
      if (f>=1) return finish();
      const mix = f*f*(3-2*f);
      slides.forEach((img,i) => {
        if (start[i]!==Number(state[i])) img.style.opacity=(start[i]+(Number(state[i])-start[i])*mix).toFixed(4);
      });
      frame=requestAnimationFrame(fade);
    }
    clearTimeout(settle);
    cancelAnimationFrame(frame);
    if(slot>0 && t-slot*gap<duration) {
      fade();
      settle=setTimeout(finish,duration);
    } else finish();
    timer=setTimeout(advance,Math.max(12,(slot+1)*gap-t+1));
  }
  function sync(reset=false) {
    const enabled=mobile.matches;
    const active=enabled && !document.hidden && !document.body.classList.contains('lock') &&
      window.scrollY < hero.offsetHeight;
    if(!reset && running===active && hero.classList.contains('timedSlides')===enabled)return;
    stop();
    hero.classList.toggle('timedSlides',enabled);
    if(!enabled) {
      slides.forEach(img=>img.style.removeProperty('opacity'));
      epoch=undefined;
      return;
    }
    if(!active)return;
    running=true;
    if (epoch === undefined) epoch = performance.now();
    advance();
  }
  const refresh=()=>sync(true);
  window.addEventListener('pagehide',stop);
  window.addEventListener('pageshow',refresh);
  document.addEventListener('visibilitychange',refresh);
  // Resume independently of the scroll renderer, including after history restoration.
  window.addEventListener('scroll',()=>{if(mobile.matches) sync()},{passive:true});
  new MutationObserver(()=>sync()).observe(document.body,{attributes:true,attributeFilter:['class']});
  if(mobile.addEventListener)mobile.addEventListener('change',refresh);
  else mobile.addListener?.(refresh);
  sync();
})();

// The photos keep their final geometry throughout the opening.
(() => {
  const root=document.documentElement, body=document.body;
  const get=s=>document.querySelector(s);
  const curtain=get('.curtain'), hero=get('.p-hero'), hall=get('.coda');
  const stage=get('.endStill'), medium=get('.haze'), soft=get('.fog');
  const interrupts=['wheel','pointerdown','keydown','touchstart'];
  function finish(){
    for(const name of interrupts) window.removeEventListener(name,finish,true);
    root.classList.remove('overture');
  }
  if(root.classList.contains('overture')){
    for(const name of interrupts)window.addEventListener(name,finish,{passive:true,capture:true});
    curtain.addEventListener('animationend',e=>{if(e.animationName==='openingEnd')finish()});
    setTimeout(finish,3650);
  }
  const blocks=[...document.querySelectorAll('.drift')].map(node=>({node,box:node.parentElement}));
  const frames=[...document.querySelectorAll('.pane .frames')];
  const touchLayout=matchMedia('(max-width:839px), (pointer:coarse)');
  const clamp=v=>Math.min(1,Math.max(0,v));
  function smooth(x){const a=clamp(x);return a*a*(3-2*a)}
  function move(el,y){
    const transform='translate3d(0,'+y.toFixed(2)+'px,0)';
    if(el.style.transform!==transform)el.style.transform=transform;
  }
  let height=0, top=0, distance=0, tick=0, phase=0, focus=0, last=0, prev=-1, refreshed=true, photoY=0, photoTime=0;
  let mobileFocus=-1;
  function refresh(){refreshed=true;queue()}
  function queue(){if(!tick)tick=requestAnimationFrame(paint)}
  // WebKit can discard a pending frame when a tab enters the page cache.
  function resume(){
    cancelAnimationFrame(tick);
    tick=0;
    photoTime=last=0;
    if (!document.hidden) refresh();
  }
  function read(y,H){
    refreshed=false;
    height=hero.offsetHeight;
    for(const entry of blocks){
      const box=entry.box.getBoundingClientRect();
      entry.start=box.top+y;entry.h=box.height;
    }
    const box=hall.getBoundingClientRect();
    top=box.top+y;
    const available=document.documentElement.scrollHeight-top-4;
    const span=touchLayout.matches ? H*.89 : Math.min(H*.95,box.height*.965);
    distance=Math.max(1,Math.min(span,available));
  }
  function paint(now){
    tick=0;
    const y=Math.max(0,scrollY),H=innerHeight,limited=root.dataset.motion==='reduce';
    const compact=touchLayout.matches;
    const still=limited && !compact;
    // Native momentum owns scrolling. Ease only the photographs, never the text or touch target.
    const jump=limited || !compact || !photoTime || Math.abs(photoY-y)>H || Math.abs(photoY-y)<.3;
    const dt=Math.min(72,now-photoTime);
    photoTime=now;
    photoY=jump ? y : photoY+(y-photoY)*(1-Math.exp(-dt/58));
    const update=refreshed || photoY!==prev;
    if(photoY!==y)queue();
    if(refreshed)read(y,H);
    if(update){
      prev=photoY;
      const onstage=y<height && !body.classList.contains('lock') && !document.hidden;
      hero.classList.toggle('offstage',!onstage);
      if(onstage){
        const p=still?0:clamp(photoY/height);
        const ease=smooth(p/.53), unit=innerWidth<840 ? height*.5 : height;
        const inset=(compact?Math.min(26,innerWidth*.038):Math.min(56,innerWidth*.033))*ease;
        const bend=(compact?24:42)*ease;
        hero.style.setProperty('--crop',inset.toFixed(2)+'px');
        hero.style.setProperty('--curveY',bend.toFixed(2)+'px');
        for(let i=0;i<frames.length;i++){
          const ratio=innerWidth<840 ? (i===0 ? .48 : .92) : .88;
          const t=clamp(p/ratio);
          const delta=unit*(compact ? .153 : .13)*t;
          const scale=limited ? 1 : 1+(compact ? .062 : .047)*t;
          frames[i].style.transform='translate3d(0,'+delta.toFixed(2)+'px,0) scale('+scale.toFixed(4)+')';
        }
      }
      for(const {node,start,h} of blocks){
        if(!still && (start>H+y+90||start+h<y-90))continue;
        const enter=H+photoY-start;
        const ramp=compact?Math.min(H*.34,h*1.35):Math.min(H*.34,h*.92);
        const alpha=still?1:.16+.84*smooth(enter/Math.max(1,ramp));
        if (node.style.opacity!==alpha.toFixed(3)) node.style.opacity=alpha.toFixed(3);
        move(node,still?0:h*.297*(clamp(enter/(H+h))-.5));
      }
    }
    const target=still?1:clamp((H+y-top)/distance);
    // Let the native scroll offset drive a single dissolve. No trailing frames,
    // nested blur passes or zoom on a high-DPI touch screen.
    if(compact){
      if(target!==mobileFocus){
        mobileFocus=target;
        stage.style.opacity=smooth((target+.10)/1.04).toFixed(4);
        soft.style.opacity=(1-smooth((target-.12)/.79)).toFixed(4);
        if(stage.style.transform)stage.style.removeProperty('transform');
      }
      return;
    }
    if(mobileFocus>=0){phase=focus=mobileFocus;mobileFocus=-1}
    if(phase!==target||focus!==target||update){
      const dt=Math.min(48,now-last||16);
      const rate=1-Math.exp(-dt/151);
      focus=still||Math.abs(target-focus)<.0003 ? target : focus+(target-focus)*rate;
      phase=still||(focus===target&&Math.abs(target-phase)<.0005) ? target : phase+(focus-phase)*rate;
      last=now;
      if(phase!==target||focus!==target)queue();
      const alpha=smooth(phase);
      const style=(el,val)=>{const a=val.toFixed(4);if(el.style.opacity!==a)el.style.opacity=a};
      style(stage,smooth((phase+.11)/1.06));
      style(soft,1-smooth((phase-.06)/.70));
      style(medium,1-smooth((phase-.27)/.675));
      const view=limited?'none':'scale('+(1+(1-alpha)*.037).toFixed(5)+')';
      if(stage.style.transform!==view)stage.style.transform=view;
    }
  }
  if (window.ResizeObserver) {
    const ro=new ResizeObserver(refresh);
    for(const el of [hero,body,hall,get('.reading'),get('.results')])if(el)ro.observe(el);
  }
  new MutationObserver(refresh).observe(body,{attributes:true,attributeFilter:['class']});
  window.addEventListener('scroll',queue,{passive:true});
  window.addEventListener('resize',refresh);
  window.addEventListener('pageshow',resume);
  document.addEventListener('visibilitychange',resume);
  window.addEventListener('artrealm:motion',()=>{finish();refresh()});
  window.addEventListener('load',refresh);
  document.fonts?.ready?.then(refresh);
  queue();
})();

// Keep the address usable from a local file and offline.
(() => {
  document.addEventListener('click', async event => {
    const button=event.target.closest('.copyLocation');
    if(!button)return;
    const label=button.querySelector('span'),value=button.dataset.copy;
    const ja=()=>document.documentElement.lang==='ja';
    let copied=false;
    try{
      await navigator.clipboard.writeText(value);
      copied=true;
    }catch{
      if(!button.isConnected)return;
      const input=document.createElement('textarea');
      input.value=value;input.readOnly=true;
      input.style.cssText='position:fixed;top:0;left:0;opacity:0;font-size:16px';
      button.parentElement.append(input);
      input.select();input.setSelectionRange(0,value.length);
      try{copied=document.execCommand('copy')}catch{}
      input.remove();button.focus({preventScroll:true});
    }
    if(!button.isConnected)return;
    if(!copied){
      const range=document.createRange();
      range.selectNodeContents(button.closest('.arrive,.correspondence').querySelector('.destination,.compose span'));
      const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);
    }
    label.textContent=copied?(ja()?'コピーしました':'已复制'):(ja()?'選択部分をコピー':'请复制选中文字');
    button.classList.toggle('done',copied);
    clearTimeout(button.resetTimer);
    button.resetTimer=setTimeout(()=>{label.textContent=ja()?label.dataset.ja:label.dataset.zh;button.classList.remove('done')},2100);
  });
})();

// Used only inside the dual preview.
if(window!==window.top && location.search==='?preview=footer'){
 function revealFooter(){
   if(!innerHeight||!document.documentElement.scrollHeight)return;
   window.scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'});
   window.removeEventListener('resize',revealFooter);
 }
 window.addEventListener('resize',revealFooter);
 window.addEventListener('load',revealFooter,{once:true});
 revealFooter();
}

// The page, dialog and menu keep their own native scrolling. Only the thumb floats.
(() => {
  if (!window.ResizeObserver || !window.PointerEvent) return;
  const mode = matchMedia('(pointer:fine) and (forced-colors:none)');
  const html = document.documentElement;
  const dialog = document.getElementById('detail');
  const menu = document.getElementById('drawer');
  const thumb = document.createElement('div');
  thumb.className = 'scrollThumb';
  thumb.setAttribute('role','scrollbar');
  thumb.setAttribute('aria-orientation','vertical');
  thumb.tabIndex = 0;
  let pane, range, travel, drag, frame;
  function schedule() {
    if (!frame && mode.matches) frame = requestAnimationFrame(update);
  }
  function update() {
    frame = 0;
    if (!mode.matches) return;
    const next = !menu.hidden ? menu : dialog.open ? dialog : html;
    if (next !== pane) {
      drag = null;
      pane = next;
      thumb.setAttribute('aria-controls',pane.id);
    }
    const host = dialog.open ? dialog : document.body;
    if (thumb.parentNode !== host) host.append(thumb);
    const height = pane.clientHeight;
    range = pane.scrollHeight - height;
    thumb.hidden = range <= 1 || !height;
    if (thumb.hidden) return;
    const size = Math.min(height, Math.max(36, Math.round(height * height / pane.scrollHeight)));
    travel = height - size;
    const ratio = Math.max(0, Math.min(1, pane.scrollTop / range));
    const origin = pane === menu ? menu.offsetTop : 0;
    thumb.style.height = size+'px';
    thumb.style.transform = 'translate3d(0,' + Math.round(origin + travel * ratio) + 'px,0)';
    thumb.setAttribute('aria-valuenow',String(Math.round(ratio*100)));
    thumb.setAttribute('aria-label',html.lang === 'ja' ? 'スクロール' : '滚动页面');
  }
  thumb.addEventListener('pointerdown', e => {
    if (!e.isPrimary || e.button !== 0 || !travel) return;
    e.preventDefault();
    thumb.setPointerCapture(e.pointerId);
    drag = { id:e.pointerId, y:e.clientY, top:pane.scrollTop };
    thumb.classList.add('dragging');
  });
  thumb.addEventListener('pointermove', e => {
    if (!drag || drag.id !== e.pointerId || !travel) return;
    pane.scrollTop = drag.top + (e.clientY - drag.y) * range / travel;
  });
  thumb.addEventListener('lostpointercapture', () => {
    drag = null;
    thumb.classList.remove('dragging');
  });
  thumb.addEventListener('wheel', e => {
    if (pane !== menu || e.ctrlKey || !e.deltaY) return;
    e.preventDefault();
    menu.scrollTop += e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? menu.clientHeight : 1);
  }, {passive:false});
  thumb.addEventListener('keydown', e => {
    const steps = {ArrowDown:40, ArrowUp:-40, PageDown:pane.clientHeight*.9,
      PageUp:-pane.clientHeight*.9, Home:-range, End:range};
    if (Object.prototype.hasOwnProperty.call(steps,e.key)) {
      e.preventDefault();
      pane.scrollTop += steps[e.key];
    }
  });
  const resize = new ResizeObserver(schedule);
  const changes = new MutationObserver(schedule);
  function configure() {
    html.classList.toggle('floatingScroll',mode.matches);
    if (!mode.matches) {
      resize.disconnect();
      changes.disconnect();
      document.removeEventListener('scroll',schedule,true);
      thumb.remove();
      return;
    }
    for (const el of [html,document.body,dialog,document.getElementById('sheet'),menu,menu.firstElementChild]) resize.observe(el);
    for (const el of [dialog,menu,html]) changes.observe(el,{attributes:true,attributeFilter:['hidden','open','lang']});
    document.addEventListener('scroll',schedule,{capture:true,passive:true});
    schedule();
  }
  mode.addEventListener?.('change',configure);
  configure();
})();
// The lens moves independently. Buttons, focus targets and glyphs keep their original geometry.
(() => {
  const targets = document.querySelectorAll('.tools .pill,.tools .map-pin,.tools .menuButton,.tools .language .toggle,.p-hero .quick');
  const fine = matchMedia('(hover:hover) and (pointer:fine)');
  const transparent = matchMedia('(prefers-reduced-transparency:reduce), (prefers-contrast:more), (forced-colors:active)');
  const paused = () => document.hidden || transparent.matches || document.documentElement.dataset.motion === 'reduce';
  const clamp = n => Math.max(-1,Math.min(1,n));
  const svg = (name,attrs) => {
    const el = document.createElementNS('http://www.w3.org/2000/svg',name);
    for(const [key,value] of Object.entries(attrs)) el.setAttribute(key,value);
    return el;
  };
  const defs = svg('svg',{width:0,height:0,'aria-hidden':'true',style:'position:absolute;pointer-events:none'});
  document.body.append(defs);

  // Signed distance to a capsule. A steep shoulder folds the outer image into the
  // rim, while the shallow centre leaves the underlying photograph recognizable.
  function displacement(w,h){
    const map = document.createElement('canvas');
    map.width = w; map.height = h;
    const ctx = map.getContext('2d'), pixels = ctx.createImageData(w,h);
    const r = Math.min(w,h)/2;
    for (let y=0;y<h;y++) for (let x=0;x<w;x++){
      const dx = x+.5-Math.max(r,Math.min(w-r,x+.5)), dy = y+.5-h/2;
      const length = Math.hypot(dx,dy);
      const edge = Math.max(0,Math.min(1,(r-length)/Math.min(13,r*.64)));
      const curve = Math.pow(1-edge,1.8)*Math.sin(Math.min(1,edge*7)*Math.PI/2);
      const k = (x+y*w)*4, bend = 121*curve/Math.max(1,length);
      pixels.data[k]   = 128-dx*bend - 9*(x/w-.5);
      pixels.data[k+1] = 128-dy*bend - 9*(y/h-.5);
      pixels.data[k+2] = 128;
      pixels.data[k+3] = 255;
    }
    ctx.putImageData(pixels,0,0);
    return map.toDataURL();
  }

  // Draw just the control-sized crop, accounting for object-fit, parallax, the
  // two separate slide timings and the scale/position of the current cover.
  function sample(ctx,photo,rect){
    if (!photo?.naturalWidth) return false;
    const css = getComputedStyle(photo), alpha = Number(css.opacity);
    if (!alpha) return false;
    const box = photo.getBoundingClientRect();
    const scale = Math.max(box.width/photo.naturalWidth,box.height/photo.naturalHeight);
    const w = photo.naturalWidth*scale, h = photo.naturalHeight*scale;
    const [px,py] = css.objectPosition.split(' ').map(v=>parseFloat(v)/100);
    const x = box.left + (box.width-w)*px - rect.left;
    const y = box.top + (box.height-h)*py - rect.top;
    ctx.globalAlpha = alpha;
    ctx.drawImage(photo,x,y,w,h);
    return true;
  }

  targets.forEach((button,index)=>{
    const lens = document.createElement('span');
    lens.className = 'liquidLens';
    lens.setAttribute('aria-hidden','true');
    button.append(lens);
    button.classList.add('lensHost');
    const quick = button.classList.contains('quick');
    // Only the shortcut bar refracts the photo. Header labels stay on the live backdrop.
    const photo = quick && fine.matches ? document.createElement('canvas') : null;
    const ctx = photo?.getContext('2d');
    let w=0,h=0,field,warp;
    if(ctx){
      lens.append(photo);
      const id = 'realmRim'+index;
      const filter = svg('filter',{id,x:0,y:0,width:'100%',height:'100%','color-interpolation-filters':'sRGB'});
      field = svg('feImage',{x:0,y:0,width:'100%',height:'100%',preserveAspectRatio:'none',result:'field'});
      warp = svg('feDisplacementMap',{in:'SourceGraphic',in2:'field',xChannelSelector:'R',yChannelSelector:'G',scale:12});
      filter.append(field,warp);
      defs.append(filter);
      photo.style.filter='url(#'+id+')';
    }
    function size(){
      w=button.offsetWidth;h=button.offsetHeight;
      if(!w || !h || !ctx) return;
      photo.width=w*2; photo.height=h*2;
      field.setAttribute('href',displacement(photo.width,photo.height));
    }
    if(window.ResizeObserver) new ResizeObserver(size).observe(button);
    else window.addEventListener('resize',size);
    size();
    let frame=0, time=0, lastSample=0, nextSample=0, over=false, pressed=false;
    const axes = ['x','y','pull','press'];
    const value={x:0,y:0,pull:0,press:0}, speed={...value}, goal={...value};
    function request(){if(!frame) frame=requestAnimationFrame(step)}
    function aim(e){
      if(paused() || !over) return;
      const b = button.getBoundingClientRect();
      goal.x=clamp(2*(e.clientX-b.left)/b.width-1);
      goal.y=clamp(2*(e.clientY-b.top)/b.height-1);
      goal.pull=1;
      goal.press=pressed?1:0;
      request();
    }
    function leave(){
      if(!over && !pressed && !frame && value.pull===0)return;
      over=pressed=false;
      if(photo) photo.style.opacity='0';
      for(const key of axes)goal[key]=0;
      request();
    }
    function paintPhoto(now,dx,dy,sx,sy){
      if(!w || !h || !ctx) return;
      const box = button.getBoundingClientRect();
      const rect={left:box.left+dx+w*(1-sx)/2,top:box.top+dy+h*(1-sy)/2};
      ctx.setTransform(photo.width/(w*sx),0,0,photo.height/(h*sy),0,0);
      ctx.clearRect(0,0,w*sx,h*sy);
      const pane=document.querySelector('.pane.film');
      let drawn=sample(ctx,pane.querySelector('img.first'),rect);
      drawn=sample(ctx,pane.querySelector('img.second'),rect) || drawn;
      photo.style.opacity=drawn && over ? '.28' : '0';
      lastSample=now;
    }
    function step(now){
      frame=0;
      const off=paused();
      if(off) { over=pressed=false;for(const key of axes)goal[key]=0 }
      const dt=Math.min(.032,(now-time)/1000||.016);
      time=now;
      let moving=false;
      // Substeps keep the damping consistent on both 60 and 120 Hz displays.
      for(const key of axes){
        const k=goal.pull?440:390, drag=goal.pull?36:32;
        for(let sub=0;sub<4;sub++){
          speed[key]+=(k*(goal[key]-value[key])-drag*speed[key])*dt/4;
          value[key]+=speed[key]*dt/4;
        }
        if(off || (Math.abs(goal[key]-value[key])<.001 && Math.abs(speed[key])<.02)){
          value[key]=goal[key];speed[key]=0;
        } else moving=true;
      }
      const {x,y,pull,press}=value;
      const dx=x*(quick?1.45:1),dy=y*(quick?1:.68);
      const sx=1+pull*.006+.01*x*x-.004*y*y-press*.022;
      const sy=1+pull*.009+.012*y*y-.004*x*x-press*.024;
      lens.style.transform='translate3d('+dx.toFixed(2)+'px,'+dy.toFixed(2)+'px,0) scale('+sx.toFixed(4)+','+sy.toFixed(4)+')';
      lens.style.setProperty('--glint-x',(38+x*37).toFixed(1)+'%');
      lens.style.setProperty('--glint-y',(10+y*35).toFixed(1)+'%');
      lens.style.setProperty('--pull',Math.max(0,Math.min(1,pull)).toFixed(3));
      clearTimeout(nextSample);
      if(ctx && over && !off && pull>.015 && (moving || now-lastSample>46)) {
        warp.setAttribute('scale',Math.round(10+5*pull+5*Math.hypot(x,y)));
        paintPhoto(now,dx,dy,sx,sy);
      }
      if(moving)request();
      else if(over && !off) {
        if(ctx) nextSample=setTimeout(request,64);
      }
      else {
        if(photo) photo.style.opacity='0';
        lens.removeAttribute('style');
        time=0;
      }
    }
    button.addEventListener('pointerenter',e=>{
      if(e.pointerType==='touch')return;
      over=true;aim(e);
    });
    button.addEventListener('pointermove',aim,{passive:true});
    button.addEventListener('pointerdown',e=>{over=pressed=true;aim(e)},{passive:true});
    button.addEventListener('pointerup',e=>{pressed=false;if(e.pointerType==='touch')leave();else aim(e)});
    for(const name of ['pointerleave','pointercancel','lostpointercapture'])button.addEventListener(name,leave);
    function refresh() { if (over) request(); }
    if(ctx) document.addEventListener('scroll',refresh,{capture:true,passive:true});
    window.addEventListener('resize',refresh);
    window.addEventListener('blur',leave);
    document.addEventListener('visibilitychange',leave);
    window.addEventListener('artrealm:motion',leave);
  });
})();
