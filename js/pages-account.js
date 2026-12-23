/* Student profile, login, certificate check, admission, about, FAQ, contact */
(() => {
const A = APP, {D,I,t,tx,num,esc,money} = A;
const P = window.PAGE;
const S = D.STUDENT;

/* ---- Profile ---- */
P.profile = () => {
  const enrolled = S.enrolled.map(e=>({...e, c:A.course(e.c)}));
  const live = enrolled.filter(e=>e.c.sched);
  const next = live[0] ? APP.classTimes(live[0].c)[0] : null;
  const week = live.flatMap(e=>APP.classTimes(e.c).map(x=>({...x,c:e.c}))).sort((a,b)=>a.d-b.d);
  const seed = [3,0,1,2,0,3,2,1,0,2,3,1,0,0,2];
  const heat = [...Array(105)].map((_,i)=>{ const v=(seed[i%15]+Math.floor(i/15)*2+i)%5; return `<i class="${v>=4?'l3':v===3?'l2':v===2?'l1':''}"></i>`; }).join('');
  const badges = [['b1','award',1],['b2','star',1],['b3','book',1],['b4','check',1],['b5','heart',0],['b6','award',0]];
  return { title:t('profile'), nav:'profile', h:`
  <section class="pf-head"><div class="wrap">
    <span class="ava lg">${esc(S.ini)}</span>
    <div class="who"><h1>${t('welcome',{x:tx(S.name)})}</h1><p>${esc(tx(S.place))} · ${t('member_since',{x:num(S.since).replace(/[,٬]/g,'')})} · <span dir="ltr">${esc(S.id)}</span></p></div>
    <div class="pf-stats">
      <div><b>${num(enrolled.length)}</b><span>${t('my_courses')}</span></div><div><b>${num(S.done.length)}</b><span>${t('certs')}</span></div>
      <div><b>${num(S.streak)}</b><span>${t('streak')}</span></div><div><b>${num(S.hours)}</b><span>${t('hours')}</span></div></div>
  </div></section>
  <section class="band" style="padding-block-start:28px"><div class="wrap">
    <div class="notice" style="margin-block-end:22px">${I.info}<span>${t('sample_student')}</span></div>
    <div class="pf">
      <div class="col">
        ${next?`<div class="card next-class"><span class="small" style="color:#AFBDCD">${t('next_class')}</span><h3>${esc(tx(live[0].c.t))}</h3>
          <div class="when">${esc(APP.wdayName(next.d))} · ${esc(next.time)}</div><p class="small" style="color:#AFBDCD;margin-block-end:14px">${t('class_on')} · ${esc(APP.tz())}</p>
          <button class="btn gold" type="button" data-soon>${I.video.replace('<svg','<svg style="width:20px;height:20px"')}${t('join')}</button></div>`:''}
        <div class="card"><div class="card-head"><h3>${t('my_courses')}</h3><a class="link small" href="#courses">${t('all_courses')}</a></div>
          ${enrolled.map(e=>`<div class="prog-row"><span class="sq" style="--pc:${A.prog(e.c.p).pc}">${esc(e.c.w.replace(/^ال/,'').slice(0,1))}</span>
            <div><b>${esc(tx(e.c.t))}</b><small>${esc(tx(A.prog(e.c.p).short))} · ${t('done_pct',{n:e.p})}</small><div class="bar"><i style="width:${e.p}%"></i></div></div>
            <a class="btn sm" href="#learn-${e.c.id}">${t('cont')}</a></div>`).join('')}
          ${S.done.map(d=>{ const c=A.course(d.c); return `<div class="prog-row"><span class="sq" style="--pc:${A.prog(c.p).pc}">${esc(c.w.replace(/^ال/,'').slice(0,1))}</span><div><b>${esc(tx(c.t))}</b><small>${t('completed')} · ${t('score',{n:d.score})}</small></div><span class="ring" style="--p:100"><span>${I.check.replace('<svg','<svg style="width:18px;height:18px;color:var(--ok)"')}</span></span></div>`; }).join('')}
        </div>
        <div class="card"><div class="card-head"><h3>${t('activity')}</h3><span class="small muted">${t('streak')}: ${num(S.streak)}</span></div><div class="heat" style="grid-auto-flow:column;grid-template-rows:repeat(7,auto)">${heat}</div></div>
        <div class="card"><div class="card-head"><h3>${t('orders')}</h3></div>
          <div class="agenda">${[[A.course('arabic-level-2'),'paid'],[A.course('tajwid-recitation'),'due'],[A.book('daily-5-arabic-words'),'paid']].map(([o,s])=>`<div><span style="flex:1">${esc(tx(o.t))}</span><span class="price" style="font-size:15px">${money(o.bdt,o.usd)}</span><span class="chip" style="color:${s==='paid'?'var(--ok)':'var(--live)'}">${t(s)}</span></div>`).join('')}</div></div>
      </div>
      <div class="col">
        <div class="card"><div class="card-head"><h3>${t('this_week')}</h3><span class="small muted">${esc(APP.tz())}</span></div>
          <div class="agenda">${week.map(x=>`<div><time>${esc(x.time)}</time><span>${esc(tx(x.c.t))}<small>${esc(APP.wdayName(x.d))}</small></span></div>`).join('')}</div></div>
        <div class="card"><div class="card-head"><h3>${t('certs')}</h3><a class="link small" href="#verify">${t('verify')}</a></div>
          ${S.done.map(d=>{ const c=A.course(d.c); return `<div class="cert"><span class="seal">${I.award}</span><div><b>${esc(tx(c.t))}</b><small dir="ltr">${esc(d.no)}</small></div><button class="btn ghost sm" type="button" data-soon>${t('download')}</button></div>`; }).join('')}</div>
        <div class="card"><div class="card-head"><h3>${t('badges')}</h3></div><div class="badges">${badges.map(([k,ic,on])=>`<div class="${on?'':'off'}">${I[ic]}<span>${t(k)}</span></div>`).join('')}</div></div>
        <div class="card"><div class="card-head"><h3>${t('my_books')}</h3><a class="link small" href="#store">${t('store')}</a></div>
          ${['daily-5-arabic-words','masnun-duas'].map(id=>{ const b=A.book(id); return `<div class="line" style="padding-block:10px"><span class="mini" style="--bc:${b.bc};width:42px;height:58px"></span><div class="info"><b>${esc(tx(b.t))}</b><span>${t('ebook')}</span></div><button class="btn ghost sm" type="button" data-soon>${t('read')}</button></div>`; }).join('')}</div>
        <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn ghost" type="button" data-soon>${t('edit_profile')}</button><a class="btn ghost" href="#login">${t('logout')}</a></div>
      </div>
    </div></div></section>`,
  on(m){ m.querySelectorAll('[data-soon]').forEach(b=>b.addEventListener('click',()=>A.toast(t('soon')))); } };
};

/* ---- Login ---- */
let lTab = 'in';
P.login = () => ({ title:t('login'), h:`<section class="auth">
  <div class="art">${A.pattern('lg-pat',56).replace('class="pat"','class="pat" style="position:absolute;inset:0;width:100%;height:100%;opacity:.07"')}
    <div style="position:relative"><p class="ar">طلب العلم فريضة على كل مسلم</p><h2 style="font-size:clamp(22px,2.4vw,30px)">${t('l_art')}</h2><p style="color:#AFBDCD;margin-block-start:8px">${t('l_art_src')}</p></div></div>
  <div class="box"><form id="lform" novalidate>
    <img src="img/mark.png" alt="" width="70" height="88" style="width:70px;height:auto">
    <div class="tabs" role="tablist" style="margin:0">${[['in','login'],['new','l_new']].map(([v,k])=>`<button type="button" role="tab" data-lt="${v}" aria-selected="${lTab===v}">${t(k)}</button>`).join('')}</div>
    <div class="field" data-new ${lTab==='new'?'':'hidden'}><label for="lname">${t('a_name')}</label><input id="lname" autocomplete="name"></div>
    <div class="field"><label for="lemail">${t('a_email')}</label><input id="lemail" type="email" autocomplete="email"></div>
    <div class="field"><label for="lpass">${t('l_pass')}</label><input id="lpass" type="password" autocomplete="current-password"></div>
    <button class="btn block" type="submit" id="lgo">${lTab==='in'?t('l_go'):t('l_create')}</button>
    <a class="link small" href="#login" data-soon style="justify-self:start">${t('l_forgot')}</a>
    <div class="muted small" style="text-align:center">${t('or')}</div>
    <button class="btn ghost block" type="button" data-soon>${I.globe.replace('<svg','<svg style="width:20px;height:20px"')}${t('l_google')}</button>
    <a class="btn gold block" href="#profile">${t('l_demo')}</a>
    <p class="small muted">${t('l_soon')}</p>
  </form></div></section>`,
  on(m){
    m.querySelectorAll('[data-lt]').forEach(b=>b.addEventListener('click',()=>{ lTab=b.dataset.lt;
      m.querySelectorAll('[data-lt]').forEach(x=>x.setAttribute('aria-selected',x===b)); m.querySelector('[data-new]').hidden = lTab!=='new';
      m.querySelector('#lgo').textContent = lTab==='in'?t('l_go'):t('l_create'); }));
    m.querySelectorAll('[data-soon]').forEach(b=>b.addEventListener('click',e=>{ e.preventDefault(); A.toast(t('l_soon')); }));
    m.querySelector('#lform').addEventListener('submit',e=>{ e.preventDefault(); A.toast(t('l_soon')); });
  }});

/* ---- Verify certificate ---- */
P.verify = () => ({ title:t('verify'), h: A.ph(t('verify'), t('v_lead'), 'شهادة', [[null,t('verify')]]) + `
  <section class="band"><div class="wrap" style="max-width:720px">
    <form class="card" id="vform" style="display:grid;gap:14px" novalidate>
      <div class="field"><label for="vno">${t('v_no')}</label><input id="vno" dir="ltr" placeholder="DOA-..." autocomplete="off"><span class="hint">${t('v_try')}</span></div>
      <button class="btn" type="submit">${t('v_go')}</button></form>
    <div id="vout" style="margin-block-start:18px" aria-live="polite"></div></div></section>`,
  on(m){
    m.querySelector('#vform').addEventListener('submit', e => { e.preventDefault();
      const v = m.querySelector('#vno').value.trim().toUpperCase(); const out = m.querySelector('#vout');
      if(!v){ out.innerHTML = `<div class="notice">${I.info}<span>${t('required')}</span></div>`; return; }
      if(v==='DOA-SAMPLE-001'){ const c=A.course('arabic-level-1');
        out.innerHTML = `<div class="card" style="display:flex;gap:16px;align-items:center"><span class="seal" style="flex:none;width:56px;height:56px;border-radius:50%;display:grid;place-items:center;background:color-mix(in srgb,var(--ok) 15%,transparent);color:var(--ok)">${I.check.replace('<svg','<svg style="width:28px;height:28px"')}</span>
          <div><b style="color:var(--ok)">${t('v_ok')}</b><div style="font-size:18px;font-weight:600;color:var(--brand-ink)">${esc(tx(S.name))}</div><div class="muted">${esc(tx(c.t))} · ${t('score',{n:91})}</div></div></div>`; return; }
      out.innerHTML = `<div class="notice">${I.info}<span>${t('v_wait')}</span></div><a class="btn" style="margin-block-start:12px" target="_blank" rel="noopener" href="${A.waLink(t('verify')+': '+v)}">${t('t_send')}</a>`;
    });
  }});

/* ---- Admission ---- */
const COUNTRIES = ['BD','IN','PK','SA','AE','QA','KW','OM','BH','EG','MY','ID','GB','US','CA','AU','IT','JP','ZZ'];
P.admission = () => {
  const pre = A.getPreset();
  const region = c => { if(c==='ZZ') return t('other'); try{ return new Intl.DisplayNames([A.LOCALE()],{type:'region'}).of(c); }catch(e){ return c; } };
  const opts = D.PROGRAMS.map(p=>`<optgroup label="${esc(tx(p.name))}">${D.COURSES.filter(c=>c.p===p.id).map(c=>`<option value="${c.id}" ${pre.enrol===c.id?'selected':''}>${esc(tx(c.t))}</option>`).join('')}</optgroup>`).join('')
    + `<optgroup label="Kidsland">${D.KIDS.map(k=>`<option value="kid:${k.id}" ${pre.enrol==='kid:'+k.id?'selected':''}>${esc(tx(k.t))}</option>`).join('')}</optgroup>`;
  return { title:t('admission'), h: A.ph(t('admission'), t('adm_lead'), 'القبول', [[null,t('admission')]]) + `
  <section class="band paper"><div class="wrap"><ol class="steps">${[1,2,3,4].map(i=>`<li><span class="num">${num(i)}</span><b>${t('st'+i)}</b><span>${t('st'+i+'d')}</span></li>`).join('')}</ol></div></section>
  <section class="band"><div class="wrap" style="max-width:860px" id="admWrap">
    <form class="card form" id="aform" novalidate>
      <div class="field full"><span style="font-weight:600;font-size:15px;color:var(--brand-ink)">${t('a_who')}</span>
        <div class="seg" role="radiogroup">${['bro','sis','child'].map(k=>`<label class="opt" style="padding:8px 14px;min-height:44px"><input type="radio" name="awho" id="awho-${k}" value="${k}" ${(pre.who||'bro')===k?'checked':''}> <b>${t('a_'+k)}</b></label>`).join('')}</div></div>
      <div class="field"><label for="aname">${t('a_name')} *</label><input id="aname" autocomplete="name" required></div>
      <div class="field"><label for="aemail">${t('a_email')}</label><input id="aemail" type="email" autocomplete="email"></div>
      <div class="field"><label for="awa">${t('a_wa')} *</label><input id="awa" type="tel" dir="ltr" autocomplete="tel" required><span class="hint">${t('a_wa_h')}</span></div>
      <div class="field"><label for="acountry">${t('a_country')} *</label><select id="acountry" required><option value="">${t('a_pick')}</option>${COUNTRIES.map(c=>`<option value="${c}">${esc(region(c))}</option>`).join('')}</select></div>
      <div class="field full"><label for="acourse">${t('a_course')} *</label><select id="acourse" required><option value="">${t('a_pick')}</option>${opts}</select></div>
      <div class="field full"><label for="anote">${t('a_note')}</label><textarea id="anote"></textarea></div>
      <div class="field full"><button class="btn gold" type="submit">${t('a_send')}</button><p class="small muted">${t('adm_hint')}</p></div>
    </form></div></section>`,
  on(m){
    const f = m.querySelector('#aform');
    f.addEventListener('submit', e => { e.preventDefault();
      let bad = null;
      ['aname','awa','acountry','acourse'].forEach(id=>{ const el=f.querySelector('#'+id); const ok=!!el.value.trim(); el.setAttribute('aria-invalid',!ok); el.style.borderColor=ok?'':'var(--live)'; if(!ok && !bad) bad=el; });
      if(bad){ bad.focus(); A.toast(t('required')); return; }
      const v = id => f.querySelector('#'+id).value.trim();
      const cs = f.querySelector('#acourse'); const who = f.querySelector('input[name=awho]:checked').value;
      const msg = `${t('admission')}\n${t('a_who')}: ${t('a_'+who)}\n${t('a_name')}: ${v('aname')}\n${t('a_wa')}: ${v('awa')}\n${t('a_country')}: ${f.querySelector('#acountry').selectedOptions[0].text}\n${t('a_course')}: ${cs.selectedOptions[0].text}${v('aemail')?'\n'+t('a_email')+': '+v('aemail'):''}${v('anote')?'\n'+v('anote'):''}`;
      m.querySelector('#admWrap').innerHTML = `<div class="card done"><div class="ok">${I.check}</div><h2 style="font-size:28px">${t('a_done')}</h2><p class="muted" style="margin-block:10px 18px">${t('a_done_d')}</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><a class="btn" href="${A.waLink(msg)}" target="_blank" rel="noopener">${I.wa.replace('<svg','<svg style="width:20px;height:20px"')}${t('t_send')}</a><button class="btn ghost" type="button" onclick="APP.render()">${t('a_again')}</button></div></div>`;
    });
  }};
};

/* ---- About, FAQ, contact ---- */
P.about = () => ({ title:t('about'), h: A.ph(t('about'), t('ab_lead'), 'الدراسة', [[null,t('about')]]) + `
  <section class="band"><div class="wrap cols2">
    <div><h2 style="margin-block-end:16px">${t('ab_1t')}</h2><p class="lead" style="color:var(--ink)">${t('ab_1')}</p></div>
    <div><h2 style="margin-block-end:16px">${t('ab_2t')}</h2><ul class="ticks" style="font-size:18px">${[1,2,3,4].map(i=>`<li>${t('ab_v'+i)}</li>`).join('')}</ul></div></div></section>
  <section class="band navy"><div class="wrap"><p class="quote">وَقُل رَّبِّ زِدْنِي عِلْمًا</p><p class="quote-src">${t('ayah_src')}</p>
    <div class="world"><div><b>${t('world_n')}</b><span>${t('f_countries')}</span></div><div><b>${num(4)}</b><span>${t('f_programs')}</span></div><div><b>${num(3)}</b><span>${t('f_langs')}</span></div></div></div></section>
  <section class="band"><div class="wrap" style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn" href="#teachers">${t('teachers')}</a><a class="btn ghost" href="#programs">${t('programs')}</a><a class="btn ghost" href="#contact">${t('contact')}</a></div></section>` });

P.faq = () => ({ title:t('faq'), h: A.ph(t('faq'), '', '؟', [[null,t('faq')]]) + `
  <section class="band"><div class="wrap faq" style="max-width:860px">${[1,2,3,4,5,6].map(i=>`<details ${i===1?'open':''}><summary>${t('q'+i)}</summary><p>${t('a'+i)}</p></details>`).join('')}
    <p style="margin-block-start:24px"><a class="btn" href="#contact">${t('contact')}</a></p></div></section>` });

const C_TOPICS = ['adm','pay','cls','cert','tut','don','other'];
P.contact = () => ({ title:t('contact'), h: A.ph(t('contact'), t('c_lead2'), 'تواصل', [[null,t('contact')]]) + `
  <section class="band"><div class="wrap">
    <div class="ccards">
      <article class="ccard wa"><span class="ci">${I.wa}</span><h3>${t('c_wa')}</h3><p class="ccd">${t('c_wa_d')}</p>
        <b class="cv" dir="ltr">${esc(D.WHATSAPP)}</b>
        <div class="ca"><a class="btn sm" href="${A.waLink()}" target="_blank" rel="noopener">${t('c_open')}</a><button type="button" class="btn sm ghost" data-copy="${esc(D.WHATSAPP)}">${I.copy}${t('man_copy')}</button></div></article>
      <article class="ccard"><span class="ci">${I.mail}</span><h3>${t('c_email')}</h3><p class="ccd">${t('c_email_d')}</p>
        <b class="cv" dir="ltr" style="font-size:16px;word-break:break-all">${esc(D.EMAIL)}</b>
        <div class="ca"><a class="btn sm" href="mailto:${esc(D.EMAIL)}">${t('c_email_btn')}</a><button type="button" class="btn sm ghost" data-copy="${esc(D.EMAIL)}">${I.copy}${t('man_copy')}</button></div></article>
      <article class="ccard"><span class="ci">${I.send}</span><h3>${t('c_tg')}</h3><p class="ccd">${t('c_tg_d')}</p>
        <b class="cv" dir="ltr">@ad_dirasah</b>
        <div class="ca"><a class="btn sm" href="${esc(D.TELEGRAM)}" target="_blank" rel="noopener">${t('c_tg_btn')}</a></div></article>
      <article class="ccard"><span class="ci" style="font-weight:800;font-size:14px">TrxID</span><h3>${t('c_pay')}</h3><p class="ccd">${t('c_pay_d')}</p>
        <b class="cv" dir="ltr">${esc(D.PAY_NUMBER)}</b>
        <div class="ca"><button type="button" class="btn sm ghost" data-copy="${esc(D.PAY_NUMBER)}">${I.copy}${t('man_copy')}</button><a class="btn sm ghost" href="#admission">${t('admission')}</a></div></article>
    </div>
    <div class="cols2 cbottom">
      <form class="card" id="cform" style="display:grid;gap:14px" novalidate>
        <h3 style="margin:0">${t('c_form_h')}</h3>
        <div><div class="small muted" style="margin-block-end:8px">${t('c_topic')}</div><div class="seg" role="radiogroup">${C_TOPICS.map((k,i)=>`<button type="button" data-ct="${k}" aria-pressed="${i===0}">${t('ct_'+k)}</button>`).join('')}</div></div>
        <div class="form">
          <div class="field"><label for="cname">${t('a_name')}</label><input id="cname" autocomplete="name"></div>
          <div class="field"><label for="cwa2">${t('a_wa')}</label><input id="cwa2" type="tel" dir="ltr" autocomplete="tel"></div>
          <div class="field full"><label for="cmsg">${t('c_msg')} *</label><textarea id="cmsg" placeholder="${esc(t('c_msg_ph'))}"></textarea></div>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" type="submit" data-via="wa">${I.wa}${t('c_send_wa')}</button><button class="btn ghost" type="submit" data-via="mail">${I.mail}${t('c_send_mail')}</button></div>
        <p class="small muted" style="margin:0">${t('c_form_n')}</p>
      </form>
      <div style="display:grid;gap:14px">
        <div class="card cinfo"><h3 style="margin:0 0 6px">${t('c_about_h')}</h3>
          <p class="muted" style="margin:0">${t('c_about_d')}</p>
          <ul><li>${I.globe}<span>${t('c_online')}</span></li><li>${I.users}<span>${t('c_countries')}</span></li><li>${I.book}<span>${t('c_langs')}</span></li></ul></div>
        <div class="card cinfo"><h3 style="margin:0 0 10px">${t('c_quick')}</h3>
          <div class="qlinks"><a href="#faq">${I.info}<span>${t('faq')}</span></a><a href="#admission">${I.award}<span>${t('admission')}</span></a><a href="#verify">${I.check}<span>${t('verify')}</span></a><a href="#tutors">${I.user}<span>${t('tutors')}</span></a></div></div>
      </div>
    </div>
  </div></section>`,
  on(m){
    let topic='adm';
    m.addEventListener('click', e => {
      const cp=e.target.closest('[data-copy]'); if(cp){ try{ navigator.clipboard.writeText(cp.dataset.copy); }catch(_){} A.toast(t('c_copied')); }
      const tb=e.target.closest('[data-ct]'); if(tb){ topic=tb.dataset.ct; m.querySelectorAll('[data-ct]').forEach(b=>b.setAttribute('aria-pressed',b===tb)); }
    });
    m.querySelector('#cform').addEventListener('submit', e => { e.preventDefault();
      const via = (e.submitter && e.submitter.dataset.via) || 'wa';
      const n=m.querySelector('#cname').value.trim(), ph=m.querySelector('#cwa2').value.trim(), s=m.querySelector('#cmsg').value.trim();
      if(!s){ A.toast(t('required')); m.querySelector('#cmsg').focus(); return; }
      const body = `${t('c_topic')}: ${t('ct_'+topic)}\n${n?t('a_name')+': '+n+'\n':''}${ph?t('a_wa')+': '+ph+'\n':''}\n${s}`;
      const href = via==='mail' ? `mailto:${D.EMAIL}?subject=${encodeURIComponent('DOA · '+t('ct_'+topic))}&body=${encodeURIComponent(body)}` : A.waLink(body);
      window.open(href, via==='mail' ? '_self' : '_blank', 'noopener');
    });
  }});
})();
