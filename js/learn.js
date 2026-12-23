/* Course structure, the student's course page (#learn-…) and the course builder (#builder). */
(() => {
const A = APP, {D,I,t,tx,num,esc} = A;
const P = window.PAGE;
const ICON = {video:'video', live:'live', quiz:'quiz', assign:'task', pdf:'pdf', link:'link', text:'text'};
const CLASSY = x => x.type==='video' || x.type==='live';
window.APP.ICON = ICON;

/* ---- sample questions ---- */
const QB = {
  'arabic-level-1':[
    {q:['"شُكْرًا" শব্দের অর্থ কী?','ما معنى "شُكْرًا"؟','What does "شُكْرًا" mean?'], o:[['ধন্যবাদ','الامتنان','Thank you'],['স্বাগতম','الترحيب','Welcome'],['দুঃখিত','الاعتذار','Sorry'],['হ্যাঁ','الموافقة','Yes']], a:0},
    {q:['"أَيْنَ" দিয়ে কী জানতে চাওয়া হয়?','عمّ نسأل بـ "أَيْنَ"؟','What does "أَيْنَ" ask about?'], o:[['কোথায়','المكان','Where'],['কখন','الزمان','When'],['কে','الشخص','Who'],['কীভাবে','الحال','How']], a:0},
    {q:['"هٰذِهِ" কার দিকে ইশারা করে?','إلى ماذا تشير "هٰذِهِ"؟','What does "هٰذِهِ" point to?'], o:[['কাছের স্ত্রীলিঙ্গ','المؤنث القريب','Near, feminine'],['কাছের পুংলিঙ্গ','المذكر القريب','Near, masculine'],['দূরের পুংলিঙ্গ','المذكر البعيد','Far, masculine'],['বহুবচন','الجمع','Plural']], a:0}],
  'tajwid-recitation':[
    {q:['নূন সাকিন ও তানবীনের বিধান কয়টি?','كم حكمًا للنون الساكنة والتنوين؟','How many rules apply to nun sakinah and tanwin?'], o:[['৪টি','أربعة','Four'],['২টি','اثنان','Two'],['৩টি','ثلاثة','Three'],['৫টি','خمسة','Five']], a:0},
    {q:['মাদ্দের হরফ কয়টি?','كم حرفًا للمدّ؟','How many letters of elongation are there?'], o:[['৩টি','ثلاثة','Three'],['২টি','اثنان','Two'],['৪টি','أربعة','Four'],['৬টি','ستة','Six']], a:0},
    {q:['"ওয়াকফ" বলতে কী বোঝায়?','ما المقصود بالوقف؟','What is waqf?'], o:[['তিলাওয়াতে থামা','قطع الصوت عند آخر الكلمة','Stopping in recitation'],['টেনে পড়া','المدّ','Elongating'],['নাকে পড়া','الغنّة','Nasal sound'],['দ্রুত পড়া','الحدر','Reading fast']], a:0}]
};
function genQuiz(c, gi){
  if(QB[c.id]) return QB[c.id];
  const own = c.u[gi % c.u.length];
  const others = D.COURSES.filter(x=>x.id!==c.id).flatMap(x=>x.u).filter((_,i)=>i%5===gi%5).slice(0,3);
  const prog = A.prog(c.p);
  const wrongP = D.PROGRAMS.filter(p=>p.id!==c.p).slice(0,3).map(p=>p.short);
  return [
    {q:['নিচের কোনটি এই কোর্সের একটি অংশ?','أيّ مما يلي من موضوعات هذه الدورة؟','Which of these is part of this course?'], o:[own,...others], a:0},
    {q:['এই কোর্সটি কোন প্রোগ্রামের?','إلى أيّ برنامج تنتمي هذه الدورة؟','Which program is this course in?'], o:[prog.short,...wrongP], a:0},
    {q:['এই কোর্সের মেয়াদ কত?','ما مدة هذه الدورة؟','How long is this course?'], o:[[`${num(c.m)} মাস`,`${num(c.m)} أشهر`,`${c.m} months`],['১ মাস','شهر واحد','1 month'],['১২ মাস','١٢ شهرًا','12 months'],['২ সপ্তাহ','أسبوعان','2 weeks']], a:0}
  ];
}
const shuffle = (q, seed) => { // stable order per question so the right answer moves around
  const idx = q.o.map((_,i)=>i); const s = (seed % q.o.length);
  const order = idx.slice(s).concat(idx.slice(0,s)); return {q:q.q, o:order.map(i=>q.o[i]), a:order.indexOf(q.a)};
};

/* ---- structure: milestones or a plain class list ---- */
const FLAT = ['tajwid-recitation','hifz-circle','spoken-arabic','marriage-and-family'];
function structure(c){
  if(c.id==='draft') return draftStructure();
  const mode = FLAT.includes(c.id) ? 'flat' : 'ms';
  const live = c.f==='live';
  let n = 0; const mk = (type, title, extra={}) => ({id:c.id+'-'+(++n), type, title, ...extra});
  if(mode==='flat'){
    const items = []; const count = Math.min(12, c.les);
    for(let k=1;k<=count;k++){
      const ut = tx(c.u[Math.floor((k-1)/count*c.u.length)]);
      items.push(mk(live?'live':'video', t('class_n',{n:k})+': '+ut, {dur:live?60:25, k}));
      items.push(mk('quiz', t('quiz_n',{n:k}), {qs:QB[c.id]||genQuiz(c,k), pass:60, k}));
      if(k%4===0) items.push(mk('assign', t('assign_x',{x:t('class_n',{n:k})}), {inst:t('a_inst_cl'), att:[{k:'pdf',v:t('notes_pdf')},{k:'link',v:t('group_link')}], due:3, marks:10}));
    }
    return {mode, groups:[{title:t('classes'), items}]};
  }
  let k = 0;
  const per = Math.max(2, Math.min(4, Math.round(c.les / c.u.length / 3)));
  const groups = c.u.map((u,gi)=>{
    const items = [];
    for(let j=0;j<per;j++){
      k++;
      items.push(mk(live&&j===0?'live':'video', t('class_n',{n:k})+(j===0?'':' · '+t('it_video')), {dur:live&&j===0?60:18+((k*7)%14), k}));
      items.push(mk('quiz', t('quiz_n',{n:k}), {qs:genQuiz(c,gi), pass:60, k}));
    }
    items.push(mk('pdf', t('notes_pdf')));
    items.push(mk('assign', t('assign_x',{x:tx(u)}), {inst:t('a_inst_ms'), att:[{k:'pdf',v:t('notes_pdf')},{k:'link',v:t('group_link')}], due:5, marks:20}));
    return {title:t('ms_n',{n:gi+1})+': '+tx(u), items};
  });
  if(groups.length) groups[0].items.splice(1,0,mk('link', t('group_link'), {kind:'wa'}));
  return {mode, groups};
}
window.APP.structure = structure;

/* ---- builder state (kept in this browser) ---- */
let uid = Date.now()%100000;
const nid = () => 'b'+(++uid);
function exampleDraft(){
  const q = c => ({id:nid(), type:'quiz', title:'', pass:60, qs:QB['arabic-level-1'].slice(0,2).map(x=>({q:tx(x.q), o:x.o.map(tx), a:x.a}))});
  return { title:tx(['আরবি লেভেল ৩: পাঠ ও ই\'রাব','العربية المستوى ٣: القراءة والإعراب','Arabic Level 3: reading and i\'rab']), p:'arabic', f:'live', m:4, mode:'ms', autoQuiz:true,
    groups:[
      {id:nid(), title:tx(['মারফূ\'আত','المرفوعات','Nominative cases']), items:[
        {id:nid(), type:'live', title:tx(['মুবতাদা ও খবর','المبتدأ والخبر','Subject and predicate']), dur:60}, q(),
        {id:nid(), type:'video', title:tx(['ফা\'ইল চেনা','معرفة الفاعل','Spotting the doer']), dur:22, url:''}, q(),
        {id:nid(), type:'pdf', title:t('notes_pdf')},
        {id:nid(), type:'assign', title:t('assign'), inst:t('a_inst_ms'), att:[{k:'pdf',v:t('notes_pdf')},{k:'link',v:t('group_link')}], due:5, marks:20}]},
      {id:nid(), title:tx(['মানসূবাত','المنصوبات','Accusative cases']), items:[
        {id:nid(), type:'live', title:tx(['মাফ\'ঊল বিহী','المفعول به','The object']), dur:60}, q(),
        {id:nid(), type:'link', title:t('group_link'), kind:'wa', url:''}]}
    ]};
}
let B = A.store.get('builder', null) || exampleDraft();
const saveB = () => A.store.set('builder', B);
function draftStructure(){
  let k = 0;
  const groups = B.groups.map((g,gi)=>({ title: B.mode==='ms' ? t('ms_n',{n:gi+1})+(g.title?': '+g.title:'') : t('classes'),
    items: g.items.map(x=>{ if(CLASSY(x)) k++; const kk=k;
      const title = x.type==='quiz' ? (x.title || t('quiz_n',{n:kk||1})) : CLASSY(x) && B.mode==='flat' ? t('class_n',{n:kk})+(x.title?': '+x.title:'') : (x.title || t('it_'+x.type));
      return {...x, title, k:kk, qs:x.qs && x.qs.length ? x.qs.map(q=>({q:[q.q,q.q,q.q], o:q.o.map(o=>[o,o,o]), a:q.a})) : undefined}; }) }));
  return {mode:B.mode, groups};
}

/* ---- student course page ---- */
P.learn = id => {
  const draft = id==='draft';
  const c = draft ? {id:'draft', t:[B.title,B.title,B.title], p:B.p, f:B.f, m:B.m, u:[], w:''} : A.course(id);
  if(!c) return null;
  const S = structure(c);
  const flat = S.groups.flatMap((g,gi)=>g.items.map(x=>({...x,gi})));
  const key = 'prog_'+id;
  let done = new Set(A.store.get(key, []));
  let cur = flat.find(x=>!done.has(x.id))?.id || flat[0]?.id;
  const pc = A.prog(c.p)?.pc || '#153151';
  return { title:tx(c.t), nav: draft?'builder':'courses', h:`
  <header class="ph tint" style="--pc:${pc}"><div class="wrap" style="padding-block:clamp(22px,3vw,36px)">
    <nav class="crumb"><a href="#home">${t('home')}</a><span>/</span>${draft?`<a href="#builder">${t('builder')}</a>`:`<a href="#course-${c.id}">${esc(tx(c.t))}</a>`}</nav>
    <h1 style="font-size:clamp(26px,3.2vw,38px)">${esc(tx(c.t))||t('draft_course')}</h1>
    <div style="display:flex;align-items:center;gap:14px;margin-block-start:14px;max-width:520px"><div class="bar" style="flex:1;background:rgba(255,255,255,.15);margin:0"><i id="lbar" style="background:var(--gold)"></i></div><span id="lpct" style="color:#fff;font-weight:700"></span></div>
  </div></header>
  <section class="band" style="padding-block-start:24px"><div class="wrap" style="display:grid;grid-template-columns:minmax(0,320px) minmax(0,1fr);gap:24px;align-items:start" id="lgrid">
    <aside class="acc" id="lout" style="position:sticky;top:88px;max-height:calc(100vh - 110px);overflow:auto" aria-label="${t('outline')}"></aside>
    <div id="lmain"></div>
  </div></section>
  <style>@media(max-width:900px){#lgrid{grid-template-columns:minmax(0,1fr)!important}#lout{position:static!important;max-height:none!important;order:2}}
  .litem{display:flex;gap:10px;align-items:center;width:100%;padding:10px 18px;border:0;background:none;text-align:start;cursor:pointer;font-size:15px;color:var(--ink);min-height:44px}
  .litem:hover{background:var(--paper)}.litem[aria-current=true]{background:var(--paper);font-weight:600;color:var(--brand-ink);box-shadow:inset 3px 0 0 var(--khaki)}
  html[dir=rtl] .litem[aria-current=true]{box-shadow:inset -3px 0 0 var(--khaki)}
  .litem svg{width:18px;height:18px;flex:none;color:var(--khaki)}.litem .ck{margin-inline-start:auto;color:var(--ok)}.litem.sub{padding-inline-start:40px;font-size:14px;color:var(--ink-2)}
  .player{aspect-ratio:16/9;border-radius:var(--r-lg);background:#0B1A2C;position:relative;overflow:hidden;display:grid;place-items:center;color:#fff}
  .player .big{width:84px;height:84px;border-radius:50%;background:var(--gold);color:#1B1505;display:grid;place-items:center;border:0;cursor:pointer}
  .player .big svg{width:40px;height:40px}.player .pbar{position:absolute;inset-inline:16px;bottom:16px;height:5px;border-radius:9px;background:rgba(255,255,255,.2)}
  .player .pbar i{display:block;height:100%;width:0;background:var(--gold);border-radius:9px;transition:width .3s}
  .qz{display:grid;gap:16px}.qz fieldset{border:1px solid var(--line);border-radius:var(--r);padding:16px;margin:0}.qz legend{font-weight:600;color:var(--brand-ink);padding-inline:6px}
  .qz label{display:flex;gap:10px;align-items:center;padding:10px 12px;border-radius:10px;cursor:pointer;min-height:44px}.qz label:hover{background:var(--paper)}
  .qz label.right{background:color-mix(in srgb,var(--ok) 14%,transparent)}.qz label.wrong{background:color-mix(in srgb,var(--live) 14%,transparent)}
  .qz input{width:18px;height:18px;accent-color:var(--navy)}</style>`,
  on(m){
    const outline = () => {
      const pct = flat.length ? Math.round(done.size/flat.length*100) : 0;
      m.querySelector('#lbar').style.width = pct+'%'; m.querySelector('#lpct').textContent = num(pct)+'%';
      m.querySelector('#lout').innerHTML = S.groups.map((g,gi)=>`<details ${flat.find(x=>x.id===cur)?.gi===gi||S.mode==='flat'?'open':''}><summary><span class="n">${num(gi+1)}</span><span class="t">${esc(g.title)}<br><small>${num(g.items.filter(x=>done.has(x.id)).length)}/${num(g.items.length)}</small></span></summary>
        <div>${g.items.map(x=>`<button type="button" class="litem ${CLASSY(x)?'':'sub'}" data-it="${x.id}" aria-current="${x.id===cur}">${I[ICON[x.type]]}<span>${esc(x.title)}</span>${done.has(x.id)?`<span class="ck">${I.check}</span>`:''}</button>`).join('')}</div></details>`).join('') || `<p style="padding:18px" class="muted">${t('b_empty')}</p>`;
    };
    const go = d => { const i = flat.findIndex(x=>x.id===cur); const n = flat[i+d]; if(n){ cur=n.id; draw(); m.querySelector('#lmain').scrollIntoView({block:'start',behavior:'smooth'}); } };
    const finish = id => { done.add(id); A.store.set(key,[...done]); outline(); };
    const navBtns = x => `<div style="display:flex;gap:10px;justify-content:space-between;flex-wrap:wrap;margin-block-start:22px">
      <button class="btn ghost" type="button" data-go="-1">${t('prev')}</button>
      ${x.type!=='quiz'&&x.type!=='assign'?`<button class="btn ${done.has(x.id)?'ghost':''}" type="button" data-done="${x.id}">${done.has(x.id)?t('done_mark'):t('mark_done')}</button>`:''}
      <button class="btn gold" type="button" data-go="1">${t('next')}</button></div>`;
    const view = x => {
      const head = `<div style="display:flex;gap:10px;align-items:center;margin-block-end:14px"><span class="chip" style="display:inline-flex;gap:6px;align-items:center"><span style="width:16px;height:16px;display:inline-flex;color:var(--khaki)">${I[ICON[x.type]]}</span>${t('it_'+x.type)}</span>${x.dur?`<span class="small muted">${t('min',{n:x.dur})}</span>`:''}</div><h2 style="font-size:clamp(22px,2.4vw,30px);margin-block-end:18px">${esc(x.title)}</h2>`;
      if(x.type==='video') return head + `<div class="player"><button class="big" type="button" id="pplay" aria-label="${t('it_video')}">${I.play.replace('<circle cx="12" cy="12" r="9"/>','')}</button><div class="pbar"><i id="pfill"></i></div></div><p class="small muted" style="margin-block-start:10px">${t('vid_note')}</p>` + navBtns(x);
      if(x.type==='live'){ const ts = c.sched ? APP.classTimes(c)[0] : null;
        return head + `<div class="card next-class" style="display:grid;gap:8px"><span class="small" style="color:#AFBDCD">${t('next_class')}</span><div class="when">${ts?esc(APP.wdayName(ts.d))+' · '+esc(ts.time):'—'}</div><span class="small" style="color:#AFBDCD">${t('class_on')} · ${esc(APP.tz())}</span>
          <div><button class="btn gold" type="button" data-soon>${t('join')}</button></div></div><p class="small muted" style="margin-block-start:10px">${t('live_note')}</p>` + navBtns(x); }
      if(x.type==='pdf') return head + `<div class="card" style="display:flex;gap:16px;align-items:center"><span style="width:52px;height:52px;color:var(--khaki);flex:none">${I.pdf}</span><div style="flex:1"><b>${esc(x.title)}</b><div class="small muted">PDF</div></div><button class="btn sm" type="button" data-soon>${t('download')}</button></div>` + navBtns(x);
      if(x.type==='link') return head + `<div class="card" style="display:flex;gap:16px;align-items:center"><span style="width:44px;height:44px;color:var(--khaki);flex:none">${I[x.kind==='wa'?'wa':'link']}</span><div style="flex:1"><b>${esc(x.title)}</b><div class="small muted">${t('link_note')}</div></div><button class="btn sm" type="button" data-soon>${t('open_link')}</button></div>` + navBtns(x);
      if(x.type==='text') return head + `<div class="card"><p>${esc(x.body||'')}</p></div>` + navBtns(x);
      if(x.type==='quiz'){ const qs=(x.qs||[]).map((q,i)=>shuffle(q,i+(x.k||0)));
        return head + `<form class="qz" id="qz" novalidate>${qs.map((q,i)=>`<fieldset><legend>${num(i+1)}. ${esc(tx(q.q))}</legend>${q.o.map((o,j)=>`<label data-q="${i}" data-o="${j}"><input type="radio" name="q${i}" value="${j}"> ${esc(tx(o))}</label>`).join('')}</fieldset>`).join('')}
          <div id="qres" aria-live="polite"></div><div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" type="submit">${t('q_submit')}</button></div><p class="small muted">${t('q_sample')} · ${t('f_pass')}: ${num(x.pass||60)}</p></form>` + navBtns(x); }
      if(x.type==='assign') return head + `<div class="card" style="display:grid;gap:16px">
          <div><h3 style="font-size:17px;margin-block-end:6px">${t('a_inst')}</h3><p class="muted">${esc(x.inst||'')}</p></div>
          ${(x.att||[]).length?`<div><h3 style="font-size:17px;margin-block-end:8px">${t('a_files')}</h3><div style="display:grid;gap:8px">${x.att.map(a=>`<button type="button" class="opt" data-soon style="justify-content:flex-start"><span style="width:22px;height:22px;color:var(--khaki);display:inline-flex">${I[a.k==='pdf'?'pdf':a.k==='link'?'link':'text']}</span><b>${esc(a.v)}</b></button>`).join('')}</div></div>`:''}
          <div class="chips">${x.due?`<span class="chip">${t('a_due',{n:x.due})}</span>`:''}${x.marks?`<span class="chip">${t('a_marks',{n:x.marks})}</span>`:''}</div>
          <form id="asub" style="display:grid;gap:12px" novalidate><div class="field"><label for="atext">${t('a_your')}</label><textarea id="atext"></textarea></div>
            <div class="field"><label for="afile">${t('a_file')}</label><input id="afile" type="file" accept=".pdf,image/*"></div>
            <div><button class="btn gold" type="submit">${t('a_submit')}</button></div><div id="aout" aria-live="polite"></div></form></div>` + navBtns(x);
      return head + navBtns(x);
    };
    const draw = () => {
      outline();
      const x = flat.find(y=>y.id===cur); const main = m.querySelector('#lmain');
      if(!x){ main.innerHTML = `<div class="empty">${t('b_empty')}</div>`; return; }
      main.innerHTML = view(x);
      main.querySelector('#pplay')?.addEventListener('click',()=>{ main.querySelector('#pfill').style.width='100%'; A.toast(t('vid_note')); setTimeout(()=>finish(x.id),400); });
      main.querySelector('#qz')?.addEventListener('submit', e => { e.preventDefault();
        const qs=(x.qs||[]).map((q,i)=>shuffle(q,i+(x.k||0))); const f=e.target;
        const ans = qs.map((_,i)=>f.querySelector(`input[name=q${i}]:checked`));
        if(ans.some(a=>!a)){ f.querySelector('#qres').innerHTML=`<div class="notice">${I.info}<span>${t('q_answer')}</span></div>`; return; }
        let right=0; qs.forEach((q,i)=>{ const v=+ans[i].value; if(v===q.a) right++;
          f.querySelectorAll(`label[data-q="${i}"]`).forEach(l=>{ const o=+l.dataset.o; l.classList.toggle('right',o===q.a); l.classList.toggle('wrong',o===v&&v!==q.a); }); });
        const pass = right/qs.length*100 >= (x.pass||60);
        f.querySelector('#qres').innerHTML = `<div class="notice" style="flex-direction:column;gap:4px"><b style="color:${pass?'var(--ok)':'var(--live)'};font-size:18px">${t('q_score',{x:num(right),n:qs.length})}</b><span>${pass?t('q_pass'):t('q_fail',{n:x.pass||60})}</span></div>`;
        f.querySelector('button[type=submit]').textContent = t('q_retry');
        if(pass) finish(x.id);
      });
      main.querySelector('#asub')?.addEventListener('submit', e => { e.preventDefault();
        const txt = e.target.querySelector('#atext').value.trim(), fl = e.target.querySelector('#afile').files.length;
        if(!txt && !fl){ e.target.querySelector('#aout').innerHTML=`<div class="notice">${I.info}<span>${t('required')}</span></div>`; return; }
        e.target.querySelector('#aout').innerHTML=`<div class="notice">${I.check}<span>${t('a_done2')}</span></div>`; finish(x.id); });
    };
    m.addEventListener('click', e => {
      const it=e.target.closest('[data-it]'); if(it){ cur=it.dataset.it; draw(); if(innerWidth<900) m.querySelector('#lmain').scrollIntoView({behavior:'smooth'}); return; }
      const g=e.target.closest('[data-go]'); if(g){ go(+g.dataset.go); return; }
      const d=e.target.closest('[data-done]'); if(d){ finish(d.dataset.done); draw(); return; }
      if(e.target.closest('[data-soon]')) A.toast(t('soon'));
    });
    draw();
  }};
};

/* ---- course builder ---- */
const TYPES_MS = ['video','live','pdf','link','quiz','assign'];
const TYPES_AFTER = ['quiz','assign','pdf','link'];
function editor(x){
  const f = (id,label,val='',type='text',extra='') => `<div class="field"><label for="${id}">${label}</label><input id="${id}" type="${type}" value="${esc(val)}" ${extra}></div>`;
  let body = f('e-title', t('f_title'), x.type==='quiz'||CLASSY(x)&&!x.title ? x.title||'' : x.title||'');
  if(x.type==='video') body += f('e-url',t('f_vid_url'),x.url||'','url','dir="ltr"') + f('e-dur',t('f_dur'),x.dur||'','number','min="1"') + `<label style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="e-free" ${x.free?'checked':''}> ${t('f_free')}</label>`;
  if(x.type==='live') body += f('e-when',t('f_when'),x.when||'','datetime-local') + f('e-url',t('f_meet'),x.url||'','url','dir="ltr"') + f('e-dur',t('f_dur'),x.dur||60,'number','min="1"');
  if(x.type==='pdf') body += `<div class="field"><label for="e-file">${t('f_file')}</label><input id="e-file" type="file" accept=".pdf">${x.file?`<span class="hint">${esc(x.file)}</span>`:''}</div>` + f('e-url',t('f_or_url'),x.url||'','url','dir="ltr"');
  if(x.type==='link') body += `<div class="field"><label for="e-kind">${t('f_kind')}</label><select id="e-kind">${['wa','tg','fb','web'].map(k=>`<option value="${k}" ${x.kind===k?'selected':''}>${t('k_'+k)}</option>`).join('')}</select></div>` + f('e-url',t('f_url'),x.url||'','url','dir="ltr"');
  if(x.type==='quiz') body += f('e-pass',t('f_pass'),x.pass||60,'number','min="0" max="100"') + `<div id="e-qs" style="display:grid;gap:12px"></div><button type="button" class="btn ghost sm" id="e-addq" style="justify-self:start">${I.plus.replace('<svg','<svg style="width:18px;height:18px"')}${t('f_add_q')}</button>`;
  if(x.type==='assign') body += `<div class="field"><label for="e-inst">${t('f_inst')}</label><textarea id="e-inst">${esc(x.inst||'')}</textarea></div>
    <div class="field"><span style="font-weight:600;font-size:15px;color:var(--brand-ink)">${t('f_att')}</span><div id="e-att" style="display:grid;gap:8px"></div>
    <div class="seg"><button type="button" data-att="pdf">+ PDF</button><button type="button" data-att="link">+ ${t('it_link')}</button><button type="button" data-att="text">+ ${t('it_text')}</button></div></div>
    <div class="form">${f('e-due',t('f_due'),x.due||3,'number','min="0"')}${f('e-marks',t('f_marks'),x.marks||10,'number','min="0"')}</div>`;
  return `<h3>${t('b_edit')}: ${t('it_'+x.type)}</h3><form id="eform" style="display:grid;gap:14px" novalidate>${body}
    <div class="acts"><button type="button" class="btn ghost" data-close>${t('b_cancel')}</button><button type="submit" class="btn">${t('b_save')}</button></div></form>`;
}
P.builder = () => ({ title:t('builder'), nav:'builder', h: A.ph(t('builder'), t('b_lead'), 'منهج', [[null,t('builder')]]) + `
  <section class="band"><div class="wrap" style="display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:24px;align-items:start" id="bgrid"><div style="display:grid;gap:22px" id="bmain"></div>
    <aside class="card" style="position:sticky;top:88px;display:grid;gap:14px" id="bside"></aside></div></section>
  <style>@media(max-width:960px){#bgrid{grid-template-columns:minmax(0,1fr)!important}#bside{position:static!important}}
  .brow{display:flex;gap:10px;align-items:center;padding:10px 12px;border:1px solid var(--line);border-radius:12px;background:var(--card)}
  .brow.sub{margin-inline-start:28px;background:var(--paper)}.brow .ic{width:34px;height:34px;flex:none;border-radius:10px;display:grid;place-items:center;background:var(--paper);color:var(--khaki)}
  .brow.sub .ic{background:var(--card)}.brow .ic svg{width:18px;height:18px}.brow .tt{flex:1;line-height:1.3}.brow .tt small{display:block;color:var(--ink-2);font-size:13px}
  .brow .acts{display:flex;gap:2px}.brow .acts button{width:36px;height:36px;border:0;background:none;border-radius:8px;cursor:pointer;color:var(--ink-2);display:grid;place-items:center}
  .brow .acts button:hover{background:var(--paper);color:var(--brand-ink)}.brow .acts svg{width:17px;height:17px}
  .addbar{display:flex;flex-wrap:wrap;gap:6px}.addbar button{display:inline-flex;align-items:center;gap:6px;min-height:38px;padding:4px 12px;border:1px dashed var(--line);border-radius:999px;background:none;cursor:pointer;font-size:14px;color:var(--brand-ink)}
  .addbar button:hover{border-color:var(--khaki);border-style:solid}.addbar svg{width:16px;height:16px;color:var(--khaki)}
  .after{display:none;margin-inline-start:44px}.after.open{display:flex}</style>`,
  on(m){
    const counts = () => { const all=B.groups.flatMap(g=>g.items); return {ms:B.mode==='ms'?B.groups.length:0, cls:all.filter(CLASSY).length, qz:all.filter(x=>x.type==='quiz').length, as:all.filter(x=>x.type==='assign').length, res:all.filter(x=>x.type==='pdf'||x.type==='link').length}; };
    const newItem = type => { const x={id:nid(), type, title:''};
      if(type==='live') x.dur=60; if(type==='video') x.dur=20; if(type==='link') x.kind='wa';
      if(type==='quiz'){ x.pass=60; x.qs=[{q:'',o:['','','',''],a:0}]; }
      if(type==='assign'){ x.title=t('assign'); x.inst=''; x.att=[]; x.due=3; x.marks=10; }
      return x; };
    const insert = (gi, idx, type) => { const g=B.groups[gi]; const x=newItem(type); g.items.splice(idx,0,x);
      if(CLASSY(x) && B.autoQuiz) g.items.splice(idx+1,0,newItem('quiz'));
      saveB(); draw(); openEdit(gi, x.id); };
    const draw = () => {
      if(B.mode==='flat' && B.groups.length>1){ B.groups=[{id:nid(),title:'',items:B.groups.flatMap(g=>g.items)}]; }
      if(!B.groups.length) B.groups=[{id:nid(),title:'',items:[]}];
      let k=0;
      const rows = (g,gi) => g.items.map((x,i)=>{ if(CLASSY(x)) k++; const kk=k;
        const sub = !CLASSY(x) && !(B.mode==='ms' && x.type==='assign' && i===g.items.length-1);
        const label = x.type==='quiz' ? (x.title||t('quiz_n',{n:kk||1})) : CLASSY(x) ? t('class_n',{n:kk})+(x.title?': '+x.title:'') : (x.title||t('it_'+x.type));
        const meta = x.type==='quiz' ? t('f_qs',{n:(x.qs||[]).length})+' · '+t('f_pass')+' '+num(x.pass||60)
          : x.type==='assign' ? (i===g.items.length-1 && B.mode==='ms' ? t('pl_ms') : t('pl_class',{x:t('class_n',{n:kk||1})}))+' · '+t('a_marks',{n:x.marks||0})
          : CLASSY(x) ? t('it_'+x.type)+(x.dur?' · '+t('min',{n:x.dur}):'') : t('it_'+x.type);
        return `<div class="brow ${sub?'sub':''}"><span class="ic">${I[ICON[x.type]]}</span><span class="tt">${esc(label)}<small>${esc(meta)}</small></span>
          <span class="acts"><button type="button" title="${t('b_add_after')}" aria-label="${t('b_add_after')}" data-after="${gi}|${i}">${I.plus}</button>
          <button type="button" title="${t('b_edit')}" aria-label="${t('b_edit')}" data-edit="${gi}|${x.id}">${I.edit}</button>
          <button type="button" title="${t('b_up')}" aria-label="${t('b_up')}" data-mv="${gi}|${i}|-1">${I.up}</button>
          <button type="button" title="${t('b_down')}" aria-label="${t('b_down')}" data-mv="${gi}|${i}|1">${I.dn}</button>
          <button type="button" title="${t('b_del')}" aria-label="${t('b_del')}" data-del="${gi}|${i}">${I.trash}</button></span></div>
          <div class="addbar after" id="af-${gi}-${i}">${TYPES_AFTER.map(ty=>`<button type="button" data-ins="${gi}|${i+1}|${ty}">${I[ICON[ty]]}${t('it_'+ty)}</button>`).join('')}</div>`; }).join('');
      m.querySelector('#bmain').innerHTML = `
        <div class="card" style="display:grid;gap:14px"><h3 style="margin:0">${t('b_basics')}</h3>
          <div class="form"><div class="field full"><label for="b-title">${t('b_title')}</label><input id="b-title" value="${esc(B.title)}"></div>
            <div class="field"><label for="b-prog">${t('program')}</label><select id="b-prog">${D.PROGRAMS.map(p=>`<option value="${p.id}" ${B.p===p.id?'selected':''}>${esc(tx(p.name))}</option>`).join('')}</select></div>
            <div class="field"><label for="b-fmt">${t('format')}</label><select id="b-fmt"><option value="live" ${B.f==='live'?'selected':''}>${t('f_live')}</option><option value="rec" ${B.f==='rec'?'selected':''}>${t('f_rec')}</option></select></div>
            <div class="field"><label for="b-len">${t('length')}</label><select id="b-len"><option value="4" ${B.m==4?'selected':''}>${t('m4')}</option><option value="6" ${B.m==6?'selected':''}>${t('m6')}</option></select></div></div></div>
        <div class="card" style="display:grid;gap:14px"><h3 style="margin:0">${t('b_struct')}</h3>
          <div class="cols2" style="gap:12px">${[['ms','b_ms','grid'],['flat','b_flat','text']].map(([v,k,ic])=>`<button type="button" class="opt" data-mode="${v}" aria-pressed="${B.mode===v}" style="justify-content:flex-start;gap:14px;text-align:start"><span style="width:28px;height:28px;color:var(--khaki);display:inline-flex;flex:none">${I[ic]}</span><span><b>${t(k)}</b><br><span class="small muted">${t(k+'_d')}</span></span></button>`).join('')}</div>
          <label style="display:flex;gap:10px;align-items:center;min-height:44px;cursor:pointer"><input type="checkbox" id="b-aq" ${B.autoQuiz?'checked':''} style="width:20px;height:20px"> ${t('b_autoquiz')}</label></div>
        <div style="display:grid;gap:16px"><h3 style="margin:0">${t('b_content')}</h3>
          ${B.groups.map((g,gi)=>`<div class="card" style="display:grid;gap:10px;padding:16px">
            ${B.mode==='ms'?`<div style="display:flex;gap:10px;align-items:center"><span class="ava sm" style="--pc:var(--navy);font-family:var(--f-body);font-size:15px">${num(gi+1)}</span>
              <input aria-label="${t('b_ms_title')}" data-gt="${gi}" value="${esc(g.title)}" placeholder="${t('ms_n',{n:gi+1})}" style="flex:1;min-height:44px;border:1px solid var(--line);border-radius:10px;padding:6px 12px;background:var(--card);font-size:16px;font-weight:600">
              <button type="button" class="icon-btn" data-gdel="${gi}" aria-label="${t('b_del')}" style="width:38px;height:38px">${I.trash}</button></div>`:''}
            ${g.items.length ? rows(g,gi) : `<p class="muted small">${t('b_empty')}</p>`}
            <div class="addbar" style="margin-block-start:6px">${(B.mode==='ms'?TYPES_MS:['video','live','pdf','link','assign']).map(ty=>`<button type="button" data-ins="${gi}|${g.items.length}|${ty}">${I.plus}${B.mode==='flat'&&CLASSY({type:ty})?t('b_add_class')+' · ':''}${t('it_'+ty)}</button>`).join('')}</div></div>`).join('')}
          ${B.mode==='ms'?`<button type="button" class="btn ghost" id="b-addms" style="justify-self:start">${I.plus.replace('<svg','<svg style="width:18px;height:18px"')}${t('b_add_ms')}</button>`:''}</div>`;
      const n = counts();
      m.querySelector('#bside').innerHTML = `<h3 style="margin:0">${t('b_summary')}</h3>
        <div class="facts" style="grid-template-columns:1fr 1fr">${(B.mode==='ms'?[['sum_ms',n.ms]]:[]).concat([['sum_cls',n.cls],['sum_qz',n.qz],['sum_as',n.as],['sum_res',n.res]]).map(([k,v])=>`<div><span>${t(k)}</span><b>${num(v)}</b></div>`).join('')}</div>
        <a class="btn" href="#learn-draft">${t('b_preview')}</a>
        <button class="btn ghost" type="button" id="b-pub">${t('b_publish')}</button>
        <p class="small muted">${t('b_saved')}. ${t('b_pub_note')}</p>
        <button class="link small" type="button" id="b-reset" style="background:none;border:0;border-block-end:1.5px solid var(--khaki);padding:0;justify-self:start;cursor:pointer">${t('b_reset')}</button>`;
    };
    const find = (gi,id) => B.groups[gi].items.find(x=>x.id===id);
    function openEdit(gi,id){
      const x = find(gi,id); if(!x) return;
      A.modal(editor(x));
      const box = document.querySelector('#modal .box');
      const qsBox = box.querySelector('#e-qs'), attBox = box.querySelector('#e-att');
      let qs = x.qs ? JSON.parse(JSON.stringify(x.qs)) : [], att = x.att ? JSON.parse(JSON.stringify(x.att)) : [];
      const drawQs = () => { if(!qsBox) return; qsBox.innerHTML = qs.map((q,i)=>`<fieldset style="border:1px solid var(--line);border-radius:12px;padding:12px;display:grid;gap:8px;margin:0"><legend class="small" style="padding-inline:6px">${t('f_q')} ${num(i+1)}</legend>
        <input data-qq="${i}" value="${esc(q.q)}" placeholder="${t('f_q')}" style="min-height:44px;border:1px solid var(--line);border-radius:10px;padding:6px 10px;background:var(--card);font-size:16px">
        ${q.o.map((o,j)=>`<label style="display:flex;gap:8px;align-items:center"><input type="radio" name="qa${i}" data-qa="${i}|${j}" ${q.a===j?'checked':''} title="${t('f_correct')}" style="width:18px;height:18px"><input data-qo="${i}|${j}" value="${esc(o)}" placeholder="${t('f_opt',{n:j+1})}" style="flex:1;min-height:40px;border:1px solid var(--line);border-radius:10px;padding:4px 10px;background:var(--card);font-size:16px"></label>`).join('')}
        <span class="small muted">${t('f_correct')}: ${num(q.a+1)}</span>${qs.length>1?`<button type="button" class="link small" data-qdel="${i}" style="background:none;border:0;justify-self:start;cursor:pointer;color:var(--live)">${t('b_del')}</button>`:''}</fieldset>`).join(''); };
      const drawAtt = () => { if(!attBox) return; attBox.innerHTML = att.map((a,i)=>`<div style="display:flex;gap:8px;align-items:center"><span style="width:22px;height:22px;color:var(--khaki);display:inline-flex;flex:none">${I[a.k==='pdf'?'pdf':a.k==='link'?'link':'text']}</span>
        <input data-av="${i}" value="${esc(a.v)}" placeholder="${a.k==='link'?'https://':t('f_title')}" style="flex:1;min-height:40px;border:1px solid var(--line);border-radius:10px;padding:4px 10px;background:var(--card);font-size:16px">
        <button type="button" class="icon-btn" data-adel="${i}" aria-label="${t('b_del')}" style="width:36px;height:36px">${I.x}</button></div>`).join(''); };
      drawQs(); drawAtt();
      box.addEventListener('input', e => { const d=e.target.dataset;
        if(d.qq) qs[+d.qq].q=e.target.value; if(d.qo){ const [i,j]=d.qo.split('|').map(Number); qs[i].o[j]=e.target.value; } if(d.av) att[+d.av].v=e.target.value; });
      box.addEventListener('change', e => { const d=e.target.dataset; if(d.qa){ const [i,j]=d.qa.split('|').map(Number); qs[i].a=j; drawQs(); } });
      box.addEventListener('click', e => {
        if(e.target.closest('#e-addq')){ qs.push({q:'',o:['','','',''],a:0}); drawQs(); }
        const qd=e.target.closest('[data-qdel]'); if(qd){ qs.splice(+qd.dataset.qdel,1); drawQs(); }
        const ad=e.target.closest('[data-att]'); if(ad){ const k=ad.dataset.att; att.push({k,v:k==='pdf'?t('notes_pdf'):k==='link'?'':''}); drawAtt(); }
        const ax=e.target.closest('[data-adel]'); if(ax){ att.splice(+ax.dataset.adel,1); drawAtt(); }
      });
      box.querySelector('#eform').addEventListener('submit', e => { e.preventDefault();
        const v = id => box.querySelector('#'+id);
        x.title = v('e-title').value.trim();
        if(v('e-url')) x.url = v('e-url').value.trim();
        if(v('e-dur')) x.dur = +v('e-dur').value || undefined;
        if(v('e-free')) x.free = v('e-free').checked;
        if(v('e-when')) x.when = v('e-when').value;
        if(v('e-kind')) x.kind = v('e-kind').value;
        if(v('e-file') && v('e-file').files[0]) x.file = v('e-file').files[0].name;
        if(x.type==='quiz'){ x.pass = Math.min(100,Math.max(0,+v('e-pass').value||60)); x.qs = qs.filter(q=>q.q.trim() && q.o.filter(o=>o.trim()).length>=2).map(q=>({...q,o:q.o.map(o=>o.trim()||'—')})); }
        if(x.type==='assign'){ x.inst=v('e-inst').value.trim(); x.att=att.filter(a=>a.v.trim()); x.due=+v('e-due').value||0; x.marks=+v('e-marks').value||0; }
        saveB(); A.closeModal(); draw(); A.toast(t('b_saved'));
      });
    }
    m.addEventListener('click', e => {
      const g = s => e.target.closest(s);
      if(g('[data-mode]')){ B.mode=g('[data-mode]').dataset.mode; if(B.mode==='ms' && B.groups.length===1 && !B.groups[0].title) B.groups[0].title=t('ms_n',{n:1}); saveB(); draw(); return; }
      if(g('[data-ins]')){ const [gi,idx,ty]=g('[data-ins]').dataset.ins.split('|'); insert(+gi,+idx,ty); return; }
      if(g('[data-after]')){ const [gi,i]=g('[data-after]').dataset.after.split('|'); m.querySelector(`#af-${gi}-${i}`).classList.toggle('open'); return; }
      if(g('[data-edit]')){ const [gi,id]=g('[data-edit]').dataset.edit.split('|'); openEdit(+gi,id); return; }
      if(g('[data-mv]')){ const [gi,i,d]=g('[data-mv]').dataset.mv.split('|').map(Number); const it=B.groups[gi].items; const j=i+d; if(j<0||j>=it.length) return; [it[i],it[j]]=[it[j],it[i]]; saveB(); draw(); return; }
      if(g('[data-del]')){ const [gi,i]=g('[data-del]').dataset.del.split('|').map(Number); B.groups[gi].items.splice(i,1); saveB(); draw(); return; }
      if(g('[data-gdel]')){ B.groups.splice(+g('[data-gdel]').dataset.gdel,1); saveB(); draw(); return; }
      if(g('#b-addms')){ B.groups.push({id:nid(), title:'', items:[]}); saveB(); draw(); return; }
      if(g('#b-pub')){ A.toast(t('b_pub_note')); return; }
      if(g('#b-reset')){ B = exampleDraft(); saveB(); draw(); return; }
    });
    m.addEventListener('input', e => {
      const id=e.target.id, d=e.target.dataset;
      if(id==='b-title') B.title=e.target.value; if(d.gt!=null) B.groups[+d.gt].title=e.target.value;
      saveB();
    });
    m.addEventListener('change', e => { const id=e.target.id;
      if(id==='b-prog') B.p=e.target.value; if(id==='b-fmt') B.f=e.target.value; if(id==='b-len') B.m=+e.target.value; if(id==='b-aq') B.autoQuiz=e.target.checked; saveB(); });
    draw();
  }});
})();
