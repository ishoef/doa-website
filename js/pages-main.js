/* Home, programs, courses, course detail, live schedule, teachers */
(() => {
const A = APP, {D,I,t,tx,num,esc,money} = A;
const P = window.PAGE;
let preset = {};
window.APP.preset = v => { preset = v; };

/* ---- time helpers: class times are set in Asia/Dhaka (UTC+6, no DST) ---- */
const myTz = () => { try{ return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Dhaka'; }catch(e){ return 'Asia/Dhaka'; } };
let tz = A.store.get('tz', null) || myTz();
function occ(d,h,mi){ return new Date(Date.UTC(2026,11,20+d,h-6,mi)); } // 20 Dec 2026 is a Sunday
function fmtTime(date, zone=tz){
  if(A.lang()==='bn'){ /* Bangla: 'রাত ৯:০০', not '৯:০০ PM' */
    const pt = new Intl.DateTimeFormat('en-US',{hour:'numeric',minute:'2-digit',hourCycle:'h23',timeZone:zone}).formatToParts(date);
    const h = +pt.find(x=>x.type==='hour').value % 24, mi = pt.find(x=>x.type==='minute').value;
    const part = h<4?'রাত':h<6?'ভোর':h<12?'সকাল':h<15?'দুপুর':h<18?'বিকাল':h<20?'সন্ধ্যা':'রাত';
    return part+' '+num(h%12||12)+':'+num(+mi[0])+num(+mi[1]);
  }
  return new Intl.DateTimeFormat(A.LOCALE(),{hour:'numeric',minute:'2-digit',timeZone:zone}).format(date); }
function wdayIdx(date, zone=tz){ const s=new Intl.DateTimeFormat('en-US',{weekday:'short',timeZone:zone}).format(date); return ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(s); }
function wdayName(i, style='long'){ return new Intl.DateTimeFormat(A.LOCALE(),{weekday:style,timeZone:'UTC'}).format(new Date(Date.UTC(2026,11,20+i,12))); }
function classTimes(c, zone=tz){
  if(!c.sched) return [];
  return c.sched.d.map(d=>{ const o=occ(d,c.sched.h,c.sched.mi); return {d:wdayIdx(o,zone), time:fmtTime(o,zone), o}; });
}
function timeLine(c){
  const ts = classTimes(c); if(!ts.length) return t('self_paced');
  return ts.map(x=>wdayName(x.d,'short')).join(A.lang()==='ar'?'، ':', ') + ' · ' + ts[0].time;
}
window.APP.classTimes = classTimes; window.APP.wdayName = wdayName; window.APP.timeLine = timeLine; window.APP.tz = () => tz; window.APP.setTz = z => { tz = z; A.store.set('tz', z); }; window.APP.myTz = myTz;

/* ---- Home ---- */
function progCard(p){
  const n = D.COURSES.filter(c=>c.p===p.id).length;
  return `<a class="prog" href="#program-${p.id}"><div class="face img"><img src="img/programs/${p.id}-${A.lang()}.jpg" alt="${esc(tx(p.name))}" width="960" height="768" loading="lazy"></div>
    <div class="body"><p>${esc(tx(p.blurb))}</p><div class="chips">${p.subjects.slice(0,4).map(s=>`<span class="chip">${esc(tx(s))}</span>`).join('')}</div>
    <span class="more">${t('open_prog')} · ${t('found',{n})}</span></div></a>`;
}
window.APP.progCard = progCard;

P.home = () => {
  const fl = D.COURSES.filter(c=>c.feat); /* the manager can choose the home page courses with feat:true */
  const feat = (fl.length ? fl.slice(0,4) : ['arabic-level-1','arabic-level-2','tajwid-recitation','faith-modern-world'].map(A.course).filter(Boolean));
  const kidsPeek = D.KIDS.slice(0,3);
  const proj = D.PROJECTS[0];
  return { h:`
  <section class="hero3">
    <div class="wave" aria-hidden="true"><svg viewBox="0 0 1440 300" preserveAspectRatio="none"><path d="M0 300V120Q300 20 720 110T1440 70V300Z" fill="currentColor"/></svg></div>
    <div class="wrap">
      <div><span class="pill-gold">${t('hero_tag')}</span>
        <h1>${t('hero_title')}</h1><p class="lead">${t('hero_lead')}</p>
        <div class="ctas"><a class="btn" href="#course-arabic-level-2">${t('enroll')}</a><a class="btn light" href="#courses">${t('browse')}</a></div>
        <div class="chips3">
          <div><span>${t('starts')}</span><b>${esc(tx(A.course('arabic-level-2').starts))}</b></div>
          <div><span>${t('class_time')}</span><b>${t('night_time')}</b></div>
          <div><span>${t('first20_l')}</span><b>${(p=>p?money(p.bdt,p.usd):'')(A.promo(A.course('arabic-level-2')))}</b></div>
        </div></div>
      <div class="stack"><div class="back"></div>
        <div class="frame"><div class="slides" id="hslides">${['p-level2','p-teacher','p-admission','p-group'].map(n=>`<img src="img/posters/${n}.jpg" alt="" width="720" height="900" loading="eager">`).join('')}</div></div>
        <div class="who"><span class="medal"><img src="img/mark.png" alt=""></span><div><b>${esc(tx(D.TEACHERS[0].name))}</b><span>${t('founder_line')}</span></div></div>
        <div class="dots" id="hdots">${[0,1,2,3].map(i=>`<button type="button" aria-label="${num(i+1)}" aria-current="${i===0}" data-hs="${i}"></button>`).join('')}</div>
      </div>
    </div></section>
  <section class="navy-strip"><div class="wrap">
    <div class="formats">
      <a href="#courses" data-preset="od">${I.cal}<div><b>${t('fmt_od')}</b><span>${t('fmt_od_d')}</span></div></a>
      <a href="#live">${I.live}<div><b>${t('fmt_live')}</b><span>${t('fmt_live_d')}</span></div></a>
      <a href="#courses" data-preset="rec">${I.play}<div><b>${t('fmt_rec')}</b><span>${t('fmt_rec_d')}</span></div></a>
      <a href="#tutors">${I.user}<div><b>${t('fmt_tut')}</b><span>${t('fmt_tut_d')}</span></div></a>
    </div></div></section>
  <section class="band"><div class="wrap">
    <div class="sec-head"><div><span class="pill-gold">${t('programs')}</span><h2>${t('progs_title')}</h2><p class="lead">${t('progs_lead')}</p></div></div>
    <div class="progs">${D.PROGRAMS.map(progCard).join('')}</div></div></section>
  <section class="band paper"><div class="wrap">
    <div class="sec-head"><div><h2>${t('feat_title')}</h2><p class="lead">${t('feat_lead')}</p></div><a class="btn ghost" href="#courses">${t('all_courses')}</a></div>
    <div class="grid">${feat.map(A.courseCard).join('')}</div>${A.sampleNote()}</div></section>
  <section class="k" style="background:linear-gradient(#8FD8F7,#C9EEFC);position:relative;overflow:hidden">
    <div class="wrap split" style="padding-block:clamp(44px,6vw,84px)">
      <div><span class="hello" style="display:inline-block;background:#fff;border-radius:99px;padding:6px 16px;font-weight:700;margin-block-end:14px;color:#153151">Kidsland</span>
        <h2 style="color:#153151">${t('kids_title')}</h2><p class="lead" style="margin-block:14px 24px;color:#2B4766">${t('kids_lead')}</p>
        <a class="k-btn" href="#kidsland">${t('kids_go')}</a></div>
      <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px">${kidsPeek.map(k=>`<a class="kc" href="#kid-${k.id}" style="--kcol:${k.kc}"><div class="kt">${KIDART(k.ic)}</div><div class="kb" style="padding:10px 12px"><b style="font-size:16px;line-height:1.2">${esc(tx(k.t))}</b></div></a>`).join('')}</div>
    </div></section>
  <section class="band navy"><div class="wrap">
    <p class="quote">وَقُل رَّبِّ زِدْنِي عِلْمًا</p><p class="quote-src">${t('ayah_src')}</p></div></section>
  <section class="band"><div class="wrap split">
    <div><h2>${t('store_title')}</h2><p class="lead" style="margin-block:14px 24px">${t('store_lead')}</p><a class="btn" href="#store">${t('store_go')}</a></div>
    <div class="shelf">${D.BOOKS.slice(0,4).map(b=>`<a class="book" href="#book-${b.id}">${A.bookCover(b)}</a>`).join('')}</div></div></section>
  <section class="band paper"><div class="wrap">
    <div class="sec-head"><h2>${t('steps_title')}</h2><a class="btn" href="#admission">${t('apply')}</a></div>
    <ol class="steps">${[1,2,3,4].map(i=>`<li><span class="num">${num(i)}</span><b>${t('st'+i)}</b><span>${t('st'+i+'d')}</span></li>`).join('')}</ol></div></section>
  <section class="band"><div class="wrap">
    <div class="sec-head"><div><h2>${t('teach_title')}</h2><p class="lead">${t('teach_lead')}</p></div><a class="btn ghost" href="#teachers">${t('see_all')}</a></div>
    <div class="tgrid">${D.TEACHERS.slice(0,4).map(teacherCard).join('')}</div>${A.sampleNote()}</div></section>
  ${A.reviewsSection?A.reviewsSection():''}
  <section class="band"><div class="wrap split">
    <div><h2>${t('don_title')}</h2><p class="lead" style="margin-block:14px 24px">${t('don_lead')}</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn" href="#donate">${t('donate')}</a><a class="btn ghost" href="#project-${proj.id}">${esc(tx(proj.t))}</a></div></div>
    <div>${PROJ_CARD(proj)}</div></div></section>
  <section class="band"><div class="wrap install">
    <div><h2>${t('inst_title')}</h2><p class="lead" style="margin-block:14px 24px">${t('inst_lead')}</p>
      <button class="btn" type="button" data-install>${I.down.replace('<svg','<svg style="width:20px;height:20px"')}${t('inst_btn')}</button>
      <p class="small muted" style="margin-block-start:12px">${t('inst_ios')}</p></div>
    <div class="phones" aria-hidden="true">
      ${appScreen()}
      <div class="phone splash"><div class="scr"><img src="img/mark-white.png" alt=""><span>Ad-Dirasah</span></div><div class="dock"><i></i><i></i><i></i><i></i></div></div>
      ${classScreen()}
    </div>
  </div></section>`,
  on(m){ m.querySelectorAll('[data-preset]').forEach(a=>a.addEventListener('click',()=>{ preset = a.dataset.preset==='rec'?{f:'rec'}:{}; }));
    const sl=m.querySelector('#hslides'), dots=[...m.querySelectorAll('[data-hs]')]; let cur=0, timer;
    const show=i=>{ cur=(i+dots.length)%dots.length; sl.scrollTo({left:sl.clientWidth*cur*(document.dir==='rtl'?-1:1),behavior:'smooth'}); dots.forEach((d,k)=>d.setAttribute('aria-current',k===cur)); };
    dots.forEach(d=>d.addEventListener('click',()=>{ clearInterval(timer); show(+d.dataset.hs); }));
    sl.addEventListener('scroll',()=>{ const i=Math.round(Math.abs(sl.scrollLeft)/Math.max(1,sl.clientWidth)); dots.forEach((d,k)=>d.setAttribute('aria-current',k===i)); cur=i; },{passive:true});
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches) timer=setInterval(()=>{ if(!document.body.contains(sl)) return clearInterval(timer); show(cur+1); },4500);
  } };
};

/* the second phone on the home page: a picture of the app's own home screen, built from the sample student */
function appScreen(){
  const S = D.STUDENT, L = a => esc(tx(a)), first = tx(S.name).split(' ')[0];
  const en = S.enrolled.map(e=>({...e, c:A.course(e.c)})).filter(e=>e.c);
  const nx = en[0];
  const ico = k => I[k].replace('<svg','<svg aria-hidden="true"');
  return `<div class="phone app"><div class="ascr">
    <div class="abar"><span dir="ltr">9:41</span><span class="asig"><i></i><i></i><i></i></span></div>
    <div class="atop"><div><small>${L(['আসসালামু আলাইকুম','السلام عليكم','Assalamu alaikum'])}</small><b>${esc(first)}</b></div><span class="aava">${esc(S.ini)}</span></div>
    <div class="astreak"><span>${L(['টানা','متتالية','Streak'])}</span><b>${num(S.streak)} ${L(['দিন','يومًا','days'])}</b><span>${num(S.hours)} ${L(['ঘণ্টা','ساعة','hrs'])}</span></div>
    ${nx?`<div class="anext"><small>${L(['পরের লাইভ ক্লাস','الدرس المباشر القادم','Next live class'])}</small><b>${esc(tx(nx.c.t))}</b><span>${nx.next?esc(new Intl.DateTimeFormat(A.LOCALE(),{day:'numeric',month:'long',timeZone:'UTC'}).format(new Date(Date.UTC(2026,11,24))))+' · ':''}${t('night_time')}</span><em>${L(['যোগ দিন','انضم','Join'])}</em></div>`:''}
    <div class="alist"><small>${L(['আমার কোর্স','دوراتي','My courses'])}</small>
      ${en.slice(0,3).map(e=>`<div class="arow"><img src="img/thumbs/${e.c.id}-${A.lang()}.jpg" alt=""><div><b>${esc(tx(e.c.t))}</b><i style="--p:${e.p}%"></i></div><span>${num(e.p)}%</span></div>`).join('')}
    </div>
    <div class="atabs"><span class="on">${ico('home')}</span><span>${ico('book')}</span><span>${ico('live')}</span><span>${ico('user')}</span></div>
  </div></div>`;
}

/* the third phone: a class inside the app, with the video, notes and the class quiz */
function classScreen(){
  const c = A.course('arabic-level-2'); if(!c) return '';
  const L = a => esc(tx(a)), unit = c.u[1];
  const ico = k => I[k].replace('<svg','<svg aria-hidden="true"');
  return `<div class="phone app lesson"><div class="ascr">
    <div class="abar"><span dir="ltr">9:41</span><span class="asig"><i></i><i></i><i></i></span></div>
    <div class="lhead"><span class="lback">‹</span><b>${esc(tx(c.t))}</b></div>
    <div class="lvid"><span class="lword">${esc(unit[1])}</span><span class="lplay">${ico('play')}</span><div class="lbar"><i></i></div><small dir="ltr">12:40 / 30:00</small></div>
    <div class="ltitle"><small>${L(['ক্লাস ৭','الدرس ٧','Class 7'])}</small><b>${L(unit)}</b></div>
    <div class="lchips"><span>${L(['নোট','ملاحظات','Notes'])}</span><span>PDF</span><span>${L(['প্রশ্ন করুন','اسأل','Ask'])}</span></div>
    <div class="lquiz"><small>${L(['ক্লাসের কুইজ · ১/৫','اختبار الدرس · ١/٥','Class quiz · 1/5'])}</small>
      <p class="lq" dir="rtl" lang="ar">الكِتَابُ ...</p>
      <div class="lopts"><span class="ok" dir="rtl" lang="ar">جَدِيدٌ</span><span dir="rtl" lang="ar">جَدِيدًا</span></div></div>
    <div class="lnext"><span>${L(['পরের ক্লাস','الدرس التالي','Next class'])}</span><b>${L(c.u[2])}</b></div>
  </div></div>`;
}

/* ---- Teachers ---- */
function teacherCard(x){
  const n = D.COURSES.filter(c=>c.tch===x.id).length + D.KIDS.filter(c=>c.tch===x.id).length;
  return `<article class="tc"><div class="person"><span class="ava" style="--pc:${x.pc}">${esc(x.ini)}</span><div><h3><a class="tlink" href="#teacher-${x.id}">${esc(tx(x.name))}</a></h3><div class="role">${esc(tx(x.role))}</div></div></div>
    <p>${esc(tx(x.bio))}</p><div class="chips"><span class="chip kind k-${x.teach||'both'}">${esc(tx(A.TEACH_KIND[x.teach||'both']))}</span>${A.teachesCourses(x)?`<span class="chip">${t('found',{n})}</span>`:''}${x.sisters?`<span class="chip">${t('sisters_t')}</span>`:''}</div>
    <span class="langs">${t('speaks',{x:tx(x.langs)})}</span><a class="tprofile" href="#teacher-${x.id}">${esc(tx(['প্রোফাইল দেখুন','عرض الملف','View profile']))}</a></article>`;
}
window.APP.teacherCard = teacherCard;
let TF = 'all';
const TFILTER = [['all',['সবাই','الكل','All']],['course',['কোর্সের শিক্ষক','معلّمو الدورات','Course teachers']],['private',['প্রাইভেট টিউটর','المعلّمون الخاصّون','Private tutors']]];
const tfits = x => TF==='all' || (TF==='course' ? A.teachesCourses(x) : A.isTutor(x));
P.teachers = () => ({ title:t('teachers'), h: A.ph(t('teachers'), t('teachers_lead'), 'المعلّمون', [[null,t('teachers')]]) +
  `<section class="band"><div class="wrap"><div class="seg" role="group" id="tfil" style="margin-block-end:22px">${TFILTER.map(([v,l])=>`<button type="button" data-tf="${v}" aria-pressed="${TF===v}">${esc(tx(l))}</button>`).join('')}</div>
  <div class="tgrid" id="tgrid">${D.TEACHERS.filter(tfits).map(teacherCard).join('')}</div>${A.sampleNote()}</div></section>`,
  on(m){ m.querySelector('#tfil').addEventListener('click', e => { const b = e.target.closest('[data-tf]'); if(!b) return; TF = b.dataset.tf;
    m.querySelectorAll('[data-tf]').forEach(x=>x.setAttribute('aria-pressed', x===b)); m.querySelector('#tgrid').innerHTML = D.TEACHERS.filter(tfits).map(teacherCard).join(''); }); } });

/* ---- Programs ---- */
P.programs = () => ({ title:t('programs'), h: A.ph(t('programs'), t('progs_lead'), 'البرامج', [[null,t('programs')]]) + `
  <section class="band"><div class="wrap"><div class="progs">${D.PROGRAMS.map(progCard).join('')}</div></div></section>
  <section class="band paper"><div class="wrap cols2">
    <div class="card"><h3>${t('fmt_od')}</h3><p class="muted" style="margin-block:8px 16px">${t('a2')}</p><a class="link" href="#courses">${t('all_courses')}</a></div>
    <div class="card"><h3>${t('fmt_tut')}</h3><p class="muted" style="margin-block:8px 16px">${t('tut_lead')}</p><a class="link" href="#tutors">${t('tutors')}</a></div>
  </div></section>` });

P.program = id => {
  const p = A.prog(id); if(!p) return null;
  const list = D.COURSES.filter(c=>c.p===p.id), core = A.progCore(p), extra = A.progExtra(p), bonus = A.progBonus(p);
  const bcard = c => `<div class="bwrap">${A.courseCard(c)}${bonus.includes(c)?`<span class="bonus">${t('pj_free_tag')}</span>`:''}</div>`;
  return { title:tx(p.name), nav:'programs', h: A.ph(tx(p.name), tx(p.blurb), p.word, [['programs',t('programs')],[null,tx(p.short)]], p.pc) + `
  <section class="band"><div class="wrap prog-hero">
    <div><h2 style="margin-block-end:18px">${t('prog_path')}</h2>
      <ol class="path" style="padding:0;margin:0">${p.path.map(([h,d],i)=>`<li class="${i===0?'on':''}"><em>${num(i+1)}</em><b>${esc(tx(h))}</b><span>${esc(tx(d))}</span></li>`).join('')}</ol>
      ${p.id==='arabic'?`<div class="notice" style="margin-block-start:18px">${I.award}<span>${t('diploma_note')}</span></div><a class="lt-link" href="#placement" style="margin-block-start:12px">${I.quiz}<span>${t('lt_which')}</span></a>`:''}
      <h3 style="margin-block:28px 12px">${t('subjects')}</h3><div class="chips">${p.subjects.map(s=>`<span class="chip" style="font-size:15px;padding:6px 14px">${esc(tx(s))}</span>`).join('')}</div></div>
    <aside><div class="facts">
      <div><span>${t('credential')}</span><b>${esc(tx(p.credential))}</b></div><div><span>${t('duration')}</span><b>${esc(tx(p.length))}</b></div>
      <div><span>${t('formats')}</span><b>${t('live_rec')}</b></div><div><span>${t('pj_core')}</span><b>${t('found',{n:core.length})}</b></div></div>
      <div class="pjoin"><span class="small muted">${t('pj_all',{n:num(core.length)})}${bonus.length?' · '+t('pj_plus_free',{n:num(bonus.length)}):''}</span><b class="price">${money(core.reduce((a,c)=>a+c.bdt,0), core.reduce((a,c)=>a+c.usd,0))}</b>
        <span class="small muted">${t('pj_pay_n')}</span>
        <a class="btn gold block" href="#checkout-program-${p.id}">${t('pj_join')}</a>
        <button class="btn ghost block" type="button" data-scroll="pcourses">${t('pj_single')}</button></div>
      <a class="link small" href="#tutors" style="display:inline-block;margin-block-start:10px">${t('fmt_tut')}</a></aside>
  </div></section>
  <section class="band paper" id="pcourses"><div class="wrap"><h2 style="margin-block-end:8px">${t('pj_core_h')}</h2><p class="muted" style="margin:0 0 20px">${t('pj_core_n')}</p><div class="grid">${core.map(A.courseCard).join('')}</div>
    ${extra.length?`<h2 style="margin-block:44px 8px">${t('pj_extra_h')}</h2><p class="muted" style="margin:0 0 20px">${t('pj_extra_n')}</p><div class="grid">${extra.map(bcard).join('')}</div>`:''}
    ${A.sampleNote()}</div></section>`,
  on(m){ m.querySelector('[data-scroll]')?.addEventListener('click',()=>m.querySelector('#pcourses').scrollIntoView({behavior:'smooth'})); } };
};

/* ---- Courses catalogue ---- */
let F = {p:'all',f:'all',m:'all',q:''};
P.courses = () => {
  if(preset.f){ F = {p:'all',f:preset.f,m:'all',q:''}; preset={}; }
  const seg = (key, opts) => `<div class="seg" role="group" aria-label="${t({p:'program',f:'format',m:'length'}[key])}">${opts.map(([v,l])=>`<button type="button" data-f="${key}" data-v="${v}" aria-pressed="${F[key]===v}">${esc(l)}</button>`).join('')}</div>`;
  return { title:t('courses'), h: A.ph(t('courses'), t('courses_lead'), 'الدورات', [[null,t('courses')]]) + `
  <section class="band"><div class="wrap">
    <div class="filters">
      ${seg('p',[['all',t('all')],...D.PROGRAMS.map(p=>[p.id,tx(p.short)])])}
      ${seg('f',[['all',t('all')],['live',t('f_live')],['rec',t('f_rec')]])}
      ${seg('m',[['all',t('all')],['3',t('m3')],['4',t('m4')],['6',t('m6')]])}
      <label class="search"><span class="sr">${t('search_ph')}</span>${I.search}<input id="cq" type="search" placeholder="${t('search_ph')}" value="${esc(F.q)}"></label>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-block-end:14px"><p class="count" id="ccount" aria-live="polite" style="margin:0"></p>
      <a class="pill-soft" href="#live" style="text-decoration:none"><span style="width:18px;height:18px;color:var(--live)">${I.live}</span>${t('live_sched')}</a></div>
    <div class="grid" id="clist"></div>${A.sampleNote()}
  </div></section>`,
  on(m){
    const draw = () => {
      const q = F.q.trim().toLowerCase();
      const list = D.COURSES.filter(c => (F.p==='all'||c.p===F.p) && (F.f==='all'||c.f===F.f) && (F.m==='all'||String(c.m)===F.m) &&
        (!q || c.t.some(s=>s.toLowerCase().includes(q)) || c.s.some(s=>s.toLowerCase().includes(q))));
      m.querySelector('#ccount').textContent = t('found',{n:list.length});
      m.querySelector('#clist').innerHTML = list.length ? list.map(A.courseCard).join('') : `<div class="empty" style="grid-column:1/-1"><b>${t('none_t')}</b>${t('none_d')}<div style="margin-block-start:14px"><button class="btn ghost sm" id="creset">${t('reset')}</button></div></div>`;
      m.querySelectorAll('[data-f]').forEach(b=>b.setAttribute('aria-pressed', F[b.dataset.f]===b.dataset.v));
    };
    m.addEventListener('click', e => {
      const b = e.target.closest('[data-f]'); if(b){ F[b.dataset.f]=b.dataset.v; draw(); }
      if(e.target.closest('#creset')){ F={p:'all',f:'all',m:'all',q:''}; m.querySelector('#cq').value=''; draw(); }
    });
    m.querySelector('#cq').addEventListener('input', e => { F.q=e.target.value; draw(); });
    draw();
  }};
};

/* ---- Course detail ---- */
P.course = id => {
  const c = A.course(id); if(!c) return null;
  const p = A.prog(c.p), tc = A.teacher(c.tch), S = APP.structure(c);
  const times = classTimes(c);
  const related = D.COURSES.filter(x=>x.p===c.p && x.id!==c.id).slice(0,3);
  const syl = S.groups.map((g,i)=>`<details ${i===0?'open':''}><summary><span class="n">${num(i+1)}</span><span class="t">${esc(g.title)}<br><small>${t('unit_les',{n:g.items.filter(x=>x.type!=='quiz').length})}</small></span></summary>
    <div class="lessons">${g.items.map(x=>`<div>${I[APP.ICON[x.type]]}<span>${esc(x.title)}</span></div>`).join('')}</div></details>`).join('');
  return { title:tx(c.t), nav:'courses', h: A.ph(tx(c.t), tx(c.s), c.w, [['courses',t('courses')],['program-'+p.id,tx(p.short)]], p.pc) + `
  <section class="band"><div class="wrap cd">
    <div>
      <div class="tabs" role="tablist">${['overview','syllabus','teacher','schedule'].map((k,i)=>`<button role="tab" type="button" data-tab="${k}" aria-selected="${i===0}">${t(k)}</button>`).join('')}</div>
      <div data-pane="overview">
        ${c.real?`<div class="notice" style="margin-block-end:20px">${I.check}<span>${t('real_course')}</span></div>`:''}
        <h2 style="font-size:clamp(24px,2.6vw,32px);margin-block-end:16px">${t('learn')}</h2>
        <ul class="ticks" style="margin-block-end:30px">${c.u.map(u=>`<li>${esc(tx(u))}</li>`).join('')}</ul>
        <h3 style="margin-block-end:14px">${t('includes')}</h3>
        <ul class="ticks">${['inc_cert','inc_rec','inc_hw','inc_grp'].map(k=>`<li>${t(k)}</li>`).join('')}</ul>
      </div>
      <div data-pane="syllabus" hidden><div class="acc">${syl}</div>
        <p style="margin-block-start:16px"><a class="link" href="#learn-${c.id}">${t('preview_course')}</a></p></div>
      <div data-pane="teacher" hidden>${teacherCard(tc)}</div>
      <div data-pane="schedule" hidden>${times.length ? `<div class="card"><div class="card-head"><h3>${t('class_time')}</h3><span class="muted small">${t('your_time')}: ${esc(tz)}</span></div>
        <div class="agenda">${times.map(x=>`<div><time>${esc(x.time)}</time><span>${esc(wdayName(x.d))}<small>${t('class_on')}</small></span></div>`).join('')}</div></div>
        <p style="margin-block-start:14px"><a class="link" href="#live">${t('live')}</a></p>` : `<div class="notice">${I.play}<span>${t('fmt_rec_d')}</span></div>`}</div>
    </div>
    <aside class="buy">${A.thumb(c)}<div class="in">
      <div class="price" id="bprice">${A.priceHTML(c)}</div>
      ${A.promo(c)?`<div class="small" style="color:var(--ok);font-weight:600">${t('pl_first20_n')}</div>`:c.plans?`<div class="small muted">${t('from_x',{x:money(Math.min(...c.plans.filter(p=>p[0]!=='two').map(p=>p[1])),Math.round(c.usd*.875))})}</div>`:''}
      <dl><dt>${t('format')}</dt><dd>${c.f==='live'?t('f_live'):t('f_rec')}</dd><dt>${t('length')}</dt><dd>${t('months',{n:c.m})}</dd>
        <dt>${t('n_lessons')}</dt><dd>${t('lessons',{n:c.les})}</dd><dt>${t('level')}</dt><dd>${t('lv'+c.lv)}</dd>
        <dt>${t('class_time')}</dt><dd>${esc(timeLine(c))}${c.sched?`<small class="tzn">${t('your_time')}</small>`:''}</dd><dt>${t('starts')}</dt><dd>${c.starts?esc(tx(c.starts)):c.f==='live'?t('ask_start'):t('any_day')}</dd></dl>
      <a class="btn gold block" href="#checkout-${c.id}">${t('enroll')}</a>
      <button class="btn ghost block${A.inCart('course',c.id)?' added':''}" type="button" data-add="course|${c.id}">${A.cartBtnInner('course',c.id)}</button>
      <a class="link small" href="#learn-${c.id}" style="align-self:center">${t('preview_course')}</a>
      ${/^arabic-level-/.test(c.id)?`<a class="lt-link" href="#placement">${I.quiz}<span>${t('lt_which')}</span></a>`:''}
    </div></aside>
    <div class="buybar" id="buybar" aria-hidden="true"><div class="bb-p"><b>${A.priceHTML(c)}</b><small>${esc(tx(c.t))}</small></div><a class="btn gold" href="#checkout-${c.id}" tabindex="-1">${t('enroll')}</a></div>
  </div></section>
  ${A.reviewsSection?A.reviewsSection(c.id):''}
  ${related.length?`<section class="band paper"><div class="wrap"><h2 style="margin-block-end:24px">${t('related')}</h2><div class="grid">${related.map(A.courseCard).join('')}</div></div></section>`:''}`,
  on(m){
    /* phones: a price + enrol bar stays at the bottom until the price box itself is on screen */
    const bar = m.querySelector('#buybar'), box = m.querySelector('aside.buy');
    if(bar && box && 'IntersectionObserver' in window){
      const io = new IntersectionObserver(([en]) => {
        if(!bar.isConnected){ io.disconnect(); return; }
        const show = !en.isIntersecting && en.boundingClientRect.top > 0 && matchMedia('(max-width:980px)').matches;
        bar.classList.toggle('show', show); document.body.classList.toggle('bb-on', show);
      });
      io.observe(box);
    }
    m.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>{
      m.querySelectorAll('[data-tab]').forEach(x=>x.setAttribute('aria-selected',x===b));
      m.querySelectorAll('[data-pane]').forEach(x=>x.hidden = x.dataset.pane!==b.dataset.tab);
    }));
    m.querySelectorAll('[data-plan]').forEach(b=>b.addEventListener('click',()=>m.querySelectorAll('[data-plan]').forEach(x=>x.setAttribute('aria-pressed',x===b))));
  }};
};
window.APP.getPreset = () => { const p=preset; preset={}; return p; };

/* ---- Live schedule ---- */
const ZONES = window.APP.ZONES = ['Asia/Dhaka','Asia/Kolkata','Asia/Riyadh','Asia/Dubai','Asia/Qatar','Africa/Cairo','Asia/Kuala_Lumpur','Asia/Singapore','Europe/London','Europe/Paris','Europe/Rome','America/New_York','America/Toronto','Australia/Sydney','Asia/Tokyo'];
P.live = () => {
  const zones = [...new Set([myTz(), tz, ...ZONES])];
  return { title:t('live'), nav:'courses', h: A.ph(t('live'), t('live_lead'), 'مباشر', [['courses',t('courses')],[null,t('live')]]) + `
  <section class="band"><div class="wrap">
    <div class="tz"><label for="tzSel" style="font-weight:600">${t('tz')}</label><select id="tzSel">${zones.map(z=>`<option ${z===tz?'selected':''}>${esc(z)}</option>`).join('')}</select></div>
    <div class="week" id="week"></div>${A.sampleNote()}</div></section>`,
  on(m){
    const draw = () => {
      const today = wdayIdx(new Date());
      const days = [...Array(7)].map(()=>[]);
      D.COURSES.filter(c=>c.sched).forEach(c=>classTimes(c).forEach(x=>days[x.d].push({c,time:x.time,o:x.o})));
      const order = A.lang()==='en' ? [0,1,2,3,4,5,6] : [6,0,1,2,3,4,5];
      m.querySelector('#week').innerHTML = order.map(d=>{
        const list = days[d].sort((a,b)=>((a.o.getUTCHours()+24)%24*60+a.o.getUTCMinutes())-((b.o.getUTCHours()+24)%24*60+b.o.getUTCMinutes()));
        return `<div class="day ${d===today?'today':''}"><h4>${esc(wdayName(d))}${d===today?' · '+t('today'):''}</h4>
          ${list.length?list.map(x=>`<a class="slot" href="#course-${x.c.id}" style="--pc:${A.prog(x.c.p).pc}"><b>${esc(tx(x.c.t))}</b><span>${esc(x.time)}</span></a>`).join(''):`<span class="small muted">${t('no_class')}</span>`}</div>`;
      }).join('');
    };
    m.querySelector('#tzSel').addEventListener('change', e => { tz=e.target.value; A.store.set('tz',tz); draw(); });
    draw();
  }};
};

P.notfound = () => ({ h: A.ph(t('notfound'), '', A.lang()==='ar'?'؟':'?') + `<section class="band"><div class="wrap"><a class="btn" href="#home">${t('home')}</a></div></section>` });
})();
