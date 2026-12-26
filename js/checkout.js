/* Enrol = pay. Checkout for a course, a Kidsland course, a book or the cart (#checkout-…), and the admission chooser. */
(() => {
const A = APP, {D,I,t,tx,num,esc,money} = A;
const P = window.PAGE;
const COUNTRIES = ['BD','IN','PK','SA','AE','QA','KW','OM','BH','EG','MY','ID','GB','US','CA','AU','IT','JP','ZZ'];
const region = c => { if(c==='ZZ') return t('other'); try{ return new Intl.DisplayNames([A.LOCALE()],{type:'region'}).of(c); }catch(e){ return c; } };
const METHODS = [
  {id:'manual', name:'bKash / Nagad', col:'#94815F', bd:true, manual:true},
  {id:'bkash', name:'bKash', col:'#E2136E', bd:true}, {id:'nagad', name:'Nagad', col:'#EC6A1F', bd:true}, {id:'rocket', name:'Rocket', col:'#8C3494', bd:true},
  {id:'card', name:'Visa / Mastercard', col:'#153151'}, {id:'paypal', name:'PayPal', col:'#003087'}
];

A.PAY_METHODS = METHODS;
/* best guess at the visitor's country from the device time zone, so most people need not pick it */
const TZ_C = {'Asia/Dhaka':'BD','Asia/Kolkata':'IN','Asia/Calcutta':'IN','Asia/Karachi':'PK','Asia/Riyadh':'SA','Asia/Dubai':'AE','Asia/Qatar':'QA','Asia/Kuwait':'KW','Asia/Muscat':'OM','Asia/Bahrain':'BH',
  'Africa/Cairo':'EG','Asia/Kuala_Lumpur':'MY','Asia/Jakarta':'ID','Europe/London':'GB','Europe/Rome':'IT','Asia/Tokyo':'JP','America/Toronto':'CA','America/Vancouver':'CA'};
function guessCountry(){ try{ const z=Intl.DateTimeFormat().resolvedOptions().timeZone||''; if(TZ_C[z]) return TZ_C[z]; if(/^Australia\//.test(z)) return 'AU'; if(/^America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Anchorage|Detroit)/.test(z)) return 'US'; }catch(e){} return ''; }
/* a WhatsApp number: digits only, 8 to 15 of them, with the country code (a Bangladeshi 01… number is accepted and given +880) */
function cleanPhone(v, country){
  let s = String(v||'').replace(/[\s\-().]/g,'');
  if(/^00/.test(s)) s = '+'+s.slice(2);
  if(country==='BD' && /^01\d{9}$/.test(s)) s = '+88'+s;
  if(country==='EG' && /^01\d{9}$/.test(s)) s = '+2'+s;
  return /^\+\d{8,15}$/.test(s) ? s : null;
}
A.cleanPhone = cleanPhone;
function itemsFor(arg){
  if(arg==='cart') return A.cart().map(x=>{
    if(x.k==='course'){ const c=A.course(x.id); return c && {kind:'course', c, name:tx(c.t), sub:t('course'), bdt:c.bdt, usd:c.usd, q:1}; }
    if(x.k==='kid'){ const k=A.kid(x.id); return k && {kind:'kid', k, name:tx(k.t), sub:'Kidsland', bdt:k.bdt, usd:k.usd, q:1}; }
    if(x.k==='book'){ const b=A.book(x.id); if(!b) return null; const e=x.v==='ebook'; return {kind:'book', b, ship:!e, name:tx(b.t), sub:t(e?'ebook':'print'), bdt:e?b.ebdt:b.bdt, usd:e?b.eusd:b.usd, q:x.q}; }
  }).filter(Boolean);
  if(arg.startsWith('program-')){ const p=A.prog(arg.slice(8)); if(!p) return [];
    return [...A.progCore(p).map(c=>({kind:'course', c, prog:p, name:tx(c.t), sub:tx(p.name), bdt:c.bdt, usd:c.usd, q:1})),
            ...A.progBonus(p).map(c=>({kind:'course', c, prog:p, bonus:true, name:tx(c.t), sub:t('pj_free_tag'), bdt:0, usd:0, q:1}))]; }
  if(arg.startsWith('kid-')){ const k=A.kid(arg.slice(4)); return k ? [{kind:'kid', k, name:tx(k.t), sub:'Kidsland', bdt:k.bdt, usd:k.usd, q:1}] : []; }
  if(arg.startsWith('book-')){ const [id,v]=arg.slice(5).split('~'); const b=A.book(id); if(!b) return []; const e=v==='ebook'||b.fmt==='ebook';
    return [{kind:'book', b, ship:!e, name:tx(b.t), sub:t(e?'ebook':'print'), bdt:e?b.ebdt:b.bdt, usd:e?b.eusd:b.usd, q:1}]; }
  const c=A.course(arg); return c ? [{kind:'course', c, name:tx(c.t), sub:t('course'), bdt:c.bdt, usd:c.usd, q:1}] : [];
}
function plansFor(it){
  const c = it.c; const ratio = c.usd/c.bdt;
  const full = {id:'full', label:t('pl_full'), note:'', bdt:c.bdt, usd:c.usd, now:c.bdt};
  if(c.plans){
    return [full, ...c.plans.map(([id,v])=>({id, label:t('pl_'+id), note:id==='two'?t('pl_two_n',{x:money(v,Math.round(v*ratio))}):id==='first20'?t('pl_first20_n'):t('pl_once_n'),
      bdt:id==='two'?v*2:v, usd:Math.round((id==='two'?v*2:v)*ratio), now:v, nowUsd:Math.round(v*ratio)}))];
  }
  if(c.f==='live' && c.bdt>=3000){ const h=Math.ceil(c.bdt/2), hu=Math.ceil(c.usd/2);
    return [full, {id:'two', label:t('pl_two'), note:t('pl_two_n',{x:money(h,hu)}), bdt:c.bdt, usd:c.usd, now:h, nowUsd:hu}]; }
  return [full];
}

P.checkout = arg => {
  const items = itemsFor(arg||'');
  if(!items.length) return { title:t('checkout'), h: A.ph(t('checkout'), '', 'الدفع', [[null,t('checkout')]]) + `<section class="band"><div class="wrap"><div class="empty"><b>${t('cart_empty')}</b>${t('cart_empty_d')}<div style="margin-block-start:14px"><a class="btn" href="#courses">${t('courses')}</a></div></div></div></section>` };
  const single = items.length===1 && items[0].kind==='course' ? items[0] : null;
  const progP = items[0].prog || null;
  const plans = single ? plansFor(single) : progP ? (() => { const tb=items.reduce((a,x)=>a+x.bdt,0), tu=items.reduce((a,x)=>a+x.usd,0);
    return [{id:'full', label:t('pj_pl_all'), note:t('pj_pl_all_n'), bdt:tb, usd:tu, now:tb, nowUsd:tu},
            {id:'each', label:t('pj_pl_each'), note:t('pj_pl_each_n'), bdt:tb, usd:tu, now:items[0].bdt, nowUsd:items[0].usd}]; })() : null;
  const bd = A.currency()==='BDT';
  const methods = bd ? METHODS : [...METHODS.filter(m=>!m.bd), ...METHODS.filter(m=>m.bd)];
  const mname = m => m.manual ? t('man_name') : m.name;
  const ship = items.some(x=>x.ship);
  const head = single ? A.thumb(single.c) : progP ? `<img src="img/programs/${progP.id}-${A.lang()}.jpg" alt="" style="display:block;width:100%;aspect-ratio:5/4;object-fit:cover">` : items[0].kind==='kid' ? `<div class="kt" style="aspect-ratio:16/9;background:${items[0].k.kc};display:grid;place-items:center">${KIDART(items[0].k.ic)}</div>` : '';
  return { title:t('checkout'), nav:'courses', h: A.ph(single?t('enroll_in',{x:single.name}):progP?t('enroll_in',{x:tx(progP.name)}):t('checkout'), progP?t('pj_co_lead',{n:num(items.filter(x=>!x.bonus).length)}):t('co_lead'), 'الدفع', [[single?'course-'+single.c.id:progP?'program-'+progP.id:'cart', single?single.name:progP?tx(progP.short):t('cart')],[null,t('checkout')]]) + `
  <section class="band"><div class="wrap co" id="coWrap">
    <form id="coForm" style="display:grid;gap:20px" novalidate>
      <div class="stepcard"><h3><i>${num(1)}</i>${t('co_who')}</h3>
        <div class="seg" role="radiogroup">${['bro','sis','child'].map((k,i)=>`<label class="opt" style="padding:8px 14px;min-height:44px"><input type="radio" name="cwho" id="cwho-${k}" value="${k}" ${(items[0].kind==='kid'?'child':'bro')===k?'checked':''}> <b>${t('a_'+k)}</b></label>`).join('')}</div>
        <div class="form">
          <div class="field"><label for="cname">${t('a_name')} *</label><input id="cname" autocomplete="name" required></div>
          <div class="field"><label for="cwa">${t('a_wa')} *</label><input id="cwa" type="tel" dir="ltr" autocomplete="tel" required><span class="hint">${t('a_wa_h')}</span></div>
          <div class="field"><label for="cemail">${t('a_email')}</label><input id="cemail" type="email" autocomplete="email"></div>
          <div class="field"><label for="ccountry">${t('a_country')} *</label><select id="ccountry" required><option value="">${t('a_pick')}</option>${(gc=>COUNTRIES.map(c=>`<option value="${c}" ${c===gc?'selected':''}>${esc(region(c))}</option>`).join(''))(guessCountry())}</select></div>
          ${ship?`<div class="field full"><label for="caddr">${t('co_addr')} *</label><textarea id="caddr" required style="min-height:80px"></textarea></div>`:''}
        </div></div>
      ${plans && plans.length>1 ? `<div class="stepcard"><h3><i>${num(2)}</i>${t('co_plan')}</h3><div class="plans">${plans.map((p,i)=>`<label><span class="pl"><input type="radio" name="cplan" value="${p.id}" ${i===(plans.length>2&&!progP?2:0)?'checked':''}><span><b>${p.label}</b>${p.note?`<small>${p.note}</small>`:''}</span></span><span class="price" style="font-size:17px">${money(p.now,p.nowUsd??p.usd)}</span></label>`).join('')}</div>
        ${single&&single.c.plans?`<p class="small muted">${t('co_cashout')}</p>`:''}</div>` : ''}
      <div class="stepcard"><h3><i>${num(plans && plans.length>1?3:2)}</i>${t('co_method')}</h3>
        <div class="methods">${methods.map((m,i)=>`<label><input type="radio" name="cmeth" value="${m.id}" ${i===0?'checked':''}><span class="mk" style="background:${m.col}">${m.manual?'TrxID':esc(m.name.split(' ')[0])}</span><b>${esc(mname(m))}</b><span>${t('m_'+m.id)}</span></label>`).join('')}</div>
        <div id="payInfo" class="paybox on"></div></div>
    </form>
    <aside class="sumcard">${head}<div class="in">
      <h3 style="margin:0;font-size:18px">${t('co_sum')}</h3>
      <div>${items.map(x=>`<div class="sum"><span>${esc(x.name)}${x.q>1?' × '+num(x.q):''}<br><small class="muted">${esc(x.sub)}</small></span><b>${x.bonus?`<span style="color:var(--ok)">${t('free')}</span>`:money(x.bdt*x.q,x.usd*x.q)}</b></div>`).join('')}</div>
      <div id="sumRows"></div>
      <button class="btn gold block" type="button" id="payBtn"></button>
      <p class="small muted" style="display:flex;gap:8px;align-items:flex-start"><span style="width:18px;height:18px;color:var(--khaki);flex:none">${I.lock}</span>${t('co_safe')}</p>
      <p class="small muted" style="margin:0">${t('co_agree',{a:`<a href="#terms">${t('terms')}</a>`,b:`<a href="#refund">${t('refund')}</a>`})}</p>
    </div></aside>
  </div></section>`,
  on(m){
    const f = m.querySelector('#coForm');
    /* signed in: fill in what the account already knows */
    const u = window.DOA_AUTH && DOA_AUTH.user && DOA_AUTH.user();
    if(u){ const md = u.user_metadata || {};
      if(md.full_name && !f.querySelector('#cname').value) f.querySelector('#cname').value = md.full_name;
      if(u.email && !f.querySelector('#cemail').value) f.querySelector('#cemail').value = u.email;
      if(items[0].kind!=='kid' && (md.gender==='female'||md.gender==='male')){ const r=f.querySelector('#cwho-'+(md.gender==='female'?'sis':'bro')); if(r) r.checked = true; } }
    const waEl = f.querySelector('#cwa');
    const waHint = () => { let e=f.querySelector('#cwaErr'); if(!e){ e=document.createElement('span'); e.id='cwaErr'; e.className='lg-err'; e.setAttribute('role','alert'); waEl.after(e); } return e; };
    waEl.addEventListener('blur', () => { if(!waEl.value.trim()) return; const ok=!!cleanPhone(waEl.value, f.querySelector('#ccountry').value); const e=waHint(); e.hidden=ok; e.textContent=ok?'':t('wa_bad'); waEl.setAttribute('aria-invalid',!ok); });
    const pick = n => f.querySelector(`input[name=${n}]:checked`)?.value;
    const sum = () => {
      let now, nowU, total, totalU, later = 0, laterU = 0, disc = 0, discU = 0;
      if(plans){ const p = plans.find(x=>x.id===(pick('cplan')||'full'));
        now=p.now; nowU=p.nowUsd??p.usd; total=p.bdt; totalU=p.usd; later = p.id==='two' ? p.now : p.id==='each' ? p.bdt-p.now : 0; laterU = p.id==='two' ? (p.nowUsd??0) : p.id==='each' ? +(p.usd-(p.nowUsd??0)).toFixed(0) : 0;
        if(single && (p.id==='once'||p.id==='first20')){ disc = single.c.bdt - p.now; discU = Math.max(0, single.c.usd - (p.nowUsd??p.usd)); }
      } else { now = items.reduce((a,x)=>a+x.bdt*x.q,0); nowU = items.reduce((a,x)=>a+x.usd*x.q,0); total=now; totalU=nowU; }
      m.querySelector('#sumRows').innerHTML = `${disc?`<div class="sum"><span>${t('co_disc')}</span><b style="color:var(--ok)">− ${money(disc,discU)}</b></div>`:''}
        ${later?`<div class="sum"><span>${pick('cplan')==='each'?t('pj_later'):t('co_later')}</span><span>${money(later,laterU)}</span></div>`:''}
        ${ship?`<div class="sum"><span>${t('ship')}</span><span class="muted">${t('ship_calc')}</span></div>`:''}
        <div class="sum total"><span>${t('co_now')}</span><span>${money(now,nowU)}</span></div>`;
      m.querySelector('#payBtn').textContent = t('pay_x',{x:money(now,nowU)});
      const mt = METHODS.find(x=>x.id===pick('cmeth'));
      const box = m.querySelector('#payInfo');
      if(mt.manual){
        if(!box.querySelector('#mtrx')){
          box.innerHTML = `<div class="man">
            <ol><li>${t('man_step1',{x:'<b class="mamt"></b>'})}</li><li>${t('man_step2')}</li></ol>
            <div class="mnum"><span><small>${t('man_num')}</small><b dir="ltr">${esc(D.PAY_NUMBER)}</b></span><button type="button" class="btn sm ghost" id="mcopy">${t('man_copy')}</button></div>
            <div class="form">
              <div class="field"><label for="mapp">${t('man_app')} *</label><select id="mapp"><option value="bKash">bKash</option><option value="Nagad">Nagad</option></select></div>
              <div class="field"><label for="mfrom">${t('man_from')} *</label><input id="mfrom" type="tel" dir="ltr" inputmode="tel" autocomplete="tel"></div>
              <div class="field full"><label for="mtrx">${t('man_trx')} *</label><input id="mtrx" dir="ltr" autocapitalize="characters" spellcheck="false" maxlength="20"><span class="hint">${t('man_trx_h')}</span></div>
            </div></div>`;
          box.querySelector('#mcopy').addEventListener('click', e => A.copyText(D.PAY_NUMBER, e.currentTarget, t('man_copied')));
        }
        box.querySelector('.mamt').textContent = '৳'+num(now);
      } else box.innerHTML = `<b style="color:var(--brand-ink)">${esc(mt.name)}</b><br>${t('mi_'+(mt.bd?'mfs':mt.id))}`;
      m.querySelector('#payBtn').textContent = mt.manual ? t('man_btn') : t('pay_x',{x:money(now,nowU)});
      return {now, nowU, method:mt};
    };
    f.addEventListener('change', sum);
    m.querySelector('#payBtn').addEventListener('click', () => {
      const need = ['cname','cwa','ccountry', ...(ship?['caddr']:[])];
      let bad=null;
      need.forEach(id=>{ const el=f.querySelector('#'+id); let ok=!!el.value.trim(); if(ok && id==='cwa') ok=!!cleanPhone(el.value, f.querySelector('#ccountry').value); el.setAttribute('aria-invalid',!ok); el.style.borderColor=ok?'':'var(--live)'; if(!ok&&!bad) bad=el; });
      const mt0 = METHODS.find(x=>x.id===pick('cmeth'));
      if(!bad && mt0.manual){ ['mfrom','mtrx'].forEach(id=>{ const el=f.querySelector('#'+id); let ok=!!el.value.trim(); if(id==='mtrx') ok = /^[A-Za-z0-9]{6,20}$/.test(el.value.trim()); el.setAttribute('aria-invalid',!ok); el.style.borderColor=ok?'':'var(--live)'; if(!ok&&!bad) bad=el; }); }
      if(bad){ bad.focus(); A.toast(bad.id==='mtrx'?t('man_trx_short'):bad.id==='cwa'&&bad.value.trim()?t('wa_bad'):t('required')); if(bad.id==='cwa'&&bad.value.trim()){ const e=waHint(); e.hidden=false; e.textContent=t('wa_bad'); } return; }
      const s = sum(); const no = 'DOA-'+String(Date.now()).slice(-6);
      const man = s.method.manual ? {app:f.querySelector('#mapp').value, from:f.querySelector('#mfrom').value.trim(), trx:f.querySelector('#mtrx').value.trim().toUpperCase()} : null;
      const lines = items.map(x=>x.name).join(', ');
      m.querySelector('#coWrap').innerHTML = `<div class="card done" style="grid-column:1/-1;max-width:640px;margin-inline:auto">
        <div class="ok">${I.check}</div><span class="pill-soft">${t('co_demo')}</span>
        <h2 style="font-size:clamp(24px,3vw,32px);margin-block:14px 8px">${man?t('man_done'):t('co_done')}</h2>
        <p class="muted">${man?t('man_done_d'):t('co_done_d')}</p>
        <dl style="display:grid;grid-template-columns:auto 1fr;gap:8px 16px;text-align:start;margin:20px auto;max-width:420px;font-size:15px">
          <dt class="muted">${t('co_rcpt')}</dt><dd style="margin:0;font-weight:700" dir="ltr">${no}</dd>
          <dt class="muted">${t('course')}</dt><dd style="margin:0;font-weight:600">${esc(lines)}</dd>
          <dt class="muted">${t('amount')}</dt><dd style="margin:0;font-weight:700">${money(s.now,s.nowU)}</dd>
          <dt class="muted">${t('co_method')}</dt><dd style="margin:0">${esc(man?man.app:s.method.name)}</dd>
          ${man?`<dt class="muted">${t('man_trx')}</dt><dd style="margin:0;font-weight:700" dir="ltr">${esc(man.trx)}</dd>`:''}</dl>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><a class="btn" href="#profile">${t('profile')}</a><a class="btn ghost" href="#home">${t('home')}</a></div>
        <p class="small muted" style="margin-block-start:16px">${t('co_demo_n')}</p></div>`;
      scrollTo(0,0);
    });
    sum();
  }};
};

/* Admission: pick a course, then go straight to payment */
P.admission = () => {
  const opts = `<optgroup label="${esc(t('pj_whole'))}">${D.PROGRAMS.map(p=>{ const L=A.progCore(p); return `<option value="program-${p.id}">${esc(tx(p.name))} · ${esc(t('pj_all',{n:num(L.length)}))} · ${money(L.reduce((a,c)=>a+c.bdt,0),L.reduce((a,c)=>a+c.usd,0))}</option>`; }).join('')}</optgroup>` + D.PROGRAMS.map(p=>`<optgroup label="${esc(tx(p.name))}">${D.COURSES.filter(c=>c.p===p.id).map(c=>`<option value="${c.id}">${esc(tx(c.t))} · ${money(c.bdt,c.usd)}</option>`).join('')}</optgroup>`).join('')
    + `<optgroup label="Kidsland">${D.KIDS.map(k=>`<option value="kid-${k.id}">${esc(tx(k.t))} · ${money(k.bdt,k.usd)}</option>`).join('')}</optgroup>`;
  return { title:t('admission'), h: A.ph(t('admission'), t('adm_lead2'), 'القبول', [[null,t('admission')]]) + `
  <section class="band"><div class="wrap" style="max-width:820px">
    <div class="card" style="display:grid;gap:16px"><h3 style="margin:0">${t('a_course')}</h3>
      <select id="acourse" aria-label="${t('a_course')}"><option value="">${t('a_pick')}</option>${opts}</select>
      <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn gold" type="button" id="ago" disabled>${t('go_pay')}</button><a class="btn ghost" href="#courses">${t('courses')}</a></div>
      <p class="small muted">${t('adm_pay_n')}</p></div>
  </div></section>
  <section class="band paper"><div class="wrap"><h2 style="margin-block-end:24px">${t('steps_title')}</h2><ol class="steps">${[1,2,3,4].map(i=>`<li><span class="num">${num(i)}</span><b>${t('st'+i)}</b><span>${t('st'+i+'d')}</span></li>`).join('')}</ol></div></section>`,
  on(m){ const s=m.querySelector('#acourse'), b=m.querySelector('#ago');
    s.addEventListener('change',()=>{ b.disabled=!s.value; });
    b.addEventListener('click',()=>{ if(s.value) location.hash='#checkout-'+s.value; }); } };
};
})();
