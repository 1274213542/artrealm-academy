(()=>{const photos=["assets/academy-ja.svg", "assets/logo.png", "assets/piano.jpg", "assets/strings.jpg", "assets/crew.jpg", "assets/soundstage.jpg", "assets/piano.jpg", "assets/composition.jpg", "assets/crew.jpg", "assets/screen.jpg", "assets/filming.jpg", "assets/art.jpg", "assets/violin.jpg", "assets/campus.jpg", "assets/location.jpg", "assets/lesson.jpg", "assets/ensemble.jpg", "assets/print.jpg", "assets/thumb-piano.jpg", "assets/thumb-composition.jpg", "assets/thumb-strings.jpg", "assets/strings.jpg", "assets/soundstage.jpg", "assets/thumb-set.jpg", "assets/thumb-art.jpg", "assets/thumb-production.jpg", "assets/thumb-print.jpg", "assets/thumb-studio.jpg", "assets/set.jpg", "assets/production.jpg", "assets/studio.jpg", "assets/wechat.png"];window.shotOf=n=>photos[n]})();
;(()=>{
const q=(s,p=document)=>p.querySelector(s),qa=(s,p=document)=>Array.from(p.querySelectorAll(s))
const port=q('.port'), fields=[[["音乐表演系", "音楽表現", "assets/violin.jpg", "结合音域、演奏习惯和擅长的作品选择曲目。通过分段练习、整曲演奏与模拟考试，逐步调整音色、节奏和舞台表现。", "音域や奏法、得意な作品に合わせて選曲します。部分練習から通し演奏、模擬試験へと進み、音色やリズム、ステージでの表現を磨きます。", "performance"], ["音乐创作系", "音楽創作", "assets/composition.jpg", "以学生自己的乐谱与录音为起点，讨论旋律、和声、编配与音色。试听修改前后的版本，整理能够体现个人创作思路的作品。", "自作の楽譜や音源をもとに、旋律、和声、編曲、音色を検討します。修正前後の音源を聴き比べ、制作の意図が伝わるように作品をまとめます。", "composition"], ["音乐文化·实践系", "音楽文化・実践", "assets/strings.jpg", "从感兴趣的音乐现象、教育经验或演出项目中确定研究问题。通过文献阅读和案例分析，梳理研究方法，撰写并讲解研究计划。", "音楽をめぐる現象や教育現場、公演企画から研究テーマを見つけます。文献や事例を読み、研究方法を検討し、研究計画を文章と口頭で伝える練習をします。", "culture"]], [["电影", "映画", "assets/crew.jpg", "从故事梗概和剧本入手，推敲人物、场景和镜头设计。结合拍摄练习与剪辑讨论，完成短片并整理创作说明。", "あらすじや脚本を出発点に、人物、場面、カット割りを考えます。撮影実習と編集の講評を重ね、短編と制作意図をまとめます。", "cinema"], ["媒体艺术", "メディアアート", "assets/art.jpg", "围绕创作主题尝试影像、声音、装置和交互。通过小规模实验观察观众的反应，调整展示方式，记录作品从构想到完成的过程。", "映像や音、装置、インタラクションを試し、小さな実験で鑑賞者の反応を確かめます。展示方法を調整し、構想から完成までを記録します。", "media"], ["动画", "アニメーション", "assets/screen.jpg", "用草图和分镜确定叙事节奏与画面构成。通过动态分镜和短篇练习，反复检查动作、镜头衔接与声音的配合。", "スケッチや絵コンテで物語のリズムと画面構成を考えます。ビデオコンテや短編を制作し、動きやカットのつながり、音との関係を検討します。", "animation"], ["写真", "写真", "assets/print.jpg", "从日常观察与拍摄中寻找持续关注的主题。通过选片、排序和试印，讨论单张照片之间的关系，完成系列作品与作品集。", "観察と撮影を重ね、長く向き合えるテーマを探します。写真の選定、構成、テストプリントを通して一枚ごとの関係を考え、シリーズとポートフォリオを仕上げます。", "photo"], ["声音设计", "サウンドデザイン", "assets/studio.jpg", "从现场录音、环境音采集到声音剪辑与混音，结合画面分析声音的远近、空间感和叙事作用，整理个人声音作品。", "現場録音や環境音の収録から編集、ミックスまでを学びます。映像とともに音の距離や空間、物語における役割を検討し、作品をまとめます。", "sound"]]],panels=qa('.arcPane'),home=panels.map(e=>q('.scene',e).src),choice=[0,0],less=matchMedia('(prefers-reduced-motion:reduce)'),wide=matchMedia('(min-width:840px), (min-width:570px) and (hover:hover) and (pointer:fine)'),ja=()=>document.documentElement.lang==='ja'
window.labFields=fields;
let active=-1
function switchField(i,j,animate){
 const panel=panels[i],entries=fields[i],rec=entries[j],img=q('.scene',panel),isJ=ja()
 choice[i]=j
 if(img.src!==rec[2]&&active===i){img.src=rec[2];img.getAnimations().filter(x=>x.id==='scene').forEach(x=>x.cancel())
 if(!less.matches&&animate){const a=img.animate([{opacity:.4,scale:1.05},{opacity:1,scale:1}],{duration:580,easing:'cubic-bezier(.2,.72,.2,1)'});a.id='scene'}}
 qa('.rail a',panel).forEach((b,n)=>{b.setAttribute('data-hot',n===j);b.textContent=entries[n][+isJ]})
 q('.tracks small',panel).textContent=i?'光影　Film & Media':isJ?'音創　Music':'音创　Music'
 const desc=q('.tracks p',panel);desc.textContent=rec[isJ?4:3]
 if(!less.matches&&animate){desc.getAnimations().forEach(x=>x.cancel());desc.animate([{opacity:.55,translate:'0 5px'},{opacity:1,translate:'none'}],{duration:330})}

}
function scene(i){
 const old=active;active=i;port.classList.toggle('deep',i>=0);
 panels.forEach((v,k)=>{
 let on=i===k,w=q('.window',v);v.classList.toggle('opened',on);w.inert=on;q('.tracks',v).inert=!on
 if(on){switchField(k,choice[k],true);requestAnimationFrame(()=>{if(active===k)qa('.rail a',v)[choice[k]].focus({preventScroll:true})})}
 else q('.scene',v).src=home[k]
 })
 if(old>=0&&i<0&&wide.matches)q('.window',panels[old]).focus({preventScroll:true})
}
panels.forEach((v,i)=>{

 q('.tracks',v).innerHTML='<small></small><div class="rail">'+fields[i].map(f=>'<a href="#'+f[5]+'"></a>').join('')+'</div><p aria-live="polite"></p>'
 qa('.rail a',v).forEach((b,j)=>{b.onfocus=b.onpointerenter=()=>{if(active===i&&choice[i]!==j)switchField(i,j,true)};b.onkeydown=e=>{if(!['ArrowRight','ArrowLeft'].includes(e.key))return;e.preventDefault();const all=qa('.rail a',v),n=(j+all.length+(e.key==='ArrowRight'?1:-1))%all.length;all[n].focus()}})
 switchField(i,0,false)
 setInterval(()=>{if(!document.hidden&&!less.matches&&wide.matches&&active<0&&!document.documentElement.classList.contains('lock')&&!v.matches(':hover,:focus-within')&&scrollY<innerHeight*.72)v.classList.toggle('alt')},i?9250:6710)
})
new MutationObserver(()=>panels.forEach((v,i)=>switchField(i,choice[i],false))).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
wide.addEventListener('change',()=>scene(-1))
q('.exitPortal').remove()
document.addEventListener('keydown',e=>{if(!e.defaultPrevented&&e.key==='Escape'&&active>=0&&!q('#detail').open&&q('#drawer').hidden&&!q('.toggle[aria-expanded=true]'))scene(-1)})
window.guideMap=(panel,key)=>{
 const root=q('.atlasSpread',panel);if(!root)return
 if(root.select){root.select(key);return}
 const figure=q('.accessChart',root),map=q('.neighborhood',root),zoom=q('.expandMap',root),walks=qa('.walk',root),pins=qa('.station',root)
 const connections=q('.connections',root),mark=q('.readingMark',root)
 const keys=walks.map(e=>e.dataset.stop)
 function place(){
  const a=walks[keys.indexOf(figure.dataset.selected)]
  if(a)mark.style.transform='translateY('+(a.offsetTop+a.offsetHeight*.5)+'px)'
 }
 function render(k){
  if(!keys.includes(k))k=keys[0]
  figure.dataset.selected=k
  for(const el of [...walks,...pins])el.setAttribute('aria-pressed',String(el.dataset.stop===k))
  qa('[data-from]',root).forEach(a=>a.hidden=a.dataset.from!==k)
  place()
 }
 root.select=k=>{figure.dataset.pick=keys.includes(k)?k:keys[0];render(figure.dataset.pick)}
 root.select(key)
 root.syncText=()=>{
  const big=map.classList.contains('closer')
  zoom.setAttribute('aria-label',ja()?(big?'地図を縮小':'地図を拡大'):(big?'缩小地图':'放大地图'))
  requestAnimationFrame(place)
 }
 root.syncText()
 zoom.addEventListener('click',()=>{zoom.setAttribute('aria-pressed',map.classList.toggle('closer'));root.syncText()})
 for(const group of [walks,pins])group.forEach((e,i)=>{
  e.onpointerenter=ev=>{if(ev.pointerType==='mouse')render(keys[i])}
  e.onfocus=()=>{if(e.matches(':focus-visible'))render(keys[i])}
  e.onkeydown=ev=>{
   if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(ev.key))return
   ev.preventDefault()
   const k=(i+(['ArrowDown','ArrowRight'].includes(ev.key)?1:group.length-1))%group.length
   group[k].focus();group[k].click()
  }
 })
 root.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')render(figure.dataset.pick)})
 root.addEventListener('focusout',e=>{if(!root.contains(e.relatedTarget))render(figure.dataset.pick)})
 const ro=new ResizeObserver(place)
 ro.observe(connections)
 const stop=new MutationObserver(()=>{if(!root.isConnected){ro.disconnect();stop.disconnect()}})
 stop.observe(panel,{childList:true})
 requestAnimationFrame(()=>{place();requestAnimationFrame(()=>root.classList.add('settled'))})
}

})()


;
/* Codex · 2026-12-20 */
(() => {
  'use strict';
  const one = s => document.querySelector(s);
  const all = s => Array.from(document.querySelectorAll(s));
  const location=window.labLocation={hash:window.location.hash.startsWith('#ja/')?'#ja/home':'#home',search:''};
  const history={state:null,replaceState(s,t,u){this.state=s;if(u)location.hash=u},pushState(s,t,u){this.replaceState(s,t,u)}};
  const menu = one('.menuButton'), drawer = one('#drawer'), topBar = one('header');
  const modal = one('#detail'), sheet = one('#sheet'), close = one('#close');
  const toTop = one('.pagetop');
  const touchLayout = matchMedia('(max-width:839px), (pointer:coarse)');
  const phoneFields = matchMedia('(max-width:839px), (max-height:540px) and (pointer:coarse)');
  const summary = one('#results');const fullRecords=Array.from(summary.querySelectorAll('.school'));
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
    const span=Math.min(inPage?168:305,innerHeight*(inPage?.206:.355));
    const t=photograph && drawer.hidden ? Math.min(1,y/span) : 1;
    const amount=t*t*(3-2*t);
    const alpha=amount.toFixed(3);
    const visible=!inPage && (innerWidth>=850?y>460:y+innerHeight-84>one('#pathways').getBoundingClientRect().bottom+scrollY) && y+innerHeight<document.documentElement.scrollHeight-120 && drawer.hidden;
    if(alpha!==lastTone){
      lastTone=alpha;
      glass.style.setProperty('--veil',alpha);
      const mixing=Math.max(0, Math.min(1,(amount-.252)/.155));
      const mist=.135*amount+.705*mixing*mixing*(3-2*mixing)+.16*Math.sqrt(amount);
      glass.style.setProperty('--mist',mist.toFixed(3));
      topBar.classList.toggle('paper', amount>=(inPage?.46:.345));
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
    sheet.querySelector('.atlasSpread')?.syncText?.();
    const directions = sheet.querySelector('.mapOpen');
    if (directions) directions.setAttribute('aria-label', directions.textContent.trim() + ' · Google Maps');
    close.setAttribute('aria-label',window.studyBack?.()||say('返回首页','ホームへ戻る'));
    toTop.setAttribute('aria-label', say('回到顶部','ページ上部へ'));
    all('.tabs').forEach(el=>el.setAttribute('aria-label', say('按学习阶段筛选','課程を選ぶ')));
    one('.map-pin').setAttribute('aria-label', say('校舍与交通','アクセス'));
  }
  function translate(scope) {
    scope.querySelectorAll('[data-zh]').forEach(el => { el.textContent = el.dataset[lang];

if(el.matches('.passage')){
 const chunks=el.textContent.match(/[^。]+。?/g)||[];
 el.replaceChildren(...chunks.map(t=>{
  const line=document.createElement('span');line.className='sentence'
  const pieces=t.split(/(音乐与映像|音乐表演|东京池袋|媒体艺术|声音设计|日本艺术大学|大学院|电影|动画|写真|为报考|提供|及大学院|升学指导|音楽・映像分野|サウンドデザイン|芸術大学|アニメーション|映画|メディアアート|ための塾です)/g)
  line.replaceChildren(...pieces.map((b,j)=>{if(j%2===0)return b;let item=document.createElement('span');item.className='wordpart';item.textContent=b;return item}))
  return line
 }))
} });
  }
  function language(next) {
    lang = next;
    document.documentElement.lang = say('zh-CN', 'ja');
    document.title = say('艺之境学苑｜日本音乐与映像升学指导','藝之境学苑｜音楽・映像分野の進学指導');
    one('meta[name=description]').content = one('#about>p').dataset[lang];
    translate(document);window.rebuildInk?.();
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
    window.labShow?.(keep);
  }
  for (const group of all('.l-header .dropdown')) {
    const toggle = group.querySelector('.toggle');
    group.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'mouse' || !fine.matches) return;
      clearTimeout(leaveTimer);
      if (toggle.getAttribute('aria-expanded') === 'true') return;
      if(!drawer.hidden && group.classList.contains('branch'))navigation(false);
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
    if (open) {drawer.scrollTop = 0;window.labShow?.();}
    one('main').inert = homeFooter.inert = toTop.inert = open;
    sheet.inert = open;
    modal.classList.toggle('hasMenu',open);
    if(open)menu.focus({preventScroll:true});
    labels();
    sync();
  }
  function hide(restore) {
    if (modal.open || modal.contains(topBar)) {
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
  let launchStop=route()==='access' && ['higashi','zoom'].includes(option.get('entry'))?option.get('entry'):null;
  const topics = {
    general:['课程咨询','授業について'],
    music:['音乐课程咨询','音楽コースについて'], film:['映像课程咨询','映像コースについて'],
    visit:['来访预约','校舎見学の予約'], partners:['机构合作','法人・学校連携について']
  };
  function subjectFor(branch){
    if (['film','cinema','media','animation','photo','sound'].includes(branch)) return 'film';
    if (branch==='access') return 'visit';
    return branch==='partners'?'partners':'music';
  }
  window.routeChoose=chooseSubject;
  function chooseSubject(topic){
    const contact=sheet.querySelector('.consult');
    if (!contact) return;
    const key=Object.prototype.hasOwnProperty.call(topics,topic)?topic:'music';
    for(const radio of contact.querySelectorAll('input[name=topic]'))radio.checked=radio.value===key;
    contact.dataset.topic=key;
    const text=say(...topics[key]);
    contact.querySelector('.mailSubject').textContent=text;
    contact.querySelector('.compose').href='mailto:artrealm.team@gmail.com?subject='+encodeURIComponent(text);
  }
  function station(key){
    if(!sheet.querySelector('.location'))return;
    sheet.querySelectorAll('[data-stop]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.stop===key)));
    sheet.querySelectorAll('[data-from]').forEach(link=>link.hidden=link.dataset.from!==key);
    sheet.querySelector('.accessChart').dataset.selected=key; window.guideMap(sheet,key);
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
            station:sheet.querySelector('.accessChart')?.dataset.pick, enlarged:sheet.querySelector('.neighborhood')?.classList.contains('closer')};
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
    if(!drawer.hidden){navigation(false);return}if(window.studyReturn?.(route()))return;

    const depth=history.state?.depth||0;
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
      window.studyInit?.(id);
      attachEnd(id);
      updateAdmissionLinks(sheet);
      if (id==='admissions') {
        buildAdmissions(prior?.admission || origin?.dataset.result || 'all');
      }
      translate(sheet);
      labels();
      const previousTopic=(previous==='privacy'||previous==='contact')?carried.topic:null;
      chooseSubject(prior?.topic||previousTopic||subjectFor(previous||history.state?.from));
      station(prior?.station||(launchStop?'higashi':'ike'));if(prior?.enlarged||(!prior&&launchStop==='zoom'))sheet.querySelector('.expandMap')?.click();launchStop=null;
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
      } else if(modal.open && !e.defaultPrevented) {
        e.preventDefault();if(!e.repeat)dismiss();
      }
    }
    const list = e.target.closest('.pop');
    if (list && ['ArrowUp','ArrowDown','Home','End'].includes(e.key)) {
      e.preventDefault();
      const entries = [...list.querySelectorAll('a,button')].filter(n=>n.getClientRects().length && n.tabIndex>=0);
      const i = entries.indexOf(document.activeElement);
      const next = e.key === 'Home' ? 0 : e.key === 'End' ? entries.length-1 :
        (i + (e.key === 'ArrowDown' ? 1 : -1) + entries.length) % entries.length;
      entries[next].focus();
    }
    if (e.key === 'ArrowDown' && e.target.matches('.toggle')) {
      e.preventDefault();
      if(!drawer.hidden && e.target.closest('.branch'))navigation(false);
      fold(e.target);
      e.target.nextElementSibling.querySelector('a,button').focus();
    }
  });
  modal.addEventListener('cancel', e => {if(!e.cancelable)return;e.preventDefault();if(!drawer.hidden)navigation(false);else dismiss()});
  modal.addEventListener('close',()=>{if(!modal.open&&modal.contains(topBar)){
    history.replaceState(null,'',hash(base));hide(true);window.dropRoute?.();
  }});
  modal.addEventListener('click', e => {
    if (e.target !== modal) return;
    const r = modal.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dismiss();
  });
  close.addEventListener('click', dismiss);
  window.labCore={fold,navigation}; menu.addEventListener('click', () => navigation(drawer.hidden));
  function systemChange() {
    const mode=!prefersStill.matches ? 'full' : 'reduce';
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
      link.setAttribute('href','#admissions');
    });
  }
  function layoutChanged(){
    systemChange();
    updateAdmissionLinks(document);
  }
  if(touchLayout.addEventListener)touchLayout.addEventListener('change',layoutChanged);
  else touchLayout.addListener?.(layoutChanged);
  layoutChanged();

  function buildAdmissions(){
 const groups=sheet.querySelector('.admissionGroups');
 const bar=document.createElement('div');bar.className='orderBy';groups.before(bar);bar.setAttribute('role','group');
 bar.setAttribute('aria-label',say('合格实绩分组','合格実績の並び方'));
 const choices=[['按年度','年度別'],['学部与大学院','学部・大学院別']];
 const opts=choices.map(([zh,ja],k)=>{
    const b=document.createElement('button');b.type='button';b.dataset.zh=zh;b.dataset.ja=ja;
    b.textContent=say(zh,ja);bar.append(b);
    b.onclick=()=>sort(k);
    b.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();const peer=opts[1-k];peer.focus({preventScroll:true});peer.click()}};
    return b
 });
 const data=fullRecords.map(el=>{
    const row=el.cloneNode(true);row.removeAttribute('style');row.hidden=false;
    const year=row.querySelector('.year'),level=row.querySelector('.level');
    year.className='dateDetail';return {row,year,level}
 });
 let chosen=-1;
 function sort(k){
    if(k===chosen)return;
    for(const x of data)x.row.getAnimations({subtree:true}).forEach(a=>a.cancel());
    const animate=chosen!==-1&&!still(),rects=new Map(data.map(x=>[x,x.row.getBoundingClientRect().top]));
    chosen=k;bar.dataset.which=k;opts.forEach((b,n)=>b.setAttribute('aria-pressed',n===k));
    const blocks=new Map();groups.replaceChildren();groups.dataset.order=k?'level':'year';
    for(const x of data){
       x.row.getAnimations().forEach(a=>a.cancel());
       x.year.hidden=!k;x.level.hidden=!!k;
       const key=k?x.level.textContent:x.year.dataset.zh;
       if(!blocks.has(key)){
         const col=document.createElement('section'),h=document.createElement('h3');
         if(!k){h.dataset.zh=key;h.dataset.ja=x.year.dataset.ja}
         h.textContent=k?key:say(key,x.year.dataset.ja);col.append(h);groups.append(col);
         blocks.set(key,col)
       }
       blocks.get(key).append(x.row);
    }
    if(!animate)return;
    for(const x of data){
       const off=rects.get(x)-x.row.getBoundingClientRect().top,dx=off>0?14:-14;
       if(Math.abs(off)<1)continue;
       x.row.animate([{transform:'translateY('+off+'px)',opacity:1},{transform:'translate('+dx+'px,'+(off-Math.sign(off)*12)+'px)',opacity:0,offset:.37},{transform:'translate('+dx+'px,'+Math.sign(off)*12+'px)',opacity:0,offset:.43},{transform:'none',opacity:1}],{duration:420,easing:'cubic-bezier(.32,.03,.27,1)'})
    }
    groups.querySelectorAll('h3,.level,.dateDetail').forEach(el=>{if(!el.hidden)el.animate([{opacity:0},{opacity:1}],{duration:390,easing:'ease-in-out'})})
 }
 sort(0)
}

function selectResults(value,scope) {
    const tabs = scope.querySelector('.tabs');if(!tabs)return;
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
      if(!drawer.hidden && trigger.closest('.branch'))navigation(false);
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
      window.studyMemory?.(route(),id,a);
      const deeper=modal.open && (a.closest('.majorlinks,.turn') || (panel(id) && !a.matches('.back')));
      const depth=panel(id)?(modal.open?(history.state?.depth||0)+(deeper?1:0):1):0;
      history.replaceState({from:route(),depth},'',hash(id));
    }
    visit(id,true,a);
  });
  window.studyCore={
    go(id){navigation(false);history.replaceState({},'',hash(id));visit(id,false)},
    reset(){navigation(false);hide(false);history.replaceState({},'',hash('home'));base='home';sync()},
    id:route
  };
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
  const pointer = matchMedia('(min-width:570px) and (hover:hover) and (pointer:fine)');
  if (matchMedia('(hover:none) and (pointer:coarse)').matches) return;
  const hero=find('.p-hero'), pair=find('.port'), label=find('.p-hero__copy');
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
    const pane=e.target.closest('.window')?.closest('.arcPane');
    if(!pane||pair.classList.contains('deep')||e.clientY>innerHeight-180)return clear();
    which=pane.classList.contains('mu')?disc:film;
    mouse=[e.clientX,e.clientY+0];schedule();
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
    const still=limited && (!compact || root.dataset.art==='cedar');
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
        const inset=(compact?Math.min(10,innerWidth*.023):Math.min(24,innerWidth*.017))*ease;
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
      const rate=1-Math.exp(-dt/(root.dataset.art==='cedar'?96:151));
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

;

;(() => {
  'use strict';
  const root = document.documentElement;
  const drawer = document.querySelector('#drawer');
  if (!drawer || drawer.querySelector('.lab-mobile')) return;
  const narrow = matchMedia('(max-width:860px)');
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  const majorGroups = Array.from(drawer.querySelectorAll('.drawerIn > div:not(.drawerOther)'));
  const other = drawer.querySelector('.drawerOther');
  if (!other || majorGroups.length !== 2) return;

  // The two line icons belong to the preceding local directory study.
 const navEmblem=key=>{
    const mail=`<path fill="#dee9ef" stroke="none" d="M4.2 9.3l11.8 8.6 11.8-8.6v-1H4.2z"/>
     <rect x="3.75" y="7.5" width="24.5" height="17.5" rx="1.6"/>
     <path d="M4.35 8.55 15 16.8q1 .74 2 0l10.65-8.25"/>
     <path d="m4.26 24.17 8.41-9.09m6.66 0 8.41 9.09" opacity=".62"/>`
    const partner=`<g stroke-linejoin="round">
      <path fill="#e0eaf0" d="m1.65 15 4.6-8.55 4.06 2.24-4.65 8.52Z M30.35 15l-4.6-8.55-4.06 2.24 4.65 8.52Z"/>
      <path d="M10.12 9.13h3.6l1.66.71M6 16.85l3.03 3.36 6.09 4.78c1.05.79 2.35.34 2.82-.66l.19-.53"/>
      <path d="m17.62 13.76 6.03 5.47a1.94 1.94 0 0 1-2.56 2.91l-2.83-2.34m3.18 2.67a1.96 1.96 0 0 1-3.19 1.44l-2.92-2.42"/>
      <path d="m26.17 16.8-2.47 2.37M21.76 9.12h-4.6a3.1 3.1 0 0 0-2.18.82l-4.22 4.22a3.41 3.41 0 0 0 4.95.34l1.87-1.75c1.01.63 2.43.98 3.49.94"/>
     </g>`
    return `<svg class="emblem" width="32" height="32" viewBox="0 0 32 32" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.18" stroke-linecap="round" stroke-linejoin="round">${key==='contact'?mail:partner}</svg>`
 }

  const nav = document.createElement('div');
  nav.className = 'lab-mobile';
  const mode = () => root.dataset.navlab || '1';
  nav.dataset.mode = mode();
  nav.dataset.expanded = 'false';
  function localized(node) {
    const label = document.createElement('span');
    label.dataset.zh = node.dataset.zh;
    label.dataset.ja = node.dataset.ja;
    label.textContent = root.lang === 'ja' ? label.dataset.ja : label.dataset.zh;
    return label.outerHTML;
  }
  const title = (name, en) => '<span class="dir-title">' + name + '<small lang="en">' + en + '</small></span>';
  const fieldsTitle = title(localized(document.querySelector('#departments h2[data-zh]')), 'Fields of Study');
  const detailRows = majorGroups.map((group, n) => {
    const links = [...group.querySelectorAll('a')];
    const caption = (a) => localized(a.querySelector('[data-zh]'));
    const heading = links.shift();
    return '<div class="dir-group" role="group" aria-labelledby="lab-dpt-' + n + '">' +
      '<a id="lab-dpt-' + n + '" class="dir-dept" href="' + heading.hash + '">' +
        caption(heading) + '<small lang="en">' + (n ? 'Film &amp; Media' : 'Music') + '</small></a>' +
      links.map(a => '<a href="' + a.hash + '">' + caption(a) + '</a>').join('') + '</div>';
  }).join('');
  function row(id, en, icon=false) {
    const link = other.querySelector(id === 'results' ? 'a[data-admission-link],a[href="#results"],a[href="#admissions"]' : 'a[href="#' + id + '"]');
    const flag = id === 'results' ? ' data-admission-link' : '';
    return '<a href="' + link.hash + '"' + flag + (icon ? '' : ' class="dir-row"') + '>' +
      (icon ? navEmblem(id) : '<span class="dir-thumb"></span>') +
      title(localized(link.querySelector('[data-zh]')), en) + '</a>';
  }
  nav.innerHTML = row('about','About') +
    '<button type="button" class="dir-row fold" aria-expanded="false" aria-controls="lab-fields">' +
      '<span class="dir-thumb"></span>' + fieldsTitle + '<i aria-hidden="true"></i></button>' +
    '<div id="lab-fields" inert><div class="dir-list">' +
      '<div class="dir-head"><button type="button" class="dir-back">' +
      '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
      '</button>' + fieldsTitle + '</div><div class="dir-cols">' + detailRows + '</div></div></div>' +
    row('results','Admission Results') + row('support','Student Support') + row('access','Campus &amp; Access') +
    '<div class="dir-more">' + row('contact','Contact',true) + row('partners','Partnerships',true) + '</div>';
  // Use the site's decoded images, keeping each crop independent of the animated original.
  const sources = ['.pane.music img.first', '.pane.film img.first', '#departments .music img', '#support img', '#campus img'];
  nav.querySelectorAll('.dir-thumb').forEach((thumb,n) => {
    const original = document.querySelector(sources[n]);
    if (!original) return;
    const image = new Image();
    image.alt = '';
    image.src = original.currentSrc || original.src;
    thumb.append(image);
  });
  const fold = nav.querySelector('.fold');
  const back = nav.querySelector('.dir-back');
  const fields = nav.querySelector('#lab-fields');
  const open = () => nav.dataset.expanded === 'true';
  const nested = () => nav.dataset.mode === '2';
  const focus = node => node.focus({preventScroll:true});
  let originY = 0, motion;
  function mark() {
    const id = window.labLocation.hash.replace(/^#(ja\/)?/,'');
    for (const a of nav.querySelectorAll('a')) {
      const current = a.hash.slice(1) === id || (a.hasAttribute('data-admission-link') && ['results','admissions'].includes(id)) ||
        (a.hash === '#support' && id === 'teaching');
      if (current) a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    }
    if (fields.querySelector('[aria-current]')) fold.setAttribute('aria-current','true');
    else fold.removeAttribute('aria-current');
    back.setAttribute('aria-label', root.lang === 'ja' ? 'メニューに戻る' : '返回主菜单');
  }
  function expand(show, user=true) {
    motion?.cancel();
    const drill = nested();
    if (drill && show) originY = drawer.scrollTop;
    nav.dataset.expanded = String(show);
    fold.setAttribute('aria-expanded', String(show));
    fields.inert = !show;
    if (!user) return;
    if (drill) {
      drawer.scrollTop = show ? 0 : originY;
      focus(show ? back : fold);
      if (!reduced.matches && nav.animate) {
        motion = nav.animate([{opacity:.35,transform:'translateX('+(show ? 22 : -16)+'px)'},{opacity:1,transform:'none'}],
          {duration:230,easing:'cubic-bezier(.18,.67,.21,1)'});
      }
    } else {
      if (!show) focus(fold);
      const offset = fold.getBoundingClientRect().top - drawer.getBoundingClientRect().top;
      if (offset < 0) drawer.scrollTop += offset;
    }
  }
  fold.addEventListener('click', () => expand(!open()));
  back.addEventListener('click', () => expand(false));
  nav.addEventListener('keydown', e => {
    if (e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;
    if (e.key === 'Escape' && open()) {
      e.preventDefault(); e.stopPropagation(); expand(false);
    } else if (e.key === 'ArrowLeft' && nested() && open()) {
      e.preventDefault(); expand(false);
    } else if (e.key === 'ArrowRight' && e.target === fold && !open()) {
      e.preventDefault(); expand(true);
    } else if (['ArrowUp','ArrowDown','Home','End'].includes(e.key)) {
      const list = [...nav.querySelectorAll('a,button')].filter(el => !el.closest('[inert]') && el.getClientRects().length);
      const i = list.indexOf(e.target);
      if (i < 0) return;
      const to = e.key === 'Home' ? 0 : e.key === 'End' ? list.length - 1 : i + (e.key === 'ArrowDown' ? 1 : -1);
      e.preventDefault(); list[Math.min(list.length - 1, Math.max(0,to))].focus();
    }
  });
  function reset() {
    const wasInside = nav.contains(document.activeElement);
    nav.dataset.mode = mode();
    expand(false,false);
    if (narrow.matches) {
      mark();
      if (!drawer.hidden) drawer.scrollTop = 0;
    }
    if (wasInside && !drawer.hidden) focus(narrow.matches ? fold : document.querySelector('.menuButton'));
  }
  drawer.appendChild(nav);
  reset();
  new MutationObserver(() => {
    if (narrow.matches && drawer.hidden) { expand(false,false); } else if (narrow.matches) { mark(); }
  }).observe(drawer, {attributes:true, attributeFilter:['hidden']});
  new MutationObserver(mark).observe(root, {attributes:true,attributeFilter:['lang']});
  document.addEventListener('navlabchange', () => { if (nav.dataset.mode !== mode()) reset() });
  narrow.addEventListener('change', reset);
  // The original scrollbar observes the old first child. Notify it when our fold changes height.
  if (window.ResizeObserver) new ResizeObserver(() => {
    if (narrow.matches && !drawer.hidden && matchMedia('(pointer:fine)').matches)
      drawer.dispatchEvent(new Event('scroll'));
  }).observe(nav);
})();

;(()=>{
  const $=(s,k=document)=>k.querySelector(s), all=(s,k=document)=>[...k.querySelectorAll(s)];
  const h=$('.l-header'), root=document.documentElement, drawer=$('#drawer'), bar=$('.mainnav'), menu=$('.menuButton'), core=window.labCore;
  const narrow=()=>innerWidth<=860, reduced=()=>root.dataset.motion==='reduce'||matchMedia('(prefers-reduced-motion:reduce)').matches, mode=()=>root.dataset.navlab;
  const registry=new Map(), groups=all('.branch',bar);
  const other={results:'Admissions',about:'About',support:'Student Support',access:'Access',contact:'Contact',partners:'Partnerships',privacy:'Privacy',home:'Home',admissions:'Admissions'};
  const lut=Object.fromEntries(window.labFields.flat().map(r=>[r[5],r[2]]));
  const key=a=>a.getAttribute('href').slice(1);
  function en(n){
    const id=key(n);return other[id]||$('#panel-'+id)?.content.querySelector('.cover .en')?.textContent||'';
  }
  const alt=(n,label)=>{const small=document.createElement('small');small.setAttribute('lang','en');small.textContent=label;n.append(small)};
  const norm=x=>x==='admissions'?'results':x;
  function hero(id) {return lut[id] || $('.p-topClass__bodyImg.'+id+' img')?.src || $('#panel-'+id)?.content.querySelector('.cover img')?.src}
  function make(tag,cls,into){const el=document.createElement(tag);el.className=cls;into.append(el);return el}
  const shade=make('div','labShade',h);
  shade.setAttribute('aria-hidden','true');
  let last='music', fromBtn=null;
  const paper=make('div','labPaper',h);
  paper.setAttribute('aria-hidden','true');
  function paint(pop,instant=false){
    const old=paper.getBoundingClientRect(), rect=pop.getBoundingClientRect(), parent=h.getBoundingClientRect();
    const visible=paper.classList.contains('on');
    paper.getAnimations().forEach(a=>a.cancel());
    Object.assign(paper.style,{width:rect.width+'px',height:rect.height+'px',top:(rect.top-parent.top)+'px',left:(rect.left-parent.left)+'px'});
    paper.classList.add('on');
    if(!instant&&!reduced()){
      const begin=visible?{opacity:1,width:old.width+'px',height:old.height+'px',left:(old.left-parent.left)+'px'}:
        {opacity:mode()==='2'?1:.62,height:(mode()==='2'?0:rect.height*.94)+'px'};
      paper.animate([begin,{opacity:1,width:rect.width+'px',height:rect.height+'px',left:(rect.left-parent.left)+'px'}],{duration:visible?238:244,easing:'cubic-bezier(.18,.84,.22,1)'});
    }
  }
  function off(){
    if(!paper.classList.contains('on'))return;
    paper.getAnimations().forEach(a=>a.cancel());
    paper.classList.remove('on');
    if(!reduced())paper.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-5px)'}],{duration:127,easing:'ease-out'});
  }
  for(const branch of groups){
    const trigger=$('.toggle',branch), pop=$('.pop',branch), group=pop.id.slice(5);
    const links=all('a',pop), main=make('div','labMain',pop);
    const title=make('small','labCaption',main);
    title.lang='en';title.textContent={music:'Music',film:'Film & Media',results:'Admissions'}[group];
    const list=make('div','labList',main);
    const marker=make('i','labMarker',list);marker.setAttribute('aria-hidden','true');
    let current;
    links.forEach((a,i)=>{
      list.append(a);
      const groupName=group==='results'?['All','Undergraduate','Graduate'][i]:en(a);
      alt(a,groupName);
      a.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')mark(a,true)});
      a.addEventListener('focus',()=>mark(a,true));
    });
    const preview=group!=='results'?make('a','labPhoto',pop):null;
    if(preview){preview.tabIndex=-1;preview.setAttribute('aria-hidden','true');}
    const paths=group==='results'?[
      ['Fields of Study',['music','film']],['Student Support',['support','contact']]
    ]:[
      ['Admissions',['results','support']],['Visit',['access','contact']]
    ];
    for(const [cap,ids] of paths) {
      const col=make('div','labAside',pop);
      const t=make('small','labCaption',col);t.lang='en';t.textContent=cap;
      for(const id of ids){
        const real=$('.drawerIn a[href="#'+id+'"]',drawer)||$('.drawerIn a[href="#admissions"]',drawer);
        const link=make('a','',col);link.href=real.getAttribute('href');
        link.append($('[data-zh]',real).cloneNode(true));if(id==='results')link.dataset.admissionLink='';
      }
    }
    function mark(a,animate=false){
      const prev=current;
      current=a;
      links.forEach(x=>x.classList.toggle('lit',x===a));
      marker.style.transition=animate?'':'none';marker.style.transform='translateY('+a.offsetTop+'px)';marker.style.height=a.offsetHeight+'px';
      if(!animate){void marker.offsetHeight;marker.style.transition=''}
      if(!preview||mode()!=='3')return;
      const id=key(a);
      if(preview.dataset.id!==id) {
        preview.dataset.id=id;
        preview.setAttribute('href','#'+id);
        const img=new Image();img.alt='';img.src=hero(id);img.draggable=false;
        preview.replaceChildren(img);
        if(!reduced()&&animate&&prev!==a)preview.animate([{opacity:.63,transform:'translateY(2px)'},{opacity:1,transform:'none'}],{duration:235,easing:'ease-out'});
      }
    }
    function place(reset=false){
      if(pop.hidden||narrow())return;
      const rect=trigger.getBoundingClientRect();
      pop.style.setProperty('--offset',Math.round(Math.max(16,Math.min(rect.left-(mode()==='3'?32:27),document.documentElement.clientWidth-pop.offsetWidth-18)))+'px');
      mark(reset?links.find(x=>key(x)===window.labLocation.hash.replace(/^#(ja\/)?/,''))||links[0]:current||links[0]);
    }
    registry.set(trigger,{group,pop,place,links,select:mark});
  }
  for(const a of all('.wrap a',drawer)){
    const id=key(a);alt(a,en(a));
    if(id==='film'||id==='music'){
      const crop=make('span','labCrop',a);
      const img=make('img','',crop);img.src=hero(id);img.alt='';
    }
  }
  function layout(){registry.forEach(r=>{r.place();if(!r.pop.hidden)paint(r.pop,true)})}
  window.labShow=(btn)=>{
    const item=registry.get(btn),fresh=fromBtn!==btn;
    h.classList.toggle('labOpen',!!item);
    if(item){
      last=item.group; item.place(fresh);
      if(fresh) {
        item.pop.getAnimations({subtree:true}).forEach(a=>a.cancel());
        paint(item.pop);
        if(!reduced()){
          const fromOther=registry.has(fromBtn);
          const ease='cubic-bezier(.22,.71,.18,1)';
          const time=mode()==='2'?280:223;
          [...item.pop.children].forEach((c,i)=>c.animate([
            {opacity:0,transform:'translateY(-4px)'},{opacity:1,transform:'none'}
          ],{duration:time,delay:(fromOther?60:38)+i*19,fill:'backwards',easing:ease}));
        }
      }
    }else off();
    fromBtn=btn;
  };
  for(const a of all('.lab-mobile .dir-dept')){
    const pic=make('span','labStrip',a);
    const im=make('img','',pic);im.src=hero(key(a));im.alt='';
    a.prepend(pic);
  }
  all('.stillPair .touchLink').forEach((link,i)=>alt(link,i?'Film & Media':'Music'));
  const obs=new MutationObserver(layout);
  obs.observe(root,{attributes:true,attributeFilter:['lang']});
  addEventListener('resize',layout);
  document.fonts.ready.then(layout);
  const activeMenu=()=> !drawer.hidden?'drawer':registry.get(fromBtn)?.group||'closed';
  function pick(which,withFocus=false){
    if(which==='closed'){ core.navigation(false);return }
    if(narrow()||which==='drawer'){
      if(drawer.hidden)core.navigation(true);
      if(which==='drawer'&&narrow()&&$('.lab-mobile .fold').getAttribute('aria-expanded')==='true')$('.lab-mobile .fold').click();
      const fold=$('.lab-mobile .fold');
      if(narrow()&&which==='fields'&&fold.getAttribute('aria-expanded')==='false')fold.click();
      return;
    }
    if(!drawer.hidden)core.navigation(false);
    const btn=$('[aria-controls="drop-'+which+'"]',bar);
    if(btn){
      if(withFocus)btn.focus({preventScroll:true});
      core.fold(btn);
    }
  }
  window.navStudy={
    current:activeMenu,
    run(n,which){
      const prev=activeMenu(), oldMode=mode();
      const opened=$('.lab-mobile .fold')?.getAttribute('aria-expanded')==='true';
      const pinned=registry.get(fromBtn)?.links.findIndex(x=>x.classList.contains('lit'));
      if(oldMode!==n){
        core.fold();
        root.dataset.navlab=n;
        document.dispatchEvent(new Event('navlabchange'));
      }
      if(!which)which=narrow()?(opened?'fields':'drawer'):last;
      pick(which);
      if(pinned>0&&prev===which&&registry.has(fromBtn)){
        const r=registry.get(fromBtn);r.select(r.links[pinned]);
      }
    }
  };
})();


;
;(()=>{
const d=document, root=d.documentElement, $=(s,p=d)=>p.querySelector(s), all=(s,p=d)=>[...p.querySelectorAll(s)], sheet=$('#sheet'), dialog=$('#detail'), paper=$('#supportPaper');
const api=window.studyCore, locale=()=>root.lang==='ja'?'ja':'zh', t=(a,b)=>locale()==='zh'?a:b, move=()=>!matchMedia('(prefers-reduced-motion:reduce)').matches;
const make=(p,tag,cl)=>{const el=d.createElement(tag);if(cl)el.className=cl;p?.append(el);return el};
const two=(n,zh,ja)=>{n.dataset.zh=zh;n.dataset.ja=ja;n.textContent=t(zh,ja);return n};
const text=(p,n,tag='span',cls='')=>two(make(p,tag,cls),n.dataset.zh,n.dataset.ja);
const eng=(p,s)=>{const n=make(p,'span','en');n.lang='en';n.textContent=s;return n};
const pic=(p,url)=>{const n=make(p,'img');n.alt='';n.src=url;return n};
const tmpl=id=>$('#panel-'+id).content;
const reveal=(node,dist=5)=>{if(!move())return;node.getAnimations().forEach(a=>a.cancel());node.animate([{opacity:.27,transform:'translateY('+dist+'px)'},{opacity:1,transform:'none'}],{duration:320,easing:'cubic-bezier(.2,.72,.2,1)'})};
const rows=window.labFields.map(g=>g.map(x=>x[5]));
const records=Object.fromEntries(window.labFields.flat().map(x=>{
 const id=x[5], p=tmpl(id);return [id,{id,zh:x[0],ja:x[1],photo:x[2],en:$('.cover .en',p).textContent,subject:$('.majorIntro h3',p),copy:$('.majorIntro p',p),dept:rows[0].includes(id)?'music':'film'}]
}));
const logo=id=>$('.plate h2',tmpl(id)), arrow='<svg width="15" height="15" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 7.5 10 13l6-5.5" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const state={ids:['composition','sound'],music:'performance',film:'cinema',memory:null};
function campus(){
 const f=$('.accessChart',sheet), map=$('.neighborhood',f),cap=$('figcaption',f);
 const wrap=make(null,'div','mapSet');
 f.prepend(wrap);
 const bar=make(wrap,'div','mapMode');
 const tab=two(make(bar,'button'),'交通图','周辺地図'),photo=two(make(bar,'button'),'校舍效果图','内装イメージ');
 const picbox=make(null,'div','interior');pic(picbox,$('#campus .drift img').src);
 map.after(picbox);
 const description=two(make(f,'figcaption','roomNote'),'校舍布置效果图','校舎内装のイメージ');
 function show(on,animate=true){
   if(tab.getAttribute('aria-pressed')===String(!on))return;
   bar.dataset.picture=String(on);
   tab.setAttribute('aria-pressed',!on);photo.setAttribute('aria-pressed',on);
   map.hidden=cap.hidden=on;picbox.hidden=description.hidden=!on;
   if(animate)reveal(on?picbox:map,0);
 }
 photo.onclick=()=>show(true);tab.onclick=()=>show(false);show(false,false);
 bar.onkeydown=e=>{if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;e.preventDefault();const next=map.hidden?tab:photo;next.focus();next.click()};
 all('.walk',sheet).forEach(b=>b.addEventListener('click',()=>show(false)));
}
const support=$('#support .pairTap');support.setAttribute('aria-haspopup','dialog');support.setAttribute('aria-controls',paper.id);
const spark=make($('.pairHead',support),'span','plus');spark.setAttribute('aria-hidden','true');
const mark=make(paper,'div','paperBar'),close=make(mark,'button','paperClose');
close.innerHTML='<svg width="17" height="17" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 4l12 12M4 16 16 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
let before;
function showPaper(){
 before=scrollY;
 const old=$('.paperBody',paper);old?.remove();
 close.setAttribute('aria-label',t('关闭教务支持','閉じる'));
 const copy=make(paper,'div','paperBody'),h=make(copy,'div','heading');
 const title=text(h,logo('teaching'),'h2');title.id='paperTitle';eng(h,'Student Support');
 const grid=make(copy,'div','stories');
 all('.dialogues article',tmpl('teaching')).forEach(n=>{
  const col=make(grid,'article');pic(make(col,'figure'),$('img',n).src);text(col,$('h3',n),'h3');text(col,$('p',n),'p')
 });
 const a=two(make(copy,'a','courseGo'),'咨询与联系','お問い合わせ');a.href='#contact';a.insertAdjacentHTML('beforeend',arrow);
 a.onclick=()=>leavePaper(false);
 paper.showModal();root.classList.add('readingPaper');paper.scrollTop=0;
 close.focus({preventScroll:true});
 if(move())paper.animate([{opacity:0,transform:'translateY(14px) scale(.985)'},{opacity:1,transform:'none'}],{duration:300,easing:'cubic-bezier(.15,.78,.2,1)'})
}
function leavePaper(restore=true){
 paper.close();root.classList.remove('readingPaper');
 if(restore){support.focus({preventScroll:true});window.scrollTo({top:before,behavior:'instant'})}
}
support.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey)return;e.preventDefault();e.stopPropagation();window.labCore.fold();showPaper()});
close.onclick=()=>leavePaper();paper.addEventListener('cancel',e=>{e.preventDefault();leavePaper()});
paper.addEventListener('click',e=>{if(e.target===paper){const r=paper.getBoundingClientRect();if(e.clientX<r.x||e.clientX>r.right||e.clientY<r.y||e.clientY>r.bottom)leavePaper()}});

const path=[];window.dropRoute=()=>path.length=0;
function intro(){
 const block=$('.schoolIntro',sheet);
 const lead=$('.introText',block);
 two(make(lead,'p'),'艺之境学苑是位于东京池袋的艺术升学私塾，为报考日本艺术大学及大学院的学生提供音乐与映像方向的指导。','藝之境学苑は、東京・池袋にある芸術系の進学塾です。日本の大学・大学院で音楽や映像を学びたい方を対象に、受験指導を行っています。');
 const gallery=make(block,'section','academyGallery');
 const scene=make(gallery,'figure','originScene');
 const images=[
 [$('#campus .drift img').src,'池袋校舍布置效果图','池袋校舎の完成イメージ'],
 [$('#support .drift img').src,'作曲练习示意','作曲実習のイメージ'],
 [$('#departments .film .drift img').src,'外景拍摄示意','ロケ撮影のイメージ']];
 const controls=make(gallery,'div','viewCaptions');
 const caption=make(controls,'p');caption.setAttribute('aria-live','polite');
 const switcher=make(controls,'div','viewKeys');
 const photos=images.map(([src],i)=>{const image=pic(scene,src);image.decoding='async';return image});
 let current=0;
 const keys=images.map((row,i)=>{
    const k=make(switcher,'button');k.type='button';k.setAttribute('aria-controls','schoolScenes');k.textContent='0'+(i+1);
    k.onclick=()=>set(i);return k
 });
 scene.id='schoolScenes';
 function set(i){
   current=i;two(caption,images[i][1],images[i][2]);
   photos.forEach((image,n)=>{image.classList.toggle('inView',i===n);keys[n].setAttribute('aria-pressed',String(i===n));keys[n].setAttribute('aria-label',t(images[n][1],images[n][2]))})
 }
 set(0);
 switcher.onkeydown=e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();
   const i=({Home:0,End:2,ArrowLeft:(current+2)%3,ArrowRight:(current+1)%3})[e.key];set(i);keys[i].focus({preventScroll:true})
 };
 const year=make(block,'div','academySince');
 const address=make(year,'div','academyPlace');
 const city=make(year,'div','academyPlace');year.prepend(city);two(make(city,'h3'),'东京池袋','東京・池袋');eng(city,'Ikebukuro, Tokyo');
 two(make(address,'p'),'从入塾时的选校讨论，到课堂中的作品讲评和考前的模拟面试，专业课和教务支持贯穿备考的各个阶段。','入塾時の志望校選びから、授業での作品講評、受験直前の模擬面接まで、専門の講師と教務スタッフが学びを支えます。');

 const chapter=make(block,'section','academyNote');
 const label=make(chapter,'div','heading');
 two(make(label,'h3'),'在艺之境学习','学苑での学び');eng(label,'Learning at ArtRealm');
 const body=make(chapter,'div','academyBody');
 for(const item of [
 ['从已有的作品谈起','これまでの作品を手がかりに','入塾时，老师会听学生带来的演奏或录音，也会看已经完成的影像和创作草稿。师生一起梳理学习经历，讨论希望继续钻研的方向，再选择适合的院校。','これまでの演奏や録音、映像作品、制作途中の案をもとに、講師と一緒に学習の歩みを振り返ります。これから深めたいテーマを話し合い、志望校を検討します。'],
 ['课堂与讲评','実技と講評','两版编曲中的音色，一场戏里的镜头顺序，都可以成为讲评的起点。学生和老师一起听、一起看，讨论改动带来的差别，再安排下一步的练习与创作。','編曲を変えたときの音色の違いや、ある場面でのカットの順番を手がかりに、作品を講評します。授業では変更前後の作品を比べ、次の練習や制作について話し合います。'],
 ['从创作到升学','制作から受験へ','作品逐步成形后，学生要把创作中的选择讲清楚。老师会结合志愿院校的要求，指导作品整理、研究计划书写作和面试练习。','作品が形になってきたら、制作の過程で何を選び、なぜそうしたのかを言葉にします。志望校に応じて、作品の整理や研究計画書の作成、面接の練習を進めます。']
 ]){
    const step=make(body,'article','academyStep');
    two(make(step,'h4'),item[0],item[1]);two(make(step,'p'),item[2],item[3]);
 }
 const end=make(block,'nav','academyAccess');
 for(const [href,zh,ja]of [['#teaching','教务支持','学習サポート'],['#contact','咨询与联系','お問い合わせ']]){
 const a=two(make(end,'a','follow'),zh,ja);a.href=href}
}

window.studyInit=id=>{if(records[id]||id==='music'||id==='film')$('.turn',sheet)?.remove();if(id==='access')campus();if(id==='intro')intro()};
window.studyMemory=(from,to,a)=>{
 if(a.matches('.back')&&path.at(-1)?.from===to){path.pop();return}
 if(a.closest('#sheet .majorlinks,#sheet .schoolIntro,#sheet .otherLinks,#sheet .fieldRail,#sheet .invitation,#sheet .panel-footer')&&$('#panel-'+to)&&!(records[to]&&records[from])){
  path.push({from,to,y:dialog.scrollTop,sel:a.getAttribute('href')});
 }else if(path.length&&a.closest('#sheet .fieldRail')&&records[to]&&records[from])path[path.length-1].to=to;
 else path.length=0;
};
window.studyBack=()=>path.length?t('返回上一页','前のページへ戻る'):null;
window.studyReturn=id=>{
 const m=path.at(-1);if(!m||m.to!==id)return false;
 path.pop();api.go(m.from);
 dialog.scrollTo({top:m.y,behavior:'instant'});
 $('a[href="'+m.sel+'"]',sheet)?.focus({preventScroll:true});return true;
};
const summary=$('#results'),list=$('.school-list',summary),entries=all('.school',list),arch=$('.admissionIndex',summary);
const byLevel=['ug','grad'];
for (const level of byLevel) {
 const cluster=make(list,'section','levelGroup');
 const name=make(cluster,'h3','levelName');
 name.textContent=level==='ug'?'学部':'大学院';
 const records=entries.filter(n=>n.dataset.level===level);
 for(const card of records) cluster.append(card);
}
list.removeAttribute('aria-live');
arch.classList.add('follow');
two(arch,'查看录取专业','合格専攻を見る');
d.addEventListener('keydown',e=>{
 const b=e.target.closest('.admissions [data-filter]');if(!b)return;
 const keys=all('[data-filter]',b.closest('.tabs')),i=keys.indexOf(b);
 const j=({ArrowLeft:(i+keys.length-1)%keys.length,ArrowRight:(i+1)%keys.length,Home:0,End:keys.length-1})[e.key];
 if(j==null)return;e.preventDefault();keys[j].focus({preventScroll:true});keys[j].click()
});
const about=$('#about'),copy=$('#about>.passage'),title=$('#about h2'),link=$('#about .toIntro');
const clamp=n=>Math.min(1,Math.max(0,n)),soft=n=>n*n*(3-2*n);
let type='edge',glyphs=[],tick=0,replay=0,previous=-1;
function build(){
 link.setAttribute('aria-label',t('About · 关于艺之境','About · 学苑紹介'));
 const enabled=move()&&type!=='none'&&CSS.supports('background-clip','text')&&!matchMedia('(forced-colors: active)').matches;
 root.dataset.type=enabled?type:'none';
 previous=-1;glyphs=[];
 for(const sentence of all('.sentence',copy)){
   sentence.removeAttribute('style');
   if(!enabled)continue;
   const box=sentence.getBoundingClientRect(),line=parseFloat(getComputedStyle(sentence).lineHeight);
   if(!box.width||!line)continue;
   const range=d.createRange();range.selectNodeContents(sentence);
   const count=Math.max(1,Math.round(box.height/line));
   const widths=Array(count).fill(0);
   for(const rect of range.getClientRects()){
     const row=Math.min(count-1,Math.max(0,Math.floor((rect.top+rect.height/2-box.top)/line)));
     widths[row]=Math.max(widths[row],rect.right-box.left)
   }
   const layers=[];
   for(let i=0;i<count;i++){
     const n=glyphs.length;
     glyphs.push({n,sentence,width:widths[i]||box.width,at:null});
     layers.push('linear-gradient(90deg,var(--final) calc(var(--line'+n+',-80px) - var(--feather)),var(--faded) calc(var(--line'+n+',-80px) + var(--feather)))');
   }
   sentence.style.backgroundImage=layers.join(',');
   sentence.style.backgroundPosition=widths.map((_,i)=>'0 '+(line*i).toFixed(2)+'px').join(',');
   sentence.style.backgroundSize='100% '+(line+.25).toFixed(2)+'px';
 }
 paint()
}
function range(){
 const c=copy.getBoundingClientRect(),H=innerHeight;
 const finish=Math.max(.16*H,Math.min(H*.43,H*.85-c.height));
 return {c,start:H*.90,finish}
}
function paint(){
 tick=0;if(window.paintAir?.())return;
 if(!glyphs.length)return;
 const {c,start,finish}=range();
 const progress=clamp((start-c.top)/(start-finish)),N=glyphs.length;
 if(previous===progress)return;previous=progress;
 for(const g of glyphs){
   const feather=innerWidth>860?74:44;
   const pos=type==='ink'?soft(clamp((progress*1.42-g.n/(N+.1)*.68)/.8)):clamp(progress*N-g.n);
   const x=(pos*(g.width+2*feather)-feather).toFixed(1)+'px';
   if(x===g.at)continue;
   g.at=x;g.sentence.style.setProperty('--line'+g.n,x);if(root.dataset.art==='ink'&&glyphs[g.n+1]?.sentence!==g.sentence)g.sentence.style.setProperty('--rim',(.70*(1-pos)).toFixed(2))
 }
}
function update(){if(!tick)tick=requestAnimationFrame(paint)}
window.addEventListener('scroll',update,{passive:true});
window.addEventListener('resize',build);
window.rebuildInk=build;
new ResizeObserver(build).observe(copy);
matchMedia('(prefers-reduced-motion:reduce)').addEventListener('change',build);
d.fonts?.ready.then(build);build();

function cancel(){cancelAnimationFrame(replay);replay=0}
for(const event of ['wheel','touchstart','pointerdown','keydown'])addEventListener(event,cancel,{passive:true});
function clear(){window.stopFlow?.();cancel();if(paper.open)leavePaper(false);path.length=0;api.reset()}
function topFor(dest){
 const anchor=dest.id==='home'?null:dest.id==='pathways'?$('#support figure'):$('h2',dest)||dest;
 if(!anchor)return 0;
 const gap=dest===about?(innerWidth<=860?Math.min(innerHeight*.094,78):Math.min(innerHeight*.13,124)):(innerWidth<=860?40:68);
 return Math.max(0,anchor.getBoundingClientRect().top+scrollY-$('header.l-header').offsetHeight-gap)
}
window.studyJump=(id)=>{
 clear();
 if(id==='intro'){api.go('intro');return}
 const dest=id==='results'?$('#pathways'):$('#'+(id==='music'||id==='film'?'departments':id))||about;
 scrollTo({top:topFor(dest),behavior:'instant'});
 if(id==='film'||id==='music')$('.p-topClass__bodyItem[href="#'+id+'"]').click();paint()
};
const header=$('header.l-header'),host=$('#home'),nav=$('.mainnav'),hero=$('.port');
const homeLink=$('.mainnav > a[href="#home"]');
homeLink.remove();$('.drawerHead').hidden=true;
const mainLink=$('.jumpBio');mainLink.href='#intro';
for(const n of all('#drawer a[href="#about"]'))n.href='#intro';
const direct=$('#drop-results').closest('.dropdown');
const res=make(null,'a','toRecords');res.href='#admissions';text(res,$('.r-title h2'));
direct.replaceWith(res);
const brand=$('.l-header .brand');
function speak(){brand.setAttribute('aria-label',t('艺之境 · 返回首页','藝之境学苑 · ホーム'));for(const g of all('.directFields'))g.setAttribute('aria-label',g.dataset.part==='music'?t('音乐专业','音楽の専攻'):t('映像专业','映像の専攻'))}
for(const [i,side] of ['music','film'].entries()){
 const p=all('.arcPane')[i],a=make(p,'nav','directFields');a.dataset.part=side;
 for(const id of rows[i]){
   const x=make(a,'a');x.href='#'+id;two(x,records[id].zh,records[id].ja);
 }
 const mobile=a.cloneNode(true);$('.stillPair').append(mobile);
}
speak();new MutationObserver(speak).observe(root,{attributes:true,attributeFilter:['lang']});
const heroHeight=()=>$('#home').offsetHeight;
let pinned='full',prevState='';
header.dataset.surface='paper';
const headerContact=$('.tools a[href="#contact"]',header);
const languageBox=$('.tools .language',header);
languageBox.before(headerContact);
const brief=two(make(headerContact,'span','briefContact'),'咨询','ご相談');
brief.setAttribute('aria-hidden','true');
function barState(){
 const h=header.offsetHeight,edge=host.getBoundingClientRect().bottom;
 if(edge>-100){
   const phone=$('.stillPair')?.offsetWidth;
   const fade=tag=>soft(clamp((tag.getBoundingClientRect().top-h+4)/Math.min(70,innerHeight*.086))).toFixed(2);
   const first=fade(phone?$('.pane.music .touchLink'):$('.arcPane.mu .window span'));
   const c=phone?fade($('.p-hero__copy span')):1,last=phone?fade($('.pane.film .touchLink')):1;
   host.style.setProperty('--clearFirst',first);
   host.style.setProperty('--clearCenter',c);
   host.style.setProperty('--clearSecond',last);
 }
 const t=clamp(1-(edge-h)/(Math.max(110,Math.min(innerHeight*.20,200))));
 const amount=soft(t);
 const choices=pinned==='full'?1:pinned==='quiet'?0:soft(clamp((t-.52)/.48));
 const down=amount>=.48;
 const key=[amount.toFixed(3),choices.toFixed(3),pinned].join('/');
 window.frameShift?.(edge);if(key===prevState)return;
 prevState=key;
 header.dataset.tone=down?'dark':'light';
 host.style.opacity=String(1-amount);
 header.style.setProperty('--milk',String(+((amount>=1))));
 header.style.setProperty('--visible',choices.toFixed(3));
 header.dataset.carry=choices>.08?'yes':'no';
 const visible=choices>.73;
 header.dataset.live=visible?'yes':'no';
 if(!dialog.open&&$('#drawer').hidden&&!visible&&$('.branch>.toggle[aria-expanded="true"]'))window.labCore.fold()
}
addEventListener('scroll',barState,{passive:true});addEventListener('resize',barState);barState();
window.setSpacing=style=>{
 pinned=style;root.dataset.topMode=pinned;root.dataset.vista='clean';root.dataset.spacing='open';
 $('.p-topClass__head').classList.add('heading');
 barState()
};

const same=document.querySelectorAll('.mainnav .labList a[href="#music"],.mainnav .labList a[href="#film"]');
for (const a of same) {const key=$('[data-zh]',a);if(key)two(key,a.hash==='#music'?'音创':'光影',a.hash==='#music'?'音創':'光影')}

function alignFields(){
 for(const pane of all('.stillPair .pane')){
   const list=$('.stillPair .directFields[data-part="'+(pane.matches('.music')?'music':'film')+'"]');
   pane.style.setProperty('--majors',Math.round(list.getBoundingClientRect().height)+'px');
 }
}
for(const g of all('.stillPair .directFields'))new ResizeObserver(alignFields).observe(g);
alignFields();

for (const [i,id] of ['music','film'].entries()){
 const zh=i?'映像':'音乐',ja=i?'映像':'音楽';
 for(const label of all('.mainnav button[aria-controls="drop-'+id+'"] [data-zh], #drawer a[href="#'+id+'"] [data-zh], .minorIndex a[href="#'+id+'"] [data-zh]'))two(label,zh,ja)
}
const noRepeat=new MutationObserver(()=>{
 const opened=header.classList.contains('menuOpen');
 nav.inert=opened;
 if(opened)header.getAnimations().forEach(a=>a.finish());
});
noRepeat.observe(header,{attributes:true,attributeFilter:['class']});
window.applyInk=k=>{type=k;build()};
const pairs=$('#pathways');
const external=make(null,'div','bioRoutes');
link.before(external);external.append(link);
window.setContent=val=>{
 root.dataset.layout=val;
 $('#recordStep').hidden=val==='campus';
 $('#campus').hidden=val!=='campus';

 build();
 dispatchEvent(new Event('resize'));
};
window.setContent("edge");
const cloud=make(null,'div','navCloud'),spot=make(cloud,'i');
cloud.setAttribute('aria-hidden','true');header.insertBefore(cloud,nav);
const targets=all(':scope > a,:scope > .branch > .toggle',nav);
let lastNav=null,cloudTimeout=0;
function fitCloud(){
 const n=nav.getBoundingClientRect(),k=header.getBoundingClientRect();
 cloud.hidden=!n.width;
 if(!n.width)return;
 Object.assign(cloud.style,{left:n.left-k.left+'px',top:n.top-k.top+'px',width:n.width+'px'});
 if(lastNav)lightUp(lastNav)
}
function lightUp(item){
 clearTimeout(cloudTimeout);lastNav=item;
 if(!item){spot.classList.remove('live');return}
 const r=item.getBoundingClientRect(),edge=nav.getBoundingClientRect().left;
 const first=!spot.classList.contains('live');
 if(first)spot.style.transition='none';
 spot.style.width=r.width+'px';spot.style.transform='translate3d('+(r.left-edge)+'px,0,0)';
 if(first){void spot.offsetWidth;spot.style.transition=''}
 spot.classList.add('live')
}
function cloudRest(){
 clearTimeout(cloudTimeout);cloudTimeout=setTimeout(()=>{
   const active=targets.find(n=>n.matches(':focus-visible,:hover,[aria-expanded=true]'));
   lightUp(active||null)
 },95)
}
for(const item of targets){
 item.addEventListener('pointerenter',()=>lightUp(item));
 item.addEventListener('focus',()=>lightUp(item));
 item.addEventListener('blur',cloudRest)
}
nav.addEventListener('pointerleave',cloudRest);
const stateWatch=new MutationObserver(()=>{
 if(header.classList.contains('menuOpen'))lightUp(null);
 else {fitCloud();cloudRest()}
});
stateWatch.observe(header,{attributeFilter:['class']});
stateWatch.observe(root,{attributeFilter:['lang']});
for(const x of targets)stateWatch.observe(x,{attributeFilter:['aria-expanded']});
let watchSize=new ResizeObserver(fitCloud);
[nav,header,headerContact,brand,languageBox].forEach(x=>watchSize.observe(x));
window.addEventListener('resize',fitCloud);d.fonts?.ready.then(fitCloud);
fitCloud();



let viewArt='base',mass=0,massReady=false,airAt=0,airId=0;
function frameShift(edge){
 if(viewArt!=='frame')return;
 const progress=move()?soft(clamp((host.offsetHeight-edge)/(.55*host.offsetHeight))):0;
 const unit=innerWidth<860?Math.min(9,innerWidth*.022):Math.min(26,innerWidth*.018);
 const slots=innerWidth<860?10:Math.min(26,innerWidth*.017);
 const props={'--pull':1-2*unit*progress/innerWidth,'--printRadius':progress*slots+'px','--crease':(2+slots*.81*progress)+'px','--split':(progress*5)+'px','--lensPull':1+.12*(1-progress)};
 for(const key in props)host.style.setProperty(key,props[key]);
}
window.frameShift=frameShift;
function airCancel(){cancelAnimationFrame(airId);airId=0;airAt=0;massReady=false;mass=0}
function fillAir(t){
 mass=t;
 for(const g of glyphs){
 const f=innerWidth>860?74:44;
 const p=soft(clamp(t*1.75-g.n*0.77/Math.max(1,glyphs.length-1)));
 const x=(p*(g.width+f*2)-f).toFixed(1)+'px';
 if(g.at!==x){g.sentence.style.setProperty('--line'+g.n,x);g.at=x}
 }
}
function airFrame(time){
 if(!airAt)airAt=time;
 const t=clamp((time-airAt)/1020);
 fillAir(t);
 if(t<1&&viewArt==='air'&&move())airId=requestAnimationFrame(airFrame);else airId=0
}
window.paintAir=()=>{
 if(viewArt!=='air'||!move()||!glyphs.length)return false;
 const top=copy.getBoundingClientRect().top;
 if(top>innerHeight*.98){airCancel();fillAir(0);return true}
 if(!massReady&&top<innerHeight*.86){
   massReady=true;
   airId=requestAnimationFrame(airFrame);
 }
 fillAir(mass);
 return true
};
const cards=all('#departments .p-topClass__bodyItem');
const strips=cards.map((card,k)=>{
 const title=$('.p-topClass__bodyTxt',card),box=$('.p-topClass__bodyImg',card);
 const pictures=window.labFields[k].map(row=>{
   const im=pic(box,row[2]);im.className='cutImage';im.decoding='async';return im;
 });
 const sub=make(title.parentElement,"span","cutCaption");sub.setAttribute("aria-hidden","true");
 let tags=[],timer,showing=false;
 function stop(){
   clearTimeout(timer);showing=false;card.classList.remove('playing');
   for(const n of [...pictures,...tags])n.classList.remove('isUp')
 }
 function split(){
   stop();tags=[];
   if(!title)return;
   const full=title.dataset[locale()];
   if(viewArt!=='cuts'){title.textContent=full;return}
   title.replaceChildren();
   full.split('、').forEach((v,i)=>{if(i)title.append('、');const word=make(title,'span','term');word.textContent=v;tags.push(word)})
 }
 function start(){
   if(viewArt!=='cuts'||showing||!move()||dialog.open||!$('#drawer').hidden)return;
   if(!title.querySelector('.term'))split();
   showing=true;card.classList.add('playing');
   let i=0;
   const revealFrame=()=>{
    sub.textContent=tags[i]?.textContent||"";
    if(document.hidden||dialog.open||!$('#drawer').hidden||!move()||i>=pictures.length){stop();return}
    pictures.forEach((x,n)=>x.classList.toggle('isUp',n===i));
    tags.forEach((x,n)=>x.classList.toggle('isUp',n===i));
    i++;timer=setTimeout(revealFrame,1410)
   };
   revealFrame()
 }
 card.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')start()});
 card.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')stop()});
 card.addEventListener('focusin',()=>{if(card.matches(':focus-visible'))start()});
 card.addEventListener('focusout',stop);card.addEventListener('click',stop);
 return {split,stop,start,card}
});
let cutObserver=null,runCuts=0;
function observeCards(){
 if(cutObserver)cutObserver.disconnect();clearTimeout(runCuts);
 if(viewArt!=='cuts'||!move())return;
 cutObserver=new IntersectionObserver(items=>{
   for(const e of items){
    const i=cards.indexOf(e.target);
    if(!e.isIntersecting||e.intersectionRatio<.22)strips[i].stop();
    else if(e.intersectionRatio>=.64&&matchMedia('(hover:none),(max-width:860px)').matches)strips[i].start()
   }
 },{threshold:[0,.22,.64]});
 for(const item of strips)cutObserver.observe(item.card)
}
new MutationObserver(()=>{if(viewArt==='cuts')requestAnimationFrame(()=>{strips.forEach(s=>s.split());observeCards()})}).observe(root,{attributes:true,attributeFilter:['lang']});

// Codex · 2026-12-28. Keep the native document, scrollbar and link coordinates.
(() => {
 const drawer = document.getElementById('drawer');
 const reduce = matchMedia('(prefers-reduced-motion: reduce)');
 const fine = matchMedia('(pointer:fine) and (hover:hover)');
 const live = () => (viewArt === 'cedar'||viewArt === 'tab') && !reduce.matches && root.dataset.motion !== 'reduce';
 const surface=()=>!drawer.hidden?null:paper.open?paper:dialog.open?dialog:document.body.classList.contains('lock')?null:window;
 const blocked=()=>!live()||document.hidden||surface()!==window;
 let owner=window;
 const point=el=>el===window?scrollY:el.scrollTop;
 const height=el=>el===window?innerHeight:el.clientHeight;
 const maxY=el=>Math.max(0,(el===window?root:el).scrollHeight-height(el));
 let raf=0,remaining=0,stamp=0,last=0,aim=0,origin=0,timer=0,previousY=0;
 const settle=()=>{cancelAnimationFrame(raf);raf=0;remaining=0;clearTimeout(timer);timer=0};
 for(const name of ['touchstart','pointerdown','keydown','blur','resize','pagehide','hashchange','popstate'])window.addEventListener(name,settle,{capture:true,passive:true});
 document.addEventListener('visibilitychange',settle);
 document.addEventListener('focusin',settle,true);
 const watch=new MutationObserver(settle);
 watch.observe(drawer,{attributes:true,attributeFilter:['hidden']});
 for(const el of [dialog,paper])watch.observe(el,{attributes:true,attributeFilter:['open','data-branch']});
 function stream(t){
   if(!live()||document.hidden||surface()!==owner||Math.abs(point(owner)-previousY)>1.1){settle();return}
   const u=1-Math.min(1,Math.max(0,t-stamp)/remaining);
   const value=aim+(origin-aim)*u*u*u,done=Math.abs(aim-value)<.42||u===0;
   owner.scrollTo({top:done?aim:value,behavior:'instant'});
   previousY=point(owner);last=t;raf=done?0:requestAnimationFrame(stream)
 }
 function glide(to,duration,el=window){
   const now=performance.now();
   const prior=raf&&owner===el&&Math.abs(point(el)-previousY)<1.1;
   stamp=prior?Math.max(last,now-34):now;
   last=stamp;owner=el;
   origin=previousY=point(el);aim=to;remaining=duration;
   if(!raf)raf=requestAnimationFrame(stream)
 }
 function wheel(e){
   clearTimeout(timer);timer=0;
   const el=surface();
   if(!fine.matches||!live()||!el||document.hidden||e.defaultPrevented||!e.cancelable||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||
      Math.abs(e.deltaX)>=Math.abs(e.deltaY)||!e.deltaY||!e.target.closest||
      e.target.closest('textarea,select,input,[contenteditable],.scrollThumb,.pop,#drawer,[data-native-scroll]')){settle();return}
   if(el!==window&&!el.contains(e.target)){settle();return}
   for(let n=e.target;n&&n!==el&&n!==document.body;n=n.parentElement){
     if(n.scrollHeight>n.clientHeight+2&&/auto|scroll/.test(getComputedStyle(n).overflowY)){settle();return}
   }
   const limit=maxY(el),y=point(el);
   const delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?height(el):1);
   if((delta<0&&y<=0)||(delta>0&&y>=limit-0.5)){settle();return}
   const keep=raf&&owner===el&&Math.abs(y-previousY)<1.1&&(aim-y)*delta>0;
   const to=Math.max(0,Math.min(limit,(keep?aim:y)+delta));
   e.preventDefault();
   wheelX=e.clientX;wheelY=e.clientY;   if(!keep||aim!==to)glide(to,1000,el)
 }


 // Brake the synthetic glide as the pointer leaves the photo for the course list.
 let wheelX=null,wheelY=null;
 window.addEventListener('pointermove',e=>{
   if(!raf||wheelX==null||owner!==dialog||e.pointerType!=='mouse'||e.buttons||
      root.dataset.entry==='base'||Math.abs(e.clientX-wheelX)<24||!live())return;
   if(!['film','music'].includes(dialog.dataset.branch))return;
   const list=sheet.querySelector('.majorlinks');if(!list)return;
   const r=list.getBoundingClientRect(),x=e.clientX;
   const projected=e.clientY+(e.clientY-wheelY)*Math.min(16,Math.max(0,(r.left+r.width*.75-x)/(x-wheelX)));
   if(Math.min(e.clientY,projected)>r.bottom+18||Math.max(e.clientY,projected)<r.top-18)return;
   if(x>r.right&&x>=wheelX||x<r.left&&x<=wheelX)return;
   wheelX=null;
   const y=point(dialog),left=aim-y;
   if(Math.abs(left)>9)glide(y+Math.sign(left)*9,112,dialog)
 },{passive:true});
 // Animate only while a group enters. A click or a return always wins.
 const rows=[
   ['#about>.heading',0,30],['#about>.bioRoutes',75,25],
   ['#departments .heading',0,28],['#departments .p-topClass__bodyItem',0,40],
   ['#pathways>article',0,44],['.actions .feature',0,32]
 ];
 const nodes=new Map(), pending=new Map(), seen=new Set();
 for(const [selector,delay,distance] of rows)all(selector).forEach((el,k)=>nodes.set(el,{delay,distance,selector,k}));
 function stopLift(el){pending.get(el)?.cancel();pending.delete(el)}
 function finishAll(){for(const el of [...pending.keys()])stopLift(el)}
 function lift(el,meta){
   if (!el.animate || el.matches(':focus-within'))return;
   const small=innerWidth<=839;
   const delay=small?0:meta.delay+(meta.k===1&&meta.selector!=='#pathways>article'?86:0);
   const gap=small?Math.min(meta.distance*.68,innerHeight*.036):meta.distance;
   const a=el.animate([{translate:'0 '+gap+'px',opacity:.025},{translate:'0 0px',opacity:1}],
     {duration:small?650:860,delay,fill:'backwards',easing:'cubic-bezier(.16,1,.3,1)'});
   pending.set(el,a);a.onfinish=()=>{if(pending.get(el)===a)pending.delete(el)};
 }
 let observer,quietUntil=0,hooked=false;
 function silence(ms=110){settle();finishAll();quietUntil=performance.now()+ms}
 function observe(){
   silence(0);seen.clear();
   observer?.disconnect();
   const use=live();
   if(use!==hooked){
     if(use)window.addEventListener('wheel',wheel,{passive:false});
     else window.removeEventListener('wheel',wheel);
     hooked=use
   }
   if(!use||!window.IntersectionObserver)return;
   observer=new IntersectionObserver(items=>{
     for (const x of items){
       const el=x.target,r=x.boundingClientRect;
       if(!x.isIntersecting || !r.height || !r.width)continue
       if(seen.has(el))continue;
       seen.add(el);
       if(blocked()||performance.now()<quietUntil||r.top<innerHeight*.46||el.contains(document.activeElement))continue;
       lift(el,nodes.get(el))
     }
   },{threshold:0,rootMargin:'0px 0px 11px'});
   for(const [el] of nodes){
     const r=el.getBoundingClientRect();if(r.top<innerHeight&&r.height)seen.add(el);
     observer.observe(el)
   }
 }
 function clearEntry(e){for(const el of pending.keys())if(el.contains(e.target))stopLift(el)}
 document.addEventListener('focusin',clearEntry,true);
 document.addEventListener('pointerdown',clearEntry,true);
 window.addEventListener('resize',()=>silence(180),{passive:true});
 window.addEventListener('artrealm:motion',observe);
 window.addEventListener('scroll',()=>{if(scrollY<2&&!blocked()&&seen.size)seen.clear()}, {passive:true});
 window.stopFlow=silence;
  // A separate observer for each active detail page. Initial and restored text is already visible.
 let subObserver=null,pictureRAF=0;
 const subBlocks=new Set();
 function updatePicture(){
   pictureRAF=0;
   const el=surface();if(el!==dialog||!live())return;
   const cover=sheet.querySelector('.chapterImage,.originScene');
   if(cover){
     const y=Math.min(1,dialog.scrollTop/Math.max(142,cover.offsetHeight+90));
     if(cover.classList.contains('originScene'))cover.style.setProperty('--travel',(y*6).toFixed(2)+'%');else cover.style.translate='0 '+(y*8.5).toFixed(2)+'%';
   }
 }
 function redraw(){
    if(!pictureRAF)pictureRAF=requestAnimationFrame(updatePicture)
 }
 function trackPage(){
   if(dialog.open||paper.open)settle();subObserver?.disconnect();
   for (const e of subBlocks)stopLift(e);
   subBlocks.clear();
   const el=surface();
   if(el===window||!el)return;
   if(!live()||!window.IntersectionObserver){
     for(const e of el.querySelectorAll('.chapterImage,.originScene img'))e.style.removeProperty('translate');
     return
   }
   const bounds=el.getBoundingClientRect();
   const visited=new WeakSet();
   const selects=[
   '.majorlinks>a','.leadNote','.majorIntro','.otherLinks','.fieldRail','.panel-footer','.turn',
   '.dialogues article','.serviceReach','.invitation','.admissionGroups>section','.admissionLinks',
   '.accessChart','.journey','.consult','.channels>.correspondence','.privacy','.stories article','.courseGo',
   '.academyGallery','.academySince','.academyNote>.heading','.academyStep','.academyAccess','.insideEnd .imprint','.insideEnd .directory'];
   const items=all(selects.join(','),el).filter(n=>!n.closest('#drawer,header.l-header'));
   subObserver=new IntersectionObserver(entries=>{
      let delay=0;
      for(const item of entries){
        const n=item.target,r=item.boundingClientRect;
        if(!item.isIntersecting||r.height<1||!r.width||visited.has(n))continue;
        visited.add(n);
        if(el!==surface()||!live()||r.top<bounds.top+el.clientHeight*.38||n.matches(':focus-within'))continue;
        lift(n,{delay:Math.min(delay,92),k:0,distance:n.closest('.majorlinks,.fieldRail')?28:38});
        delay+=48;
      }
   },{root:el,rootMargin:'0px 0px 7px 0px'});
   for(const n of items){
     if(items.some(e=>e!==n&&e.contains(n)))continue;
     const rect=n.getBoundingClientRect();
     if(rect.top<bounds.bottom&&rect.height)visited.add(n);
     subBlocks.add(n);subObserver.observe(n)
   }
   redraw()
 }
 let pendingPage=0;
 function bindNext(){cancelAnimationFrame(pendingPage);pendingPage=requestAnimationFrame(trackPage)}
 const monitor=new MutationObserver(bindNext);
 monitor.observe(dialog,{attributes:true,attributeFilter:['open','data-branch']});
 monitor.observe(paper,{attributes:true,attributeFilter:['open']});
 monitor.observe(sheet,{childList:true});
 dialog.addEventListener('scroll',redraw,{passive:true});
 addEventListener('resize',bindNext);
 addEventListener('artrealm:motion',bindNext);
 window.refreshFlow=()=>{observe();bindNext()};


})();


window.setArt=key=>{
 viewArt=key;root.dataset.art=key;
 airCancel();cancel();
 strips.forEach(s=>s.split());observeCards();frameShift(host.getBoundingClientRect().bottom);
 window.applyInk(key==='native'?'none':'edge');window.refreshFlow();
};
window.addEventListener('keydown',e=>{if(e.key==='Escape'){clearTimeout(runCuts);strips.forEach(z=>z.stop())}});
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',()=>window.setArt(viewArt));
document.addEventListener('visibilitychange',()=>{if(document.hidden)strips.forEach(s=>s.stop())});


})();
;

/* Codex · 2026-12-28 */
(()=>{
 const d=document,root=d.documentElement;
 if(root.dataset.cut!=='fresh')return;
 const one=(s,c=d)=>c.querySelector(s),all=(s,c=d)=>Array.from(c.querySelectorAll(s));
 const motion=()=>!matchMedia('(prefers-reduced-motion:reduce)').matches&&!matchMedia('(forced-colors:active)').matches;
 const clamp=n=>Math.min(1,Math.max(0,n)),ease=n=>n*n*(3-2*n);
 const reading=one('.reading'),text=one('#about .passage'),home=one('#home');
 let bits=[],mark=null,scheduled=0,prev=-100;
 function resetLetters(){
    bits=[];prev=-100;mark=text.firstElementChild;
    for(const [n,s] of all('.sentence',text).entries()){
      const str=s.textContent;
      s.replaceChildren();
      const words=str.split(/(东京池袋|東京・池袋|音乐与映像|音楽・映像|音创|光影|音創|日本艺术大学|大学院|メディアアート|升学指导|音乐表演|声音设计|サウンドデザイン|媒体艺术|アニメーション)/g);
      s.setAttribute('aria-label',str);
      for(let [i,v] of words.entries()){
       const part=i%2===0?s:s.appendChild(d.createElement('span'));if(part!==s)part.className='wordpart';
       const key=/^(东京池袋|東京・池袋|音乐与映像|音楽・映像|音创|光影|音創)$/.test(v);
       for(let char of v){let el=d.createElement('span');el.textContent=char;el.className='inkSpot';part.appendChild(el);bits.push({el,key,n})}
      }
    }
 }
 function render(){
   scheduled=0;const mobile=innerWidth<=860;
   if(mark!==text.firstElementChild)resetLetters();
   const H=innerHeight, b=text.getBoundingClientRect();
   const end=Math.max(110,Math.min(.40*H,.87*H-b.height));
   const active=motion(),t=active?clamp((H*.89-b.top)/(H*.89-end)):1;
   const lip=active?ease(clamp(scrollY/(H*.4)))*(mobile?40:72):0;
   if(!reading._lip||Math.abs(lip-reading._lip)>.11||lip===0){reading.style.setProperty('--lip',lip.toFixed(1)+'px');reading._lip=lip;home.style.setProperty('--liftText',(lip*.86).toFixed(2)+'px')}
   if(prev!==t){
     prev=t;
     bits.forEach(({el,key,n},i)=>{
       const phase=ease(clamp((t*1.24-i/bits.length)/.24));
       const weight=phase+(key ? .58 : 0)*(1-phase);
       const light=key?[121,149,170]:[150,166,177],dark=n?[48,60,67]:[25,33,38];
       let color='rgb('+light.map((v,j)=>Math.round(v+(dark[j]-v)*weight)).join(',')+')';
       if(color!==el._ink){el.style.color=color;el._ink=color}
     });
   }
 }
 function queue(){if(!scheduled)scheduled=requestAnimationFrame(render)}
 new MutationObserver(queue).observe(text,{childList:true});
 new ResizeObserver(queue).observe(text);
 addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);
 matchMedia('(prefers-reduced-motion:reduce)').addEventListener('change',queue);
 window.accentInk=render;render();
 for(const [i,a] of all('#departments a.p-topClass__bodyItem').entries()){
   const frame=one('.p-topClass__bodyImg',a);
   const img=new Image();img.alt='';img.src=window.shotOf(i?22:15);img.className='shutter';frame.appendChild(img);
   a.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')a.classList.add('expose')});
   a.addEventListener('pointerleave',()=>a.classList.remove('expose'));
   a.addEventListener('focus',()=>{if(a.matches(':focus-visible'))a.classList.add('expose')});
   a.addEventListener('blur',()=>a.classList.remove('expose'));
   a.addEventListener('click',()=>a.classList.remove('expose'));
   const obs=new IntersectionObserver(entries=>{if(matchMedia('(hover:none)').matches&&motion())a.classList.toggle('expose',entries[0].isIntersecting)},{rootMargin:'-22% 0px -21% 0px',threshold:.6});obs.observe(a)
 }
 const last={music:0,film:0};
 function index(id){
   const main=one('#sheet .chapter.primary');if(!main)return;
   main.classList.add('folioNav');
   const plate=one('.cover .plate',main),head=one('.leadNote',main),left=one('.indexBody',main);
   const count=d.createElement('span');count.className='countText';
   const total=all('.majorlinks a',main).length;
   count.dataset.zh=total+' 个专业';count.dataset.ja=total+' 専攻';count.textContent=root.lang==='ja'?count.dataset.ja:count.dataset.zh;
   plate.appendChild(count);
   const small=matchMedia('(max-width:860px)');
   const shift=()=>{if(small.matches)one('.cover',main).appendChild(plate);else head.prepend(plate)};shift();
   small.addEventListener('change',shift);const unwatch=new MutationObserver(()=>{if(!main.isConnected){small.removeEventListener('change',shift);unwatch.disconnect()}});unwatch.observe(one('#sheet'),{childList:true});
   let links=all('.majorlinks a',main);
   if(id==='film'){
     const movie=one('.majorlinks [href="#cinema"] .rowSubject',main);
     if(movie)movie.dataset.zh='导演、编剧、电影摄影与剪辑';
   }
   const frame=d.createElement('a');frame.className='folioFrame';frame.tabIndex=-1;
   const stills=links.map((a,i)=>{
      let no=d.createElement('span');no.className='folioNumber';no.setAttribute('aria-hidden','true');no.textContent=String(i+1).padStart(2,'0');a.prepend(no);
      const thumb=one('.crop img',a);thumb.src=window.labFields[id==='music'?0:1][i][2];let shot=thumb.cloneNode();shot.removeAttribute('loading');shot.removeAttribute('style');shot.alt='';frame.appendChild(shot);return shot;
   });
   const info=d.createElement('span');info.className='folioInfo';frame.appendChild(info);
   left.appendChild(frame);
   let current=-1;
   function show(i){
     if(i===current)return;
     const previous=current;current=i;last[id]=i;
     const a=links[i],caption=one('.rowTitle',a).cloneNode(true);
     links.forEach((row,k)=>row.classList.toggle('onFrame',i===k));
     stills.forEach((item,k)=>{
       item.getAnimations().forEach(x=>x.cancel());
       item.classList.toggle('active',i===k);item.classList.toggle('last',previous===k);
     });
     info.replaceChildren(caption);const numeral=d.createElement('small');
     numeral.textContent=String(i+1).padStart(2,'0')+' / '+String(links.length).padStart(2,'0');info.prepend(numeral);
     frame.setAttribute('href',a.getAttribute('href'));
     if(previous!==-1&&motion()){
       const t={duration:480,easing:'cubic-bezier(.17,.67,.19,1)'};
       stills[i].animate([{opacity:.60,clipPath:i>previous?'inset(0 0 38% 0)':'inset(38% 0 0 0)'},{opacity:1,clipPath:'inset(0% 0% 0% 0%)'}],t);
       info.animate([{opacity:.42,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],t)
     }
   }
   links.forEach((a,i)=>{
     a.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')show(i)});
     a.addEventListener('focus',()=>show(i));a.addEventListener('click',()=>show(i));
     a.addEventListener('keydown',e=>{const j=({ArrowUp:(i+links.length-1)%links.length,ArrowDown:(i+1)%links.length,Home:0,End:links.length-1})[e.key];if(j!==undefined){e.preventDefault();links[j].focus()}})
   });
   frame.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();links[current].click()});
   show(last[id]);
 }
 const earlier=window.studyInit;
 window.studyInit=function(id){earlier.apply(this,arguments);if(['music','film'].includes(id))index(id)};
})();

;(function(){
  const root=document.documentElement;
  if(root.dataset.cut!=='fresh')return;
  const oldInit=window.studyInit;
  let lastPlate=0;
  function mount(){
    const gallery=document.querySelector('#sheet .schoolIntro .academyGallery');
    if(!gallery||gallery.hasAttribute('data-plate'))return;
    const scene=gallery.querySelector('figure.originScene');
    const controls=gallery.querySelector('.viewKeys');
    const buttons=Array.from(controls.querySelectorAll('button'));
    const photos=Array.from(scene.querySelectorAll('img'));
    if(photos.length!==3||buttons.length!==3)return;
    const labels=[['校舍','校舎'],['作曲','作曲'],['拍摄','撮影']];
    const caption=gallery.querySelector('.viewCaptions p');
    // Preserve the existing live caption, source images and bilingual site translations.
    const descriptions=[
      ['池袋校舍布置效果图','池袋校舎の完成イメージ'],
      ['作曲练习示意','作曲実習のイメージ'],
      ['外景拍摄示意','ロケ撮影のイメージ']
    ];
    const setPair=(el,[zh,ja])=>{
      el.dataset.zh=zh;el.dataset.ja=ja;
      el.textContent=root.lang==='ja'?ja:zh;
    };
    let selected=0, start=null;
    const cells=photos.map((img,i)=>{
      const crop=document.createElement('span');
      crop.className='introCrop';
      img.alt='';img.draggable=false;
      crop.append(img);scene.append(crop);
      const button=buttons[i];
      button.removeAttribute('aria-label');
      setPair(button,labels[i]);
      button.onclick=()=>choose(i);
      crop.onclick=()=>choose(i);
      return crop;
    });
    function choose(n,focus=false){
      n=(n+3)%3;
      const changed=n!==selected;
      selected=lastPlate=n;
      gallery.dataset.plate=String(n);
      buttons.forEach((el,i)=>{
        el.setAttribute('aria-pressed',String(i===n));
        photos[i].classList.toggle('inView',i===n);
        cells[i].classList.toggle('expanded',i===n);
      });
      if(changed)setPair(caption,descriptions[n]);
      if(focus)buttons[n].focus({preventScroll:true});
    }
    controls.onkeydown=e=>{
      const i=buttons.indexOf(document.activeElement);
      if(i<0||e.metaKey||e.altKey||e.ctrlKey)return;
      const index=({ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:2})[e.key];
      if(index==null)return;
      e.preventDefault();choose(index,true);
    };
    const cancelClick=ev=>{ev.stopImmediatePropagation();ev.preventDefault()};
    scene.addEventListener('pointerdown',e=>{
      scene.removeEventListener('click',cancelClick,true);
      start=e.isPrimary?{id:e.pointerId,x:e.clientX,y:e.clientY}:null;
    });
    scene.addEventListener('pointercancel',()=>{start=null});
    scene.addEventListener('pointerup',e=>{
      if(!start||e.pointerId!==start.id)return;
      const dx=e.clientX-start.x,dy=e.clientY-start.y;
      start=null;
      if(Math.abs(dx)<36||Math.abs(dx)<Math.abs(dy)*1.5)return;
      choose(selected+(dx<0?1:-1));
      // A horizontal drag should not also activate the image under the finger.
      scene.addEventListener('click',cancelClick,{capture:true,once:true});
      setTimeout(()=>scene.removeEventListener('click',cancelClick,true),380);
    });
    choose(lastPlate);
  }
  window.studyInit=function(id){
    const result=oldInit.apply(this,arguments);
    if(id==='intro')mount();
    return result;
  };
  mount();
})();

/* Admissions navigation */
(() => {
  const doc = document, root = doc.documentElement;
  if (root.dataset.cut !== 'fresh') return;
  const step = doc.getElementById('recordStep'), sheet = doc.getElementById('sheet');
  const tpl = doc.getElementById('panel-admissions'), note = tpl?.content.querySelector('.specimen');
  const rows = Array.from(doc.querySelectorAll('#results .school-list .school'));
  const choices = Array.from(doc.getElementById('resultsPicker')?.content.querySelectorAll('[data-filter]') || []);
  if (!step || !sheet || !rows.length || !choices.length || !note || step.querySelector('.resEdit')) return;
  // Keep the original order of each year's list even after the home script has grouped by degree.
  const order = new Map();
  for (const row of rows) {
    const s = row.querySelector('.year').dataset.zh;
    if (!order.has(s)) order.set(s,order.size);
  }
  rows.sort((a,b) => order.get(a.querySelector('.year').dataset.zh) - order.get(b.querySelector('.year').dataset.zh));
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches || root.dataset.motion === 'reduce';
  const lang = () => root.lang.startsWith('ja') ? 'ja' : 'zh';
  const make = (type,cls,parent) => {
    const e = doc.createElement(type);
    e.className = cls;
    parent.append(e);
    return e;
  };
  const copy = (src,cls,to) => {
    const e = src.cloneNode(true);
    e.className = cls;
    if (e.dataset[lang()]) e.textContent = e.dataset[lang()];
    to.append(e);
    return e;
  };
  const localized = (el,zh,ja) => {
    el.dataset.resZh = zh; el.dataset.resJa = ja;
    el.setAttribute('aria-label',lang()==='ja'?ja:zh);
  };
  new MutationObserver(() => {
    doc.querySelectorAll('.resEdit [data-res-zh]').forEach(e => {
      e.setAttribute('aria-label',e.dataset[lang()==='ja'?'resJa':'resZh']);
    });
  }).observe(root, {attributes:true,attributeFilter:['lang']});
  let pending, selected='all';
  const mount = (container,archive,initial,focusKey) => {
    const area = make('div','resEdit '+(archive?'resBook':'resHome'),container);
    const bar = make('div','resOptions',area);
    const filters = make('div','resSelect',bar);
    filters.setAttribute('role','group');
    localized(filters,'合格实绩筛选','合格実績の絞り込み');
    let prev,next;
    const move = dir => {
      const rail = panels[current];
      const interval = rail.children[1]?.offsetLeft - rail.children[0].offsetLeft;
      if (!interval) return;
      const x = rail.scrollLeft;
      const dest = dir>0 ? (Math.floor((x+3)/interval)+1)*interval : (Math.ceil((x-3)/interval)-1)*interval;
      rail.scrollTo({left:dest,behavior:reduce()?'instant':'smooth'});
    };
    if (!archive) {
      const controls = make('div','resNav',bar);
      [prev,next] = [-1,1].map(dir => {
        const button = make('button','resNudge',controls);
        button.type='button';
        localized(button,dir>0?'下一条实绩':'上一条实绩',dir>0?'次の合格実績':'前の合格実績');
        button.innerHTML='<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none"><path d="M6 3.5 10.5 8 6 12.5" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/></svg>';
        button.addEventListener('click',()=> move(dir));
        return button;
      });
    }
    const body = make('div','resPages',area);
    const buttons=[],panels=[];
    const id = archive?'resDetail':'resMain';
    body.id=id;
    let current=-1;
    const refresh = () => {
      const rail = panels[current];
      if (archive || !rail) return;
      const atEnd=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-2;
      const which=document.activeElement;
      if ((which===prev&&rail.scrollLeft<2)||(which===next&&atEnd)){
        const link=(which===next?rail.lastElementChild:rail.firstElementChild)?.querySelector('a');
        if(link?.offsetWidth)link.focus({preventScroll:true});
      }
      prev.disabled = rail.scrollLeft < 2;
      next.disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
      next.parentElement.style.visibility = prev.disabled && next.disabled ? 'hidden' : '';
      rail.classList.toggle('resLeft',!prev.disabled);
      rail.classList.toggle('resRight',!next.disabled);
    };
    const show = (n,focus=false) => {
      if(root.dataset.entry==='keep')n=0;
      if (n<0 || n>=buttons.length || n===current) return;
      const old=current;
      const pinned=archive&&root.dataset.study==='link'&&old!==-1;
      const before=pinned?body.getBoundingClientRect().height:0;
      if(pinned)for (const a of body.getAnimations())a.cancel();
      current=n;
      const key=buttons[n].dataset.resFilter;
      if (!archive) selected=key;
      filters.style.setProperty('--res-n',n);
      buttons.forEach((b,i)=>{
        b.setAttribute('aria-pressed',String(i===n));
        b.tabIndex = i===n ? 0 : -1;
      });
      if (focus) buttons[n].focus({preventScroll:true});
      panels.forEach((pane,i) => {
        for (const a of pane.getAnimations()) a.cancel();
        pane.inert=i!==n;
        pane.setAttribute('aria-hidden',String(i!==n));
      });
      if (pinned && !reduce()){
        const end=body.getBoundingClientRect().height;
        const opts={duration:265,easing:'cubic-bezier(.22,.66,.3,1)'};
        if(Math.abs(end-before)>1)body.animate([{height:before+'px'},{height:end+'px'}],opts);
        const prior=[...panels[old].querySelectorAll('[data-item]')];
        const next=[...panels[n].querySelectorAll('[data-item]')];
        next.forEach((row,i)=>{
          row.getAnimations().forEach(o=>o.cancel());
          if(row.dataset.item!==prior[i]?.dataset.item)row.animate([{opacity:0},{opacity:1}],opts);
        });
      }else if (old!==-1 && !reduce()) {
        const dir = Math.sign(n-old),dur={duration:440,easing:'cubic-bezier(.19,.72,.26,1)'};
        panels[old].animate([{opacity:1,visibility:'visible'},{opacity:0,visibility:'visible',transform:'translateX('+(-dir*6)+'%)',offset:.46},{opacity:0}],dur);
        panels[n].animate([{opacity:0,transform:'translateX('+(dir*8)+'%)'},{opacity:0,offset:.15},{opacity:1,transform:'translateX(0)'}],dur);
      }
      refresh();
    };
    choices.forEach((choice,i)=>{
      const key=choice.dataset.filter;
      const b=make('button','resFilter',filters);
      b.type='button';
      b.dataset.resFilter=key;
      b.setAttribute('aria-controls',id);
      copy(choice.querySelector('span'),'resLabel',b);
      b.addEventListener('click',()=>show(i,true));
      b.addEventListener('keydown',e=>{
        const n=({Home:0,End:choices.length-1,ArrowLeft:(i+choices.length-1)%choices.length,ArrowRight:(i+1)%choices.length})[e.key];
        if (n==null) return;
        e.preventDefault();
        show(n,true);
      });
      buttons.push(b);
      const page=make('div','resPage',body);
      page.dataset.resGroup=key;
      page.setAttribute('role','list');
      page.addEventListener('scroll',refresh,{passive:true});
      panels.push(page);
      let grip=null;
      if (!archive) {
        page.addEventListener('dragstart',e=>e.preventDefault());
        page.addEventListener('pointerdown',e=>{
          if (e.pointerType==='mouse' && e.button===0 && page.scrollWidth>page.clientWidth+1)
            grip={x:e.clientX,offset:page.scrollLeft,id:e.pointerId,drag:false};
        });
        page.addEventListener('pointermove',e=>{
          if (!grip || grip.id!==e.pointerId || e.buttons!==1) return;
          const dx=e.clientX-grip.x;
          if (!grip.drag && Math.abs(dx)<6) return;
          if (!grip.drag) {
            page.setPointerCapture(e.pointerId);
            grip.drag=true;
            page.classList.add('resDragging');
          }
          page.scrollLeft=grip.offset-dx;
        });
        const release=e=>{
          if (!grip) return;
          const {drag,offset,x}=grip;
          grip=null;
          if (!drag) return;
          const delta=e.clientX-x;
          page.classList.remove('resDragging');
          const width=page.children[1].offsetLeft-page.children[0].offsetLeft;
          const basis=delta<0 ? Math.floor((offset+3)/width) : Math.ceil((offset-3)/width);
          const stop=Math.abs(delta)<24 ? offset : (basis-Math.sign(delta)*Math.max(1,Math.round(Math.abs(delta)/width)))*width;
          page.scrollTo({left:stop,behavior:reduce()?'instant':'smooth'});
        };
        page.addEventListener('pointerup',release);
        page.addEventListener('pointercancel',release);
        page.addEventListener('lostpointercapture',release);
      }
      rows.forEach((row,idx)=>{
        if(key!=='all' && row.dataset.level!==key) return;
        const item=make('div','resItem',page);
        item.setAttribute('role','listitem');
        const line = make(archive?'div':'a','resLine',item);
        line.dataset.item=idx;
        if (!archive) {
          line.href='#admissions';
          line.dataset.resRecord=idx;
          line.addEventListener('focus',()=>{
            const left=item.offsetLeft-page.scrollLeft;
            if (!grip && (left<0 || left+item.offsetWidth>page.clientWidth+1)) page.scrollTo({left:item.offsetLeft,behavior:'instant'});
          });
          line.addEventListener('keydown',e=>{
            if (!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)) return;
            e.preventDefault();
            const sibling=e.key==='End'?page.lastElementChild:e.key==='Home'?page.firstElementChild:e.key==='ArrowLeft'?item.previousElementSibling:item.nextElementSibling;
            sibling?.querySelector('a').focus({preventScroll:true});
          });
        } else if (focusKey===String(idx)) {
          line.classList.add('resMatch');
        }
        for (const [sel,cls] of [['.year','resYear'],['strong','resSchool'],['.level','resDegree'],['.subject','resSubject']]) {
          copy(row.querySelector(sel),cls,line);
        }
      });
    });
    show(Math.max(0,buttons.findIndex(b=>b.dataset.resFilter===initial)));
    if (!archive) {
      copy(note,'resNote',area);
      new ResizeObserver(refresh).observe(body);
    } else {
      let start;
      body.addEventListener('touchstart',e=>{
        const t=e.touches[0];
        start=e.touches.length===1?[t.clientX,t.clientY]:null;
      },{passive:true});
      body.addEventListener('touchcancel',()=>{start=null});
      body.addEventListener('touchend',e=>{
        if(!start) return;
        const t=e.changedTouches[0],dx=t.clientX-start[0],dy=t.clientY-start[1];
        if(Math.abs(dx)>40 && Math.abs(dx)>Math.abs(dy)*1.65) show(current-Math.sign(dx));
        start=null;
      },{passive:true});
    }
  };
  mount(step,false,'all');
  doc.addEventListener('click',e=>{
    const link=e.target.closest('a[href="#admissions"]');
    if (!link || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    pending={group:link.closest('#recordStep')?selected:link.dataset.result || 'all',focus:link.dataset.resRecord};
  },true);
  const detail=()=>{
    const block=sheet.querySelector('.admissions .admissionBody');
    if (!block || block.querySelector('.resBook')) return;
    const set=pending;
    pending=null;
    mount(block,true,set?.group||'all',set?.focus);
    block.classList.add('resBound');
  };
  new MutationObserver(detail).observe(sheet,{childList:true});
  detail();
})();

/* Codex · 2026-12-28 · Local study, Contact / Access */
(() => {
  const root = document.documentElement, panel = document.querySelector('#lastPanel');
  if (!panel || root.dataset.cut !== 'fresh' || root.dataset.end !== 'C' || panel.querySelector('.twin.C')) return;
  const one = s => panel.querySelector(s);
  const original = [...document.querySelectorAll('template')].map(t => t.content.querySelector('.wx .saveQR')).find(Boolean) || document.querySelector('.wx .saveQR');
  const address = one('address.A').innerHTML;
  const mail = 'artrealm.team@gmail.com';
  const say = (cn,jp) => root.lang === 'ja' ? jp : cn;
  const tr = (cn,jp) => '<span data-zh="'+cn+'" data-ja="'+jp+'">'+say(cn,jp)+'</span>';
  const svg = path => '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">'+path+'</svg>';
  const qr = svg('<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM20 14v2M14 20h2M19 19h1v1h-1z"/>');
  const copy = svg('<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M5 16H4a1 1 0 0 1-1-1V5a2 2 0 0 1 2-2h9a1 1 0 0 1 1 1v1"/>');
  const go = svg('<path d="M5 12h14M14 7l5 5-5 5"/>');
  const title = (cn,jp,en) => '<div class="leaftext"><strong>'+tr(cn,jp)+'</strong><i lang="en">'+en+'</i><span class="ashGo">'+go+'</span></div>';
  const strip = document.createElement('div');
  strip.className = 'twin C';
  strip.innerHTML =
    '<div class="ashBay ashReach"><a class="leaf contact" href="#contact">'+title('咨询与联系','お問い合わせ','Contact')+'</a>'+
    '<div class="ashChannels"><div class="ashSlot"><button type="button" class="ashWeChat" aria-expanded="false" aria-controls="ashQR">'+qr+tr('微信咨询','WeChat')+'</button>'+
    '<div id="ashQR" hidden><div class="ashQRHead">WeChat<button class="ashClose" type="button">'+svg('<path d="M6 6l12 12M6 18L18 6"/>')+'</button></div><img alt="WeChat QR" width="166" height="166">'+
    '<a class="ashSave" download="ArtRealm-WeChat.png">'+tr('保存二维码','QRコードを保存')+svg('<path d="M12 3v12m-4-4 4 4 4-4M5 16v4h14v-4"/>')+'</a></div></div>'+
    '<button type="button" class="ashCopy">'+copy+'<span>'+mail+'</span><span class="ashNotice" role="status"></span></button></div></div>'+
    '<a href="#access" class="leaf ashBay access">'+title('校舍与交通','アクセス','Access')+'<div class="ashPlace" lang="ja">'+address.replace('　ステラビル 7F','<wbr><span class="ashBuilding">ステラビル 7F</span>')+'</div></a>';
  panel.insertBefore(strip,one('.airstrip'));
  const button = one('.ashWeChat'), slot = one('.ashSlot'), paper = one('#ashQR'), close = one('.ashClose'), clip = one('.ashCopy'), save = one('.ashSave');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const label = () => {
    clip.setAttribute('aria-label',say('复制邮箱地址','メールアドレスをコピー')+' '+mail);
    clip.title = say('复制邮箱地址','メールアドレスをコピー');
    close.setAttribute('aria-label',say('关闭二维码','QRコードを閉じる'));
    one('.topArc').setAttribute('aria-label',say('返回顶部','ページ上部へ'));
  };
  new MutationObserver(label).observe(root,{attributes:true,attributeFilter:['lang']});
  label();
  const dismiss = (focus=false) => {
    if (paper.hidden) return;
    button.setAttribute('aria-expanded','false');
    paper.hidden=true;
    if (focus) button.focus({preventScroll:true});
  };
  if (original?.href) {
    save.href = original.href;
    paper.querySelector('img').src = original.href;
    button.onclick = () => {
      if (!paper.hidden) return dismiss(true);
      paper.hidden = false;
      button.setAttribute('aria-expanded','true');
      const r = button.getBoundingClientRect(), h = paper.offsetHeight+10;
      const down = r.top-h < 78 && innerHeight-r.bottom > h+8;
      paper.classList.toggle('ashDown', down);
      if (!down && r.top-h < 78) {
        window.scrollBy({top:r.top-h-88,behavior:'instant'});
      }
      if (!reduced.matches) paper.animate([{opacity:0,transform:'translateY('+(down?'-':'')+'10px)'},{opacity:1,transform:'translateY(0)'}],{duration:290,easing:'cubic-bezier(.2,.8,.24,1)'});
      close.focus({preventScroll:true});
    };
    close.onclick = () => dismiss(true);
    document.addEventListener('keydown',e=>{
      if (e.key==='Escape' && !paper.hidden) {
        e.stopPropagation(); e.preventDefault(); dismiss(true);
      }
    },true);
    for (const event of ['focusin','pointerdown','click']) document.addEventListener(event,e=>{if(!slot.contains(e.target)) dismiss()},true);
    window.addEventListener('hashchange',() => dismiss());
  } else {slot.hidden = true}
  let timer;
  clip.onclick = async () => {
    const notice = one('.ashNotice');
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(mail);
      notice.textContent = say('邮箱已复制','コピーしました');
    } catch {
      const selection = getSelection(), range = document.createRange();
      range.selectNodeContents(clip.querySelector('span'));
      selection.removeAllRanges(); selection.addRange(range);
      let ok=false;
      try {ok = document.execCommand('copy')} catch {}
      if (ok) selection.removeAllRanges();
      notice.textContent = ok ? say('邮箱已复制','コピーしました') : say('请选择复制','選択してコピー');
    }
    timer = setTimeout(()=>notice.textContent='',1950);
  };
  const brand = one('.lastBrand a'), mark = one('.lastBrand i');
  const mask = getComputedStyle(mark).backgroundImage;
  if (mask === 'none') return;
  const texture = '<svg xmlns="http://www.w3.org/2000/svg" width="70" height="18"><rect width="70" height="18" fill="#deebf4"/><g font-family="monospace" fill="#132536" font-weight="700" font-size="6"><text y="5">ARTREALM+MUSIC*FILM</text><text y="11">LENS#ARTREALM+PLAY</text><text y="17">SOUND*FILM/ACADEMY</text></g></svg>';
  brand.style.setProperty('--ashLogo',mask);
  brand.style.setProperty('--ashText','url("data:image/svg+xml,'+encodeURIComponent(texture)+'")');
  brand.classList.add('ashPrint');
  let pulse;
  panel.addEventListener('pointerdown', e=>{
    if (e.pointerType==='mouse' || reduced.matches) return;
    clearTimeout(pulse);
    brand.classList.add('ashTouch');
    pulse = setTimeout(()=>brand.classList.remove('ashTouch'),1350);
  },{passive:true});
})();

;
// Browser history and focus restoration for course and enquiry pages.
(()=>{
const mode=()=>window;
let narrow=innerWidth<=860, language=location.hash.startsWith('#ja/')?'ja':'zh', photo=false, ready=false;
const keys=['music','performance','composition','culture','film','cinema','media','animation','photo','sound','intro','admissions','contact','access','privacy','partners','teaching'];
const bases=['home','about','departments','results','footer','photos'];
const titles={home:'首页开屏',about:'首页简介',departments:'专业方向',results:'首页实绩',footer:'联络与交通',photos:'咨询与合作',performance:'音乐表演系',composition:'音乐创作系',culture:'音乐文化与实践系',cinema:'电影',media:'媒体艺术',animation:'动画',photo:'写真',sound:'声音设计',partners:'机构合作',teaching:'教务支持',privacy:'隐私说明',access:'校舍与交通'};
const menuLabel=k=>titles[k]||k;
const family=k=>['film','cinema','media','animation','photo','sound'].includes(k)?'film':['music','performance','composition','culture'].includes(k)?'music':'';
const toggleLabel=(a,b)=>language==='ja'?b:a;
const face='keep';
let reading=true,whole=!narrow;let routes=[], hDepth=0, restoreNo=0, planning=false, transiting=false, quiet=false, mounted=false, lockedUntil=0, rememberTimer=0;
const nearest=()=>routes.at(-1), detail=()=>document.querySelector('#detail'), child=(s,par=document)=>par?.querySelector(s), many=(s,par=document)=>[...par.querySelectorAll(s)];
const recognized=k=>keys.includes(k)||bases.includes(k);
const validTopic=k=>['music','film','partners','visit','general'].includes(k)?k:'general';
function nextNode(id,prev){
 const last=prev?.topic||'general';
 const topic=family(id)||(id==='access'?'visit':id==='partners'?'partners':bases.includes(id)?'general':last);
 return {id,topic,filter:id==='admissions'||id==='results'?'all':undefined,y:null};
}
function parse(){
 let seq=[];
 for(const path of location.hash.slice(1).split('/')){
  const [id,filter,rec]=path.split(':');if(!recognized(id))continue;
  const item=nextNode(id,seq.at(-1));
  if(id==='admissions'||id==='results'){if(['ug','grad'].includes(filter))item.filter=filter;if(/^[0-9]{1,3}$/.test(rec||''))item.rec=rec}
  if(id==='contact'&&filter){
    item.topic=validTopic(filter);
    item.course=family(rec)&&rec!==family(rec)?rec:seq.slice().reverse().find(q=>family(q.id))?.id;
  }
  seq.push(item)
 }
 if(!seq.length)seq=[nextNode('home')];
 if(keys.includes(seq[0].id))seq.unshift(nextNode(family(seq[0].id)?'departments':seq[0].id==='admissions'?'results':seq[0].id==='intro'?'about':'home'));
 const base=seq[0],leg=seq[1];
 if(base?.id==='results'){
   if(leg?.id==='admissions'&&leg.rec!=null){
     if(!location.hash.includes('results:'))base.filter=leg.filter;
     base.rec=leg.rec;
   }
   if(base.rec!=null)base.origin={sel:'.resHome [aria-hidden="false"] [data-res-record="'+base.rec+'"]'}
 }
 for(let i=0;i<seq.length-1;i++){
   const a=seq[i],b=seq[i+1];
   if(['film','music'].includes(a.id)&&family(b.id)===a.id)a.origin={sel:'.majorlinks a[href="#'+b.id+'"]'};
   if(family(a.id)&&b.id==='admissions')a.origin={sel:'.otherLinks a[href="#admissions"]'};
   if(a.id==='admissions'&&b.id==='contact')a.origin={sel:'.resBook .askCourse, .tools a.pill[href="#contact"]'};
 }
 return seq
}
function encode(seq){
 return seq.map(n=>n.id+((n.id==='admissions'||n.id==='results')&&(n.filter!=='all'||n.rec!=null)?':'+n.filter+(n.rec!=null?':'+n.rec:''):n.id==='contact'?':'+n.topic+(n.course&&family(n.course)&&n.course!==family(n.course)?':'+n.course:''):'')).join('/')
}
function commit(push=false){
 if(planning||!mounted||quiet||!routes.length)return;
 const key=encode(routes);
 const url='#'+(language==='ja'?'ja/':'')+key;
 if(push)hDepth++;
 const state={reading,sample:'realm-journey',steps:routes,depth:hDepth,ja:language==='ja',narrow,photo};
 try{history[push?'pushState':'replaceState'](state,'',url)}catch(e){if(push)hDepth=Math.max(0,hDepth-1)}
}
function rootK(){
 const w=mode(),doc=w.document,H=w.innerHeight,top=id=>doc.getElementById(id).getBoundingClientRect().top;
 return w.scrollY<H*.38?'home':top('lastPanel')<H*.38||Math.abs(doc.documentElement.scrollHeight-H-w.scrollY)<5?(photo?'photos':'footer'):top('pathways')<H*.39?'results':top('departments')<H*.42?'departments':'about'
}
function markFocus(el){
 if(!el||!el.tagName)return;
 const list=el.closest('#drawer,.mainnav .pop');
 if(list && el.matches('a[href^="#"]') && /^#[a-z]+$/.test(el.hash) && family(el.hash.slice(1))){
   const btn=el.closest('.dropdown')?.querySelector('button.toggle')?.getAttribute('aria-controls');
   const parent=el.closest('#drawer');
   return {sel:btn?'button[aria-controls="'+btn+'"]':'.menuButton',drawer:!!parent,group:btn,role:el.hash,drawerTop:parent?.scrollTop||0,screenY:el.getBoundingClientRect().y};
 }
 if(el.closest('#drawer'))return {sel:'.menuButton'};
 if(el.closest('.pop'))el=el.closest('.dropdown')?.querySelector('button.toggle')||el;
 if(el.id)return {sel:'#'+CSS.escape(el.id)};
 const g=el.closest('.majorlinks,.otherLinks,.tools,.mainnav,.resOptions,.fieldRail,.airstrip,.topic,.insideEnd,.twin,.stillPair,.port,.resHome,.resBook,header,#recordStep,#sheet,main');
 if(el.dataset.resRecord!=null)return {sel:'.resHome [aria-hidden="false"] [data-res-record="'+el.dataset.resRecord+'"]'};
 if(el.dataset.resFilter)return {sel:(el.closest('.resBook')?'.resBook':'.resHome')+' [data-res-filter="'+el.dataset.resFilter+'"]'};
 const loc=g?.id?'#'+g.id:g?.classList.length?'.'+g.classList[0]:'';
 if(el.hash&&/^#[\w-]+$/.test(el.hash))return {sel:loc+' a[href="'+el.hash+'"]'};
 if(el.classList.contains('menuButton'))return {sel:'.menuButton'};
 if(el.matches('button.toggle'))return {sel:'button[aria-controls="'+el.getAttribute('aria-controls')+'"]'};
}
function shot(n=nearest(),anchor=null){
 if(!n||!ready||!mounted||planning||quiet)return;
 const w=mode(),d=w.document,root=detail(),isPanel=root.open;
 if((isPanel&&root.dataset.branch!==n.id)||(!isPanel&&keys.includes(n.id)))return;
 n.y=Math.round(isPanel?root.scrollTop:w.scrollY);n.width=w.innerWidth;
 if(!isPanel){
   n.id=rootK();n.horizontal={};n.cardPositions={};for(const lane of many('.resHome [data-res-group]')){n.horizontal[lane.dataset.resGroup]=Math.round(lane.scrollLeft);n.cardPositions[lane.dataset.resGroup]=atCard(lane)}
   n.filter=child('.resHome [aria-pressed=true]')?.dataset.resFilter||'all'
 }
 if(n.id==='admissions')n.filter=child('.resBook [aria-pressed=true]')?.dataset.resFilter||n.filter;
 if(n.id==='intro')n.pic=child('#sheet .academyGallery')?.dataset.plate;
 if(n.id==='contact'||n.id==='privacy'){n.topic=validTopic(child('.consult')?.dataset.topic);n.privacy=!!child('.privacy')?.open}
 if(n.id==='access'){n.stop=child('.accessChart')?.dataset.selected;n.interior=child('.mapMode')?.dataset.picture==='true'}
 if(n.id==='music'||n.id==='film')n.hover=child('#sheet .majorlinks .onFrame')?.hash?.slice(1);
 if(anchor)n.origin=markFocus(anchor);
}
function delayed(){
 if(planning||quiet||!mounted)return;
 clearTimeout(rememberTimer);
 rememberTimer=setTimeout(()=>{if(planning||quiet)return;shot();syncMenu();commit()},120);
}
function syncMenu(){
  showType();
  const baseTitle=language==='ja'?'藝之境学苑｜音楽・映像の進学指導':'艺之境学苑｜日本音乐与映像升学指导';
  const k=nearest()?.id;
  const heading=keys.includes(k)?child('#panel-'+k)?.content.querySelector('h2')?.dataset?.[language]:null;
  const title=heading?heading+'｜'+baseTitle:baseTitle;
  if(document.title!==title)document.title=title;
}
function selection(from,to,a){
 if(!mounted||planning||quiet)return;
 if(!recognized(to))return;
 const prev=nearest(), live=prev.returnKey, returning=to==='contact'&&!!family(live)&&!!a.closest('#drawer,.tools');
 const keepMenu=face==='base'||!child('#drawer').hidden||prev.origin?.group&&child('button[aria-controls="'+prev.origin.group+'"]')?.getAttribute('aria-expanded')==='true';
 const saved=returning&&keepMenu&&prev.origin?.role?{...prev.origin}:null;
 clearTimeout(rememberTimer);shot(prev,a);
 if(saved){prev.origin=saved;prev.origin.drawerTop=child('#drawer').scrollTop}
 else if(to==='contact'&&!child('#drawer').hidden&&a.closest('#drawer,.tools')){
    prev.origin={sel:'.menuButton',ordinary:a.closest('#drawer')?'row':'top',expanded:child('.lab-mobile .fold')?.getAttribute('aria-expanded')==='true',drawerTop:child('#drawer').scrollTop}
 }
 commit();
 let n=nextNode(to,prev);
 if(to==='contact'&& !a.closest('.twin')){
   const current=returning?live:family(prev.id)?prev.id:prev.id==='admissions'?routes.slice().reverse().find(r=>family(r.id))?.id:null;
   if(current){n.topic=family(current);if(current!==n.topic)n.course=current}
 }
 restLabel();
 if(to==='admissions'){
    n.rec=a.dataset.resRecord;
    n.filter=a.dataset.result||a.closest('[data-res-group]')?.dataset.resGroup||'all'
 }
 if(to==='contact'&&a.closest('.twin'))n.topic='general';
 if(to==='contact'&&nearest().id==='access')n.topic='visit';
 if(bases.includes(to)){routes=[n];hDepth=0}
 else {routes.push(n)}
 commit(true);syncMenu();let stamp=++restoreNo;
 queueMicrotask(()=>{if(stamp===restoreNo) repopulate(n,false,stamp)});
 const w=mode();
 // A compositor may have one last scroll delta queued for the outgoing list.
 if(face!=='base'&&a.closest('.majorlinks')&&w.matchMedia('(pointer: coarse)').matches){
   const layer=detail(),eventGuard=new w.AbortController();
   const release=()=>eventGuard.abort();
   for(const e of ['touchstart','pointerdown','keydown','wheel'])w.addEventListener(e,release,{capture:true,passive:true,signal:eventGuard.signal});
   const current=()=>!eventGuard.signal.aborted && stamp===restoreNo && n===nearest() && layer.open && layer.dataset.branch===to;
   const hold=()=>{if(current()&&Math.abs(layer.scrollTop)>.5)layer.scrollTo({top:0,behavior:'instant'})};
   w.requestAnimationFrame(()=>{hold();w.requestAnimationFrame(()=>{hold();release()})})
 }

}
function animateOff(){return mode().matchMedia('(prefers-reduced-motion:reduce)').matches}
function hint(n){
 const bar=child('#sheet .resBook .resOptions');if(!bar)return;
 const k=n.topic;
 if(!['music','film'].includes(k)){child('.askCourse',bar)?.remove();return}
 let a=child('.askCourse',bar);
 if(!a){a=mode().document.createElement('a');a.href='#contact';a.className='askCourse';bar.append(a)}
 const narrow=mode().innerWidth<370;
 a.dataset.zh=k==='film'?'咨询映像'+(narrow?'':'课程'):'咨询音乐'+(narrow?'':'课程');
 a.dataset.ja=k==='film'?'映像の相談':'音楽の相談';
 a.textContent=toggleLabel(a.dataset.zh,a.dataset.ja);
}
function lineEnsure(n,focus){
 if(n?.id!=='admissions'||n.rec==null||!detail().open)return;
 const e=child('.resBook [aria-hidden=false] .resMatch');
 if(!e)return;
 const r=e.getBoundingClientRect(), head=child('header.l-header').getBoundingClientRect(),bottom=mode().innerHeight-18,top=Math.max(0,head.bottom)+16;

 if(reading){
   const bar=face==='keep'?r:child('.resBook .resSelect').getBoundingClientRect();
   const min= Math.max(0,head.bottom)+6;
   const low=Math.max(0,r.bottom-(mode().innerHeight-10));
   let delta=low || Math.min(0,r.top-min,bar.top-min);
   if (bar.top-delta<min && r.bottom-bar.top<=mode().innerHeight-10-min)delta=bar.top-min;
   if(Math.abs(delta)>.5)detail().scrollTo({top:Math.max(0,detail().scrollTop+delta),behavior:'instant'});
 } else if(r.bottom>bottom||r.top<top){
   const dest=Math.min(top+(bottom-top-r.height)*.6,bottom-r.height-3);
   detail().scrollTo({top:Math.max(0,detail().scrollTop+r.top-dest),behavior:'instant'});
 }
 if(focus){e.tabIndex=-1;e.focus({preventScroll:true})}
}
function repopulate(n,restore,stamp){
 if(!n||stamp!==restoreNo||n!==nearest())return;
 const w=mode(), doc=w.document, open=detail().open;
 if(n.id==='contact'||n.id==='privacy'){
   w.routeChoose?.(n.topic);matchSubject();
   if(n.privacy&&child('.privacy'))child('.privacy').open=true
 }
 if(n.id==='admissions'){
   const btn=child('.resBook [data-res-filter="'+n.filter+'"]');
   if(btn&&btn.getAttribute('aria-pressed')!=='true')btn.click();
   many('.resBook .resLine').forEach(e=>e.classList.toggle('resMatch',n.rec!=null&&e.dataset.item===n.rec));
   hint(n);
 }
 if(restore){
   if(n.id==='intro'&&n.pic!=null)many('#sheet .viewKeys button')[+n.pic]?.click();
   if(n.id==='access'){if(n.stop)child('.walk[data-stop="'+n.stop+'"]')?.click();if(n.interior)many('.mapMode button')[1]?.click()}
   if(!open&&n.filter){const btn=child('.resHome [data-res-filter="'+n.filter+'"]');if(btn?.getAttribute('aria-pressed')!=='true')btn?.click()}
 }
 if(face!=='base'&&restore&&n.origin?.sel?.includes('#contact')&&n.id!=='contact'&&!n.origin.ordinary)w.restoreHeader?.();
 const anchor=restore&&n.origin?.sel?many(n.origin.sel).find(t=>t.offsetWidth&&!t.closest('[inert]')):null;
 const adjust=(focus)=>{
   if(stamp!==restoreNo||n!==nearest())return;
   if(restore&&n.y!=null)(open?detail():w).scrollTo({top:n.y,behavior:'instant'});
   if(!open&&n.horizontal)for(let el of many('.resHome [data-res-group]')){
      let left=n.horizontal[el.dataset.resGroup]||0;
      if(n.cardPositions?.[el.dataset.resGroup]!=null)left=targetAt(el,n.cardPositions[el.dataset.resGroup]);
      el.scrollTo({left,behavior:'instant'})
   }
   if(anchor&&restore&&n.y==null&&!anchor.closest('header')){
     anchor.scrollIntoView({block:'center',inline:'center',behavior:'instant'});
   }
   if(focus&&anchor&&anchor.isConnected){
     anchor.focus({preventScroll:true});
     if(n.width&&n.width!==w.innerWidth&&!anchor.closest('header')){const a=anchor.getBoundingClientRect();if(a.top<75||a.bottom>w.innerHeight)anchor.scrollIntoView({block:'center',behavior:'instant'})}
   }
   if(restore && face!=='base' && open && anchor?.isConnected && anchor.closest('#sheet') && !anchor.closest('header') && doc.activeElement===anchor && n.id!=='admissions'){
     const layer=detail(),a=anchor.getBoundingClientRect(),edge=child('header.l-header').getBoundingClientRect();
     const upper=Math.max(0,edge.bottom)+9, lower=w.innerHeight-10;
     const dy=a.height>lower-upper ? (a.bottom<=upper||a.top>=lower?a.top-upper:0)
       : a.bottom>lower?a.bottom-lower:a.top<upper?a.top-upper:0;
     if(Math.abs(dy)>.75){layer.scrollTo({top:layer.scrollTop+dy,behavior:'instant'});n.y=layer.scrollTop}
   }
   if(n.id==='admissions'&&(!restore||n.y==null))lineEnsure(n,focus);
   if(focus&&restore&&n.hover&&!anchor){child('.majorlinks a[href="#'+n.hover+'"]')?.focus({preventScroll:true})}
 };
 adjust(true);
 w.requestAnimationFrame(()=>{if(stamp!==restoreNo)return;adjust(false);quiet=false;syncMenu();commit();delayed()});
}
function reopenSource(n,stamp){
 const w=mode(),or=n.origin,d=child('#drawer');
 if(!reading||stamp!==restoreNo||n!==nearest()||!d)return;
 if(or?.ordinary){
   w.requestAnimationFrame(()=>{
      if(n!==nearest()||stamp!==restoreNo)return;
      w.labCore.navigation(true);
      const k=child('#drawer .lab-mobile .fold');
      if(or.expanded&&k?.offsetWidth&&k.getAttribute('aria-expanded')!=='true')k.click();
      const tgt=or.ordinary==='row'?(face==='base'?child('#drawer .lab-mobile .dir-more a[href="#contact"]'):many('#drawer a[href="#contact"]').find(a=>a.offsetWidth&&a.offsetHeight&&!a.closest('[inert]'))):child('.tools a.pill[href="#contact"]');
      w.requestAnimationFrame(()=>{if(n!==nearest()||stamp!==restoreNo)return;d.scrollTop=or.drawerTop||0;
        if(tgt?.offsetWidth){tgt.focus({preventScroll:true});if(or.ordinary==='row')tgt.scrollIntoView({block:'nearest',behavior:'instant'})}})
   });
   return
 }
 if(!or?.role)return;
 const btn=or.group&&child('button[aria-controls="'+or.group+'"]');
 const inDrawer=or.drawer||!btn?.offsetWidth;
 const show=()=>{
   if(stamp!==restoreNo||n!==nearest())return;
   if(inDrawer){
     w.labCore.navigation(true);
     const fold=child('#drawer .lab-mobile .fold');
     if(fold?.offsetWidth&&fold.getAttribute('aria-expanded')!=='true')fold.click();
   }else w.labCore.fold(btn);
   const selector=(inDrawer?'#drawer':'#'+or.group)+' a[href="'+or.role+'"]';
   const place=()=>{
     if(stamp!==restoreNo||n!==nearest())return;
     const a=many(selector).find(e=>e.offsetWidth&&!e.closest('[inert]'));if(!a)return;
     if(inDrawer){
       d.scrollTop=or.drawerTop;
       const b=a.getBoundingClientRect(),rect=d.getBoundingClientRect();
       if(b.top<Math.max(rect.top,70)||b.bottom>rect.bottom-8)d.scrollTop+=b.top-rect.top-(rect.height-b.height)*.52;
     }
     a.focus({preventScroll:true});a.classList.add('fromMenu');
     n.returnKey=or.role.slice(1);restLabel(n.returnKey);commit();
     a.addEventListener('blur',()=>a.classList.remove('fromMenu'),{once:true});
   };
   place();w.requestAnimationFrame(()=>{if(!inDrawer||!d.hidden)place()});
 };
 w.requestAnimationFrame(show)
}
function paintRoute(pop,fromBack=pop){
 const n=nearest(),w=mode();if(!n||!w?.studyCore)return;
 if(face==='keep')for(const node of routes)if(node.filter)node.filter='all';
 planning=true;quiet=true;clearTimeout(rememberTimer);const stamp=++restoreNo;
 showType();if(w.document.documentElement.lang.slice(0,2)!==language)child('[data-language='+language+']')?.click();
 if(!pop||!keys.includes(n.id)){
   const base=routes[0];if(base.id==='footer'||base.id==='photos'){
      w.studyCore.reset();w.scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'})
   }else w.studyJump(base.id);
   if(base.y!=null)w.scrollTo({top:base.y,behavior:'instant'});
 }
 if(keys.includes(n.id)){
  w.stopFlow?.();w.studyCore.go(n.id);
  detail().classList.add('returnTrip');detail().classList.remove('freshPage')
 }
 planning=false;syncMenu();
 if(!pop&&n.id==='home'&&w.document.activeElement.matches('.language .toggle'))w.document.activeElement.blur();
 w.queueMicrotask(()=>{repopulate(n,true,stamp);if(fromBack)reopenSource(n,stamp)});
}

function atCard(lane){
 const pitch=lane.children[1]?.offsetLeft-lane.children[0]?.offsetLeft;
 if(!pitch)return 0;
 return Math.max(0,Math.min(lane.children.length-1,Math.round(lane.scrollLeft/pitch)))
}
function targetAt(lane,idx){
 return Math.max(0,Math.min(lane.scrollWidth-lane.clientWidth,(lane.children[idx]?.offsetLeft-lane.children[0]?.offsetLeft)||0))
}
let deferSlice=0;
function wakeup(){
 const w=mode();if(!w||deferSlice)return;
 deferSlice=w.requestAnimationFrame(()=>{
   deferSlice=0;
   for(const lane of many('.resHome .resPage[aria-hidden="false"]')){
    const L=lane.scrollLeft,H=L+lane.clientWidth;
    [...lane.children].forEach(it=>{
      const visible=Math.min(H,it.offsetLeft+it.offsetWidth)-Math.max(L,it.offsetLeft);
      const slice=visible<it.offsetWidth*.62?'partial':'full';
      if(it.dataset.slice!==slice)it.dataset.slice=slice
    })
   }
 })
}
function switchPace(flag){
 if(whole===flag)return;
 const lanes=many('.resHome .resPage'),old=lanes.map(atCard);whole=flag;syncMenu();
 lanes.forEach((lane,k)=>lane.scrollTo({left:targetAt(lane,old[k]),behavior:'instant'}));
 wakeup();shot();commit()
}
function setupPace(){
 const w=mode(),d=w.document;
 for (const lane of many('.resHome .resPage')){
   let ptr=null,lastTap=0;
   [...lane.children].forEach((it,k)=>it.querySelector('a').dataset.folio=String(k+1).padStart(2,'0')+' / '+String(lane.children.length).padStart(2,'0'));
   lane.addEventListener('scroll',wakeup,{passive:true});
   lane.addEventListener('pointerdown',e=>{
     const it=e.target.closest('.resItem');ptr=null;
     if(!it||!e.isPrimary||e.button!==0)return;
     const bounds=lane.getBoundingClientRect(),cell=it.getBoundingClientRect();
     const hidden=Math.max(bounds.left-cell.left,cell.right-bounds.right)>cell.width*.38;
     ptr={it,start:atCard(lane),dir:cell.left<bounds.left?-1:1,x:e.clientX,y:e.clientY,hidden,drag:false}
   },true);
   lane.addEventListener('pointermove',e=>{if(ptr&&e.buttons&&Math.hypot(e.clientX-ptr.x,e.clientY-ptr.y)>6)ptr.drag=true},true);
   lane.addEventListener('pointercancel',()=>{ptr=null},true);
   lane.addEventListener('pointerup',()=>{lastTap=Date.now()},true);
   lane.addEventListener('click',e=>{
    const p=ptr;ptr=null;
    if(!e.detail||!p||Date.now()-lastTap>950)return;
    if(!p.drag&&!p.hidden)return;
    e.preventDefault();e.stopImmediatePropagation();if(p.drag)return;
    const back=p.dir<0;
    const step=lane.children[1].offsetLeft-lane.children[0].offsetLeft;
    lane.scrollTo({left:Math.max(0,(p.start+p.dir)*step),behavior:animateOff()?'instant':'smooth'})
   },true)
 }
 d.addEventListener('click',e=>{if(e.target.closest('.resHome .resFilter'))wakeup()},true);
 d.addEventListener('keydown',e=>{if(e.target.closest('.resHome'))wakeup()},true);
 w.addEventListener('resize',wakeup);
 const group=child('.resHome .resPages');
 if(group){
  new w.ResizeObserver(wakeup).observe(group);
  new w.MutationObserver(wakeup).observe(group,{attributes:true,subtree:true,attributeFilter:['aria-hidden']})
 }
 wakeup()
}


// Codex · 2026-12-28. Only a returned menu, or a course actually opened, supplies a course.
function shortName(key){
 if(!family(key)||family(key)===key)return '';
 const item=child('#panel-'+key)?.content.querySelector('h2');
 return item?.dataset[document.documentElement.lang.slice(0,2)]||item?.textContent||'';
}
function restLabel(key=''){
 const d=document;
 const link=child('.lab-mobile .dir-more a[href="#contact"]');
 let suffix=link?.querySelector('.routeField');
 if(link&&!suffix){suffix=d.createElement('span');suffix.className='routeField';link.append(suffix)}
 if(suffix)suffix.textContent=shortName(key);
 for(const a of many('#lab-fields a,.mainnav .pop a'))a.classList.toggle('kept',!!key&&a.hash==='#'+key);
}
function matchSubject(){
 const n=nearest();if(n.id!=='contact'||!n.course)return;
 const c=child('.consult'),link=child('.consult .compose'),mail=child('.consult .mailSubject');
 if(!link||!mail||!c||!shortName(n.course))return;
 const current=validTopic(c.dataset.topic),hit=family(n.course)===current;
 const caption=child('.consult legend .which');
 if(caption)caption.remove();
 if(!hit)return;
 const label=shortName(n.course),head=child('.consult legend'),tag=document.createElement('span');tag.className='which';tag.textContent=label;head?.append(tag);
 const original=mail.textContent.split(' · ')[0];
 mail.textContent=original+' · '+label;
 link.href=link.href.split('?')[0]+'?subject='+encodeURIComponent(mail.textContent);
}
function observeChoice(){
 const d=document;
 d.addEventListener('change',e=>{if(e.target.matches('.topics input'))queueMicrotask(matchSubject)});
 d.addEventListener('click',e=>{
   if(e.target.closest('[data-language]'))queueMicrotask(()=>{matchSubject();if(!child('#drawer').hidden)restLabel(nearest()?.returnKey)});
   if(e.isTrusted&&e.target.closest('.menuButton,.lab-mobile .fold')&&!planning&&!quiet&&(!child('#drawer').hidden||nearest()?.returnKey)){
     const n=nearest();
     if(n?.returnKey){
       if(face==='base'||!e.target.closest('.menuButton')){delete n.returnKey;restLabel()}
       delete n.origin;commit()
     }
   }
 });
}


function install(){
 setupPace();observeChoice();
 const w=mode(),d=w.document,modal=detail();
 w.studyMemory=selection;
 const pill=child('.tools .pill[href="#contact"]');
 const clarify=()=>pill?.setAttribute('aria-label',d.documentElement.lang==='ja'?'お問い合わせ':'咨询与联系');
 clarify();new w.MutationObserver(clarify).observe(d.documentElement,{attributes:true,attributeFilter:['lang']});
 w.studyBack=()=>{
   if(routes.length<2)return null;
   if(routes.at(-2)?.origin?.ordinary)return toggleLabel('返回菜单','メニューへ戻る');
   if(routes.at(-2)?.origin?.role)return toggleLabel('返回专业菜单','専攻メニューへ戻る');
   const previous=routes.at(-2).id,name=child('#panel-'+previous)?.content.querySelector('h2');
   const value=name?.dataset?.[language]||toggleLabel(menuLabel(previous),'前のページ');
   return toggleLabel('返回'+value,value+'へ戻る')
 };
 w.studyReturn=()=>{
   if(routes.length<2)return false;
   if(transiting)return true;
   clearTimeout(rememberTimer);shot();commit();quiet=true;
   if(hDepth>0){transiting=true;history.back()}
   else{routes.pop();paintRoute(true);commit()}
   return true
 };
 w.addEventListener('scroll',delayed,{passive:true});
 modal.addEventListener('scroll',delayed,{passive:true});
 d.addEventListener('scroll',e=>{if(e.target.matches?.('.resPage'))delayed()},{capture:true,passive:true});
 d.addEventListener('change',e=>{if(e.target.matches('.topics input')){nearest().topic=e.target.value;commit()}});
 d.addEventListener('click',e=>{
   if(planning||quiet)return;
   const k=e.target.closest('button');if(!k)return;
   if(k.dataset.language){language=k.dataset.language;syncMenu();commit();matchSubject();if(modal.open&&w.studyBack()&&child('#close'))child('#close').setAttribute('aria-label',w.studyBack())}
   if(k.matches('.resFilter,.resNudge,.viewKeys button,.mapMode button,.walk')){
    if(k.dataset.resFilter){if(nearest().id==='results'&&nearest().filter!==k.dataset.resFilter){delete nearest().rec;delete nearest().origin} nearest().filter=k.dataset.resFilter;commit();const n=nearest();if(n.id==='admissions'&&n.rec!=null)w.requestAnimationFrame(()=>{if(nearest()===n)lineEnsure(n,false)})}
    delayed();
   }
 });
 w.addEventListener('resize',()=>{const n=nearest();if(n?.id==='admissions'){hint(n);w.requestAnimationFrame(()=>lineEnsure(n,false))}});
 d.addEventListener('keydown',e=>{if(!planning&&!quiet&&e.target.matches('.resFilter')&&['Home','End','ArrowRight','ArrowLeft'].includes(e.key)){
    const n=nearest();shot(n);commit();
    if(n.id==='admissions'&&n.rec!=null)w.requestAnimationFrame(()=>{if(nearest()===n)lineEnsure(n,false)})
   }
   if(['Tab','Home','End'].includes(e.key)||e.key.startsWith('Arrow'))delayed()});
 new w.MutationObserver(records=>{
   if(quiet||planning||!mounted)return;
   const n=nearest();
   const active=records.map(r=>r.target).find(t=>t.matches('.resFilter[aria-pressed="true"]')&&t.isConnected&&!!t.closest('.resBook')===modal.open);
   if(!active||!n||n.filter===active.dataset.resFilter)return;
   if(n.id==='results'){delete n.rec;delete n.origin}
   n.filter=active.dataset.resFilter;commit();delayed();
   if(n.id==='admissions'&&n.rec!=null)w.requestAnimationFrame(()=>{if(nearest()===n)lineEnsure(n,false)});
 }).observe(d.body,{attributes:true,attributeFilter:['aria-pressed'],subtree:true});
 new w.MutationObserver(delayed).observe(modal,{attributes:true,attributeFilter:['open','data-branch']});
}
history.scrollRestoration='manual';
function restoreTop(state){
 if(state?.sample==='realm-journey'&&Array.isArray(state.steps)&&state.steps.length&&state.steps.every(x=>recognized(x.id))){
   reading=state.reading!==false;routes=state.steps;hDepth=state.depth||0;photo=!!state.photo;
   language=state.ja?'ja':'zh';narrow=innerWidth<=860;whole=!narrow;
 }else{const tokens=location.hash.slice(1).split('/');language=tokens.includes('ja')?'ja':'zh';reading=true;routes=parse();hDepth=0;photo=routes[0].id==='photos'}
}
window.addEventListener('popstate',e=>{if(!ready)return;const goingBack=e.state?.depth<hDepth,activeLang=language,activeWidth=narrow,activeMode=reading;transiting=false;restoreTop(e.state);language=activeLang;narrow=activeWidth;whole=!narrow;reading=activeMode;paintRoute(true,goingBack);commit()});
function keepUnits(){
 const splits={'音楽学・音楽教育・アートマネジメント':'音楽学・音楽教育','インタラクション・インスタレーション・映像':'インタラクション'};
 for(const h of many('#sheet .majorIntro h3, #sheet .rowSubject')){
   const left=splits[h.textContent];
   if(!left||h.querySelector('.jp-break')) continue;
   const tail=h.textContent.slice(left.length+1),mk=(cl,v)=>{const t=mode().document.createElement('span');t.className=cl;t.textContent=v;return t};
   h.replaceChildren(mk('jp-part',left),mk('jp-break','・'),mk('jp-part',tail));
 }
 const lead=child('#sheet .introText p');
 if(!lead||lead.dataset.ja!==lead.textContent||lead.querySelector('.jp-unit'))return;
 const parts=lead.textContent.split(/(藝之境学苑は、|東京・池袋にある|芸術系の進学塾です。|日本の|大学・大学院で|音楽や映像を|学びたい方を|対象に、|受験指導を|行っています。)/g);
 if(parts.length<2)return;
 lead.replaceChildren(...parts.map((v,i)=>{if(i%2===0)return v;const s=mode().document.createElement('span');s.textContent=v;s.className='jp-unit';return s}));
}
function showType(){
 const d=document;if(!d)return;
 d.documentElement.dataset.typeJp='read';d.documentElement.dataset.study='link';d.documentElement.dataset.ret=reading?'open':'return';

 const next=whole?'full':'edge';if(d.documentElement.dataset.pace!==next){d.documentElement.dataset.pace=next;wakeup()}

}
function bootFace(w){
 const d=w.document,r=d.documentElement,h=d.querySelector('header.l-header'),host=d.querySelector('#home'),c=h.querySelector('.pill[href="#contact"]'),bar=h.querySelector('.mainnav'),sheet=d.querySelector('#detail'),drawer=d.querySelector('#drawer');
 let req=0,legacy=false;
 // Codex · 2026-12-29 · A. Keep navigation in one coordinate system.
 const back=d.getElementById('close'), page=d.getElementById('sheet'), logo=h.querySelector('.brand');
 const anchor=d.createComment('back position');back.before(anchor);
 const panes=['fine','mid','near'].map(kind=>{
   const i=d.createElement('i');i.className='frost '+kind;i.hidden=true;i.setAttribute('aria-hidden','true');h.appendChild(i);return i
 });
 const trailLabel=()=>{
    if(face!=='keep'||!sheet.open)return;
    const prev=routes.at(-2),origin=prev?.origin;
    let to;
    if(origin?.ordinary)to=toggleLabel('菜单','メニュー');
    else if(origin?.role)to=toggleLabel('专业方向','専門分野');
    else {
     const k=prev?.id||'home', head=d.querySelector('#panel-'+k)?.content?.querySelector('h2');
     const names={home:['首页','ホーム'],departments:['专业方向','専門分野'],about:['关于艺之境','学苑紹介'],footer:['联系与交通','お問い合わせ・アクセス'],results:['首页','ホーム'],photos:['首页','ホーム'],intro:['私塾介绍','学苑紹介'],music:['音创','音創'],film:['光影','光影'],admissions:['合格实绩','合格実績']};
     to=names[k]?toggleLabel(...names[k]):head?.dataset[language]||toggleLabel('上一页','前のページ')
    }
    const general=!origin?.ordinary&&!origin?.role&&['about','home','results','photos'].includes(prev?.id);
    const caption=general?toggleLabel('返回','戻る'):to;
    if(back.dataset.prev!==caption)back.dataset.prev=caption;
    const label=general?toggleLabel('返回上一页','前のページへ戻る'):toggleLabel('返回'+to,to+'へ戻る');
    if(back.getAttribute('aria-label')!==label)back.setAttribute('aria-label',label);
 };
 const placeBack=()=>{
   if(sheet.open&&face==='keep'){
      if(back.parentElement!==sheet)page.before(back);
      const x=w.getComputedStyle(h).paddingLeft;
      if(sheet.style.getPropertyValue('--leftEdge')!==x)sheet.style.setProperty('--leftEdge',x);
      back.inert=h.classList.contains('menuOpen');
      trailLabel()
   }else if(back.parentElement!==h){
     anchor.after(back);back.inert=false;delete back.dataset.prev;
     back.setAttribute('aria-label',w.studyBack?.()||toggleLabel('返回首页','ホームへ戻る'))
   }
 };
 new w.MutationObserver(placeBack).observe(sheet,{attributes:true,attributeFilter:['open','data-branch','class']});
 new w.MutationObserver(trailLabel).observe(back,{attributes:true,attributeFilter:['aria-label']});
 // The consultation control always has a destination, also on its own page.
 d.addEventListener('click',e=>{
   if(face!=='keep'||!sheet.open||sheet.dataset.branch!=='contact'||!c.contains(e.target))return;
   e.preventDefault();e.stopImmediatePropagation();
   if(!drawer.hidden)w.labCore.navigation(false);
   const target=page.querySelector('.topic [aria-pressed=true], #panelTitle');
   sheet.scrollTo({top:0,behavior:w.matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
   target?.focus({preventScroll:true})
 },true);
 const refreshChoice=()=>{
   for(const i of panes)i.hidden=face!=='keep';
   placeBack();
   if(face==='keep'){
     for(const n of routes)if(n.filter)n.filter='all';
     for(const b of d.querySelectorAll('.resEdit [data-res-filter=all][aria-pressed=false]'))b.click();
   }
 };


 const tabb=(n,off)=>{if(n.inert!==off)n.inert=off};
 function reflect(){
   req=0;
   const air=face==='air',base=face==='base',hd=h.parentElement===sheet||sheet.open,opened=!drawer.hidden||h.classList.contains('menuOpen');
   const pos=Math.min(1,Math.max(0,w.scrollY/Math.max(1,host.offsetHeight)));
   const fade=Math.min(1,Math.max(0,(pos-.51)/.22));
   let intro=air&&!hd&&!opened;
   const focused=c.contains(d.activeElement)||bar.contains(d.activeElement);
   const k=intro&&!focused?fade*fade*(3-2*fade):1;
   const brief=hd&&sheet.dataset.branch==='contact'&&!opened;
   const height=host.getBoundingClientRect().bottom;
   const white=Math.min(1,Math.max(0,(h.offsetHeight+Math.max(110,Math.min(w.innerHeight*.2,200))-height)/Math.max(110,Math.min(w.innerHeight*.2,200))));
   const blend=white*white*(3-2*white);
   const z=hd||opened?1:blend;
   const set=(s,v)=>{if(h.style.getPropertyValue(s)!==v)h.style.setProperty(s,v)};
   set('--early',k.toFixed(3));set('--shade',z<.48?'1':'0');set('--sheetAlpha',z<.48?'0':(.15+.85*z).toFixed(3));set('--liftInk',Math.min(.24,Math.max(0,(pos-.55)*1.4)).toFixed(3));set('--readSize',(1+.19*Math.max(0,1-k*2.5)).toFixed(3));
   const row=d.querySelector('#drawer .lab-mobile .dir-more a[href="#contact"]');
   const rect=opened&&air&&row?.offsetWidth?row.getBoundingClientRect():null;
   const single=!!(rect&&!focused&&rect.top>=h.offsetHeight&&rect.bottom<=w.innerHeight-2);
   if(h.hasAttribute('data-noecho')!==single)h.toggleAttribute('data-noecho',single);
   if(face==='keep'){
     set('--liftPaper',hd?'1':blend.toFixed(3));
     if(hd)placeBack()
   }
   const occluded=k<.74||brief&&air||single;
   if(h.hasAttribute('data-tucked')!==occluded)h.toggleAttribute('data-tucked',occluded);
   if(h.hasAttribute('data-in-contact')!==brief)h.toggleAttribute('data-in-contact',brief);
   tabb(c,occluded);tabb(bar,opened||k<.74);
 }
 function schedule(){if(!req)req=w.requestAnimationFrame(reflect)}
 r.dataset.entry=face;refreshChoice();reflect();
 const obs=new w.MutationObserver(schedule);
 for(const el of [sheet,h,drawer])obs.observe(el,{attributes:true,attributeFilter:['class','open','data-branch','hidden']});
 w.addEventListener('scroll',schedule,{passive:true});
 drawer.addEventListener('scroll',schedule,{capture:true,passive:true});
 const more=d.querySelector('#drawer .lab-mobile');if(more)new w.ResizeObserver(schedule).observe(more);
 const rowLink=d.querySelector('#drawer .lab-mobile .dir-more a[href="#contact"]');
 if(rowLink)new w.IntersectionObserver(schedule,{threshold:[0,.95,1]}).observe(rowLink);
 drawer.addEventListener('transitionend',schedule);
 w.addEventListener('resize',schedule,{passive:true});
 d.addEventListener('focusout',schedule,true);
 d.addEventListener('focusin',schedule,true);
 w.routeLight=schedule;
 w.restoreHeader=()=>{if(req)w.cancelAnimationFrame(req);reflect()};
}


function firstFrame(w){
 const root=w.document.querySelector('#sheet');
 if(root)new w.MutationObserver(keepUnits).observe(root,{childList:true,subtree:true,characterData:true});

 w.setSpacing('full');w.setContent('edge');w.setArt('cedar');
 bootFace(w);
 ready=mounted=true;restoreTop(history.state);install();paintRoute(false);
}

firstFrame(window);
addEventListener('resize',()=>{
  const small=innerWidth<=860;
  if(small!==narrow){narrow=small;switchPace(!narrow)}
});
})();
