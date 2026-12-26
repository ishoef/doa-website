/* Student profile, login, certificate check, admission, about, FAQ, contact */
(() => {
const A = APP, {D,I,t,tx,num,esc,money} = A;
const P = window.PAGE;
const S = D.STUDENT;
const AU = window.DOA_AUTH || { on:false, user:()=>null };
/* account messages, one per error code from auth.js */
const AM = {
  wrong:['ইমেইল বা পাসওয়ার্ড মেলেনি।','البريد أو كلمة المرور غير صحيحة.','The email or password is not right.'],
  unconfirmed:['ইমেইলটা এখনো নিশ্চিত করা হয়নি। ইনবক্সে আমাদের পাঠানো লিংকে চাপুন।','لم يُؤكَّد البريد بعد. اضغط الرابط الذي أرسلناه إليك.','This email is not confirmed yet. Click the link we sent to your inbox.'],
  exists:['এই ইমেইলে আগেই অ্যাকাউন্ট আছে। লগইন করুন বা পাসওয়ার্ড রিসেট করুন।','يوجد حساب بهذا البريد. سجّل الدخول أو استعد كلمة المرور.','An account already uses this email. Log in or reset the password.'],
  weak:['পাসওয়ার্ডে কমপক্ষে ৮ অক্ষর আর একটা সংখ্যা দিন।','اجعلها ٨ أحرف على الأقل مع رقم.','Use at least 8 characters and a number.'],
  same:['নতুন পাসওয়ার্ড আগেরটা থেকে আলাদা দিন।','اختر كلمة مرور مختلفة عن السابقة.','Choose a password different from the old one.'],
  rate:['অল্প সময়ে অনেকবার চেষ্টা হয়েছে। কিছুক্ষণ পরে আবার চেষ্টা করুন।','محاولات كثيرة. أعد المحاولة بعد قليل.','Too many tries in a short time. Please try again in a little while.'],
  expired:['লিংকের মেয়াদ শেষ। আবার রিসেট লিংক চান।','انتهت صلاحية الرابط. اطلب رابطًا جديدًا.','This link has expired. Ask for a new reset link.'],
  network:['ইন্টারনেট সংযোগ পাওয়া যাচ্ছে না। আবার চেষ্টা করুন।','تعذّر الاتصال بالإنترنت. أعد المحاولة.','Could not connect. Check the internet and try again.'],
  off:['লগইন সার্ভার এখনো যুক্ত হয়নি।','لم يُربط خادم الدخول بعد.','The login server is not connected yet.'],
  other:['কিছু একটা ঠিকমতো হয়নি। আবার চেষ্টা করুন।','حدث خطأ. أعد المحاولة.','Something went wrong. Please try again.']
};
const amsg = e => tx(AM[(e&&e.code)||'other'] || AM.other);
const pwOk = v => v.length>=8 && /\d/.test(v);

/* ---- Profile ---- */
P.profile = () => {
  const enrolled = S.enrolled.map(e=>({...e, c:A.course(e.c)})).filter(e=>e.c);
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
    ${AU.user() ? `<div class="card acct" id="acct"><div class="acct-h"><span class="ava">${esc(((AU.user().user_metadata||{}).full_name||AU.user().email||'?').trim().slice(0,1).toUpperCase())}</span>
      <div><b id="acName">${esc((AU.user().user_metadata||{}).full_name||'')}</b><small dir="ltr">${esc(AU.user().email||'')}</small></div>
      <button class="btn ghost sm" type="button" id="acOut">${t('logout')}</button></div>
      <div class="acct-f" id="acInfo"></div>
      <p class="small muted" style="margin:0">${esc(tx(['আপনার অ্যাকাউন্ট চালু। নিচের কোর্স, জেম আর সার্টিফিকেট এখনো নমুনা, ভর্তির পর আপনার নিজেরগুলো দেখাবে।','حسابك يعمل. الدورات والجواهر والشهادات أدناه نموذج حتى تلتحق.','Your account works. The courses, gems and certificates below are still a sample until you enrol.']))}</p></div>`
      : `<div class="notice" style="margin-block-end:22px">${I.info}<span>${t('sample_student')}</span></div>`}
    <a class="ab-banner" href="#absence"><span aria-hidden="true">⚠️</span><span><b>${esc(tx(['তুমি টানা ৩টা ক্লাসে আসোনি','غبتَ عن ٣ حصص متتالية','You have missed 3 classes in a row']))}</b>${esc(tx(['আরবি লেভেল ২। পরের ক্লাস শনিবার রাত ৯টায়।','العربية المستوى ٢. الحصة القادمة السبت ٩ مساءً.','Arabic Level 2. The next class is Saturday at 9 pm.']))}</span><em>${esc(tx(['দেখো','عرض','Open']))}</em></a>
    <div class="pf">
      <div class="col">
        ${next?`<div class="card next-class"><span class="small" style="color:#AFBDCD">${t('next_class')}</span><h3>${esc(tx(live[0].c.t))}</h3>
          <div class="when">${esc(APP.wdayName(next.d))} · ${esc(next.time)}</div><p class="small" style="color:#AFBDCD;margin-block-end:14px">${t('class_on')} · ${esc(APP.tz())}</p>
          <button class="btn gold" type="button" data-soon>${I.video.replace('<svg','<svg style="width:20px;height:20px"')}${t('join')}</button></div>`:''}
        <div class="card"><div class="card-head"><h3>${t('my_courses')}</h3><a class="link small" href="#courses">${t('all_courses')}</a></div>
          ${enrolled.map(e=>`<div class="prog-row"><span class="sq" style="--pc:${A.prog(e.c.p).pc}">${esc(e.c.w.replace(/^ال/,'').slice(0,1))}</span>
            <div><b>${esc(tx(e.c.t))}</b><small>${esc(tx(A.prog(e.c.p).short))} · ${t('done_pct',{n:e.p})}</small><div class="bar"><i style="width:${e.p}%"></i></div></div>
            <a class="btn sm" href="#learn-${e.c.id}">${t('cont')}</a></div>`).join('')}
          ${S.done.filter(d=>A.course(d.c)).map(d=>{ const c=A.course(d.c); return `<div class="prog-row"><span class="sq" style="--pc:${A.prog(c.p).pc}">${esc(c.w.replace(/^ال/,'').slice(0,1))}</span><div><b>${esc(tx(c.t))}</b><small>${t('completed')} · ${t('score',{n:d.score})}</small></div><span class="ring" style="--p:100"><span>${I.check.replace('<svg','<svg style="width:18px;height:18px;color:var(--ok)"')}</span></span></div>`; }).join('')}
        </div>
        <div class="card"><div class="card-head"><h3>${t('activity')}</h3><span class="small muted">${t('streak')}: ${num(S.streak)}</span></div><div class="heat" style="grid-auto-flow:column;grid-template-rows:repeat(7,auto)">${heat}</div></div>
        <div class="card"><div class="card-head"><h3>${t('orders')}</h3></div>
          <div class="agenda">${[[A.course('arabic-level-2'),'paid'],[A.course('tajwid-recitation'),'due'],[A.book('daily-5-arabic-words'),'paid']].filter(x=>x[0]).map(([o,s])=>`<div><span style="flex:1">${esc(tx(o.t))}</span><span class="price" style="font-size:15px">${money(o.bdt,o.usd)}</span><span class="chip" style="color:${s==='paid'?'var(--ok)':'var(--live)'}">${t(s)}</span></div>`).join('')}</div></div>
      </div>
      <div class="col">
        <a class="card rw-mini" href="#rewards"><span aria-hidden="true">💎</span><div><b>${num(A.REWARDS?A.REWARDS.gems():0)}</b><small>${esc(tx(['আমার জেম · ৪ সপ্তাহ নিয়মিত 🔥','جواهري · ٤ أسابيع متتالية 🔥','My gems · 4 weeks in a row 🔥']))}</small></div><em>${esc(tx(['দেখো','عرض','Open']))}</em></a>
        <div class="card"><div class="card-head"><h3>${t('this_week')}</h3><span class="small muted">${esc(APP.tz())}</span></div>
          <div class="agenda">${week.map(x=>`<div><time>${esc(x.time)}</time><span>${esc(tx(x.c.t))}<small>${esc(APP.wdayName(x.d))}</small></span></div>`).join('')}</div></div>
        <div class="card"><div class="card-head"><h3>${t('certs')}</h3><a class="link small" href="#verify">${t('verify')}</a></div>
          ${S.done.filter(d=>A.course(d.c)).map(d=>{ const c=A.course(d.c); return `<div class="cert"><span class="seal">${I.award}</span><div><b>${esc(tx(c.t))}</b><small dir="ltr">${esc(d.no)}</small></div><button class="btn ghost sm" type="button" data-soon>${t('download')}</button></div>`; }).join('')}</div>
        <div class="card"><div class="card-head"><h3>${t('badges')}</h3></div><div class="badges">${badges.map(([k,ic,on])=>`<div class="${on?'':'off'}">${I[ic]}<span>${t(k)}</span></div>`).join('')}</div></div>
        <div class="card"><div class="card-head"><h3>${t('my_books')}</h3><a class="link small" href="#store">${t('store')}</a></div>
          ${['daily-5-arabic-words','masnun-duas'].map(id=>{ const b=A.book(id); return `<div class="line" style="padding-block:10px"><span class="mini" style="--bc:${b.bc};width:42px;height:58px"></span><div class="info"><b>${esc(tx(b.t))}</b><span>${t('ebook')}</span></div><button class="btn ghost sm" type="button" data-soon>${t('read')}</button></div>`; }).join('')}</div>
        <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn ghost" type="button" data-soon>${t('edit_profile')}</button>${AU.user()?`<button class="btn ghost" type="button" id="acOut2">${t('logout')}</button>`:`<a class="btn ghost" href="#login">${t('login')}</a>`}</div>
      </div>
    </div></div></section>`,
  on(m){ m.querySelectorAll('[data-soon]').forEach(b=>b.addEventListener('click',()=>A.toast(t('soon'))));
    const out = async () => { await AU.signOut(); A.toast(tx(['লগ আউট হয়েছে।','تم تسجيل الخروج.','You are logged out.'])); location.hash = '#login'; };
    ['#acOut','#acOut2'].forEach(id=>{ const b = m.querySelector(id); if(b) b.addEventListener('click', out); });
    if(AU.link && AU.link.type && AU.link.type!=='recovery'){ A.toast(tx(['স্বাগতম! আপনার ইমেইল নিশ্চিত হয়েছে।','أهلًا بك! تم تأكيد بريدك.','Welcome! Your email is confirmed.'])); AU.link = null; }
    if(AU.user()) AU.profile().then(pr => { const box = m.querySelector('#acInfo'); if(!pr || !box) return;
      if(pr.full_name) m.querySelector('#acName').textContent = pr.full_name;
      const G = { m:['পুরুষ (ভাই)','ذكر (أخ)','Male (brother)'], f:['নারী (বোন)','أنثى (أخت)','Female (sister)'] }, R = { student:['শিক্ষার্থী','طالب','Student'], teacher:['শিক্ষক','معلّم','Teacher'], admin:['অ্যাডমিন','مشرف','Admin'] };
      const row = (k,v) => v ? `<div><span>${esc(tx(k))}</span><b>${esc(v)}</b></div>` : '';
      box.innerHTML = row(['পুরুষ / নারী','ذكر / أنثى','Male / female'], pr.gender && tx(G[pr.gender])) + row(['জন্ম তারিখ','تاريخ الميلاد','Date of birth'], pr.birth_date && new Date(pr.birth_date+'T00:00:00').toLocaleDateString(A.LOCALE(),{day:'numeric',month:'long',year:'numeric'})) + row(['ভূমিকা','الدور','Role'], tx(R[pr.role]||R.student)); });
  } };
};

/* ---- Login ---- */
let lTab = 'in';
A.setLoginTab = v => { lTab = v==='new' ? 'new' : 'in'; };
P.login = () => ({ title:t('login'), h:`<section class="auth">
  <div class="art">${A.pattern('lg-pat',56).replace('class="pat"','class="pat" style="position:absolute;inset:0;width:100%;height:100%;opacity:.07"')}
    <div style="position:relative"><p class="ar">طلب العلم فريضة على كل مسلم</p><h2 style="font-size:clamp(22px,2.4vw,30px)">${t('l_art')}</h2><p style="color:#AFBDCD;margin-block-start:8px">${t('l_art_src')}</p></div></div>
  <div class="box"><form id="lform" novalidate>
    <img src="img/mark.png" alt="" width="70" height="88" style="width:70px;height:auto">
    <div class="tabs" role="tablist" style="margin:0">${[['in','login'],['new','l_new']].map(([v,k])=>`<button type="button" role="tab" data-lt="${v}" aria-selected="${lTab===v}">${t(k)}</button>`).join('')}</div>
    <div class="field" data-new ${lTab==='new'?'':'hidden'}><label for="lname">${t('a_name')} *</label><input id="lname" autocomplete="name"><span class="lg-err" id="lnErr" role="alert" hidden>${esc(tx(['নাম লিখুন।','اكتب اسمك.','Please enter your name.']))}</span></div>
    <div class="lg-row" data-new ${lTab==='new'?'':'hidden'}>
      <div class="field"><label for="lgender">${esc(tx(['পুরুষ / নারী','ذكر / أنثى','Male / female']))} *</label>
        <select id="lgender" required><option value="">${esc(tx(['বেছে নিন','اختر','Choose']))}</option><option value="m">${esc(tx(['পুরুষ (ভাই)','ذكر (أخ)','Male (brother)']))}</option><option value="f">${esc(tx(['নারী (বোন)','أنثى (أخت)','Female (sister)']))}</option></select>
        <span class="lg-err" id="lgErr" role="alert" hidden>${esc(tx(['একটা বেছে নিন।','اختر واحدًا.','Please choose one.']))}</span></div>
      <div class="field"><label for="lbirth">${esc(tx(['জন্ম তারিখ','تاريخ الميلاد','Date of birth']))} *</label><input id="lbirth" type="date" required max="${new Date().toISOString().slice(0,10)}" min="1930-01-01" autocomplete="bday">
        <span class="lg-err" id="lbErr" role="alert" hidden>${esc(tx(['জন্ম তারিখ দিন।','أدخل تاريخ الميلاد.','Please enter your date of birth.']))}</span></div>
      <span class="hint lg-hint">${esc(tx(['ভাই ও বোনদের ব্যাচ আলাদা রাখতে আর বয়স অনুযায়ী কোর্স দেখাতে এগুলো লাগে।','نحتاجهما لفصل دفعات الإخوة عن الأخوات ولعرض الدورات المناسبة لعمرك.','We need these to keep brothers\' and sisters\' batches separate and to show courses that suit your age.']))}</span>
    </div>
    <div class="field"><label for="lemail">${t('a_email')}</label><input id="lemail" type="email" autocomplete="email"></div>
    <div class="field"><label for="lpass">${t('l_pass')}</label><input id="lpass" type="password" autocomplete="${lTab==='new'?'new-password':'current-password'}">
      <span class="hint" data-new ${lTab==='new'?'':'hidden'}>${esc(tx(['কমপক্ষে ৮ অক্ষর, একটা সংখ্যা সহ।','٨ أحرف على الأقل مع رقم.','At least 8 characters, with a number.']))}</span></div>
    <div class="lg-msg" id="lMsg" role="status" hidden></div>
    <p class="small muted" data-new ${lTab==='new'?'':'hidden'} style="margin:0">${t('l_agree',{a:`<a href="#terms">${t('terms')}</a>`,b:`<a href="#privacy">${t('privacy')}</a>`})}</p>
    <button class="btn block" type="submit" id="lgo">${lTab==='in'?t('l_go'):t('l_create')}</button>
    <a class="link small" href="#forgot" style="justify-self:start">${t('l_forgot')}</a>
    <div class="muted small" style="text-align:center">${t('or')}</div>
    <button class="btn ghost block" type="button" data-soon>${I.globe.replace('<svg','<svg style="width:20px;height:20px"')}${t('l_google')}</button>
    <a class="btn gold block" href="#profile">${t('l_demo')}</a>
    ${AU.on?'':AU.preview?`<div class="notice small">${I.info}<span>${esc(tx(['এটা প্রিভিউ। প্রিভিউ বাইরের সার্ভারে যেতে দেয় না, তাই এখানে আসল লগইন হয় না। addirasah.com-এ চালু হলে কাজ করবে।','هذه معاينة لا تتصل بخوادم خارجية، لذا لا يعمل الدخول هنا. سيعمل على addirasah.com.','This is the preview, which cannot reach outside servers, so real login does not run here. It works on addirasah.com.']))}</span></div>`:`<p class="small muted">${t('l_soon')}</p>`}
  </form></div></section>`,
  on(m){
    m.querySelectorAll('[data-lt]').forEach(b=>b.addEventListener('click',()=>{ lTab=b.dataset.lt;
      m.querySelectorAll('[data-lt]').forEach(x=>x.setAttribute('aria-selected',x===b)); m.querySelectorAll('[data-new]').forEach(x=>x.hidden = lTab!=='new');
      m.querySelector('#lgo').textContent = lTab==='in'?t('l_go'):t('l_create'); }));
    m.querySelectorAll('[data-soon]').forEach(b=>b.addEventListener('click',e=>{ e.preventDefault(); A.toast(AU.on ? tx(['Google দিয়ে লগইন শিগগির আসছে। এখন ইমেইল দিয়ে ঢুকুন।','الدخول بحساب Google قريبًا. ادخل بالبريد الآن.','Google login is coming soon. Please use email for now.']) : t('l_soon')); }));
    const msg = (txt, ok, extra) => { const b = m.querySelector('#lMsg'); b.hidden = !txt; b.className = 'lg-msg'+(ok?' ok':''); b.textContent = txt||''; if(extra) b.append(' ', extra); };
    m.querySelector('#lform').addEventListener('submit', async e=>{ e.preventDefault(); msg('');
      const email = m.querySelector('#lemail').value.trim(), pw = m.querySelector('#lpass').value;
      if(lTab==='new'){ const nm = m.querySelector('#lname'), nok = !!nm.value.trim(); m.querySelector('#lnErr').hidden = nok;
        const g = m.querySelector('#lgender').value, er = m.querySelector('#lgErr'); er.hidden = !!g;
        const bd = m.querySelector('#lbirth'), bv = bd.value, bok = !!bv && bv <= bd.max && bv >= bd.min; m.querySelector('#lbErr').hidden = bok;
        if(!nok){ nm.focus(); return; } if(!g){ m.querySelector('#lgender').focus(); return; } if(!bok){ bd.focus(); return; } }
      if(!AU.on){ AU.preview ? msg(tx(['প্রিভিউতে আসল লগইন হয় না। addirasah.com-এ কাজ করবে।','لا يعمل الدخول في المعاينة. سيعمل على addirasah.com.','Real login does not run in the preview. It works on addirasah.com.']), true) : A.toast(t('l_soon')); return; }
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ msg(tx(['সঠিক ইমেইল লিখুন।','اكتب بريدًا صحيحًا.','Please enter a valid email.'])); m.querySelector('#lemail').focus(); return; }
      if(lTab==='new' && !pwOk(pw)){ msg(tx(AM.weak)); m.querySelector('#lpass').focus(); return; }
      if(!pw){ msg(tx(['পাসওয়ার্ড লিখুন।','اكتب كلمة المرور.','Please enter your password.'])); m.querySelector('#lpass').focus(); return; }
      const go = m.querySelector('#lgo'); go.disabled = true; const was = go.textContent; go.textContent = tx(['একটু অপেক্ষা করুন…','لحظة من فضلك…','One moment…']);
      try{
        if(lTab==='new'){
          const r = await AU.signUp(email, pw, { full_name:m.querySelector('#lname').value.trim(), gender:m.querySelector('#lgender').value, birth_date:m.querySelector('#lbirth').value, lang:A.lang() });
          if(r.in){ location.hash = '#profile'; return; }
          msg(tx(['অ্যাকাউন্ট খোলা হয়েছে। ','تم إنشاء الحساب. ','Your account is made. '])+tx(['এখন ','الآن ','Now '])+tx(['ইমেইলে পাঠানো লিংকে চেপে নিশ্চিত করুন, তারপর লগইন করুন।','اضغط الرابط في بريدك للتأكيد، ثم سجّل الدخول.','click the link we emailed you to confirm it, then log in.']), true);
          lTab = 'in'; m.querySelectorAll('[data-lt]').forEach(x=>x.setAttribute('aria-selected',x.dataset.lt==='in')); m.querySelectorAll('[data-new]').forEach(x=>x.hidden = true); was && (go.textContent = t('l_go')); go.disabled = false; return;
        }
        await AU.signIn(email, pw); location.hash = '#profile';
      }catch(err){
        let extra = null;
        if(err.code==='unconfirmed'){ extra = document.createElement('button'); extra.type='button'; extra.className='link small'; extra.textContent = tx(['লিংক আবার পাঠান','أعد إرسال الرابط','Send the link again']);
          extra.onclick = async () => { try{ await AU.resend(email); msg(tx(['নতুন লিংক পাঠানো হয়েছে।','أُرسل رابط جديد.','A new link has been sent.']), true); }catch(e2){ msg(amsg(e2)); } }; }
        msg(amsg(err), false, extra);
      }
      go.disabled = false; go.textContent = was; });
    if(AU.link && AU.link.error){ msg(tx(AM.expired)); AU.link = null; }
    m.querySelector('#lgender').addEventListener('change',()=>{ m.querySelector('#lgErr').hidden = true; });
    m.querySelector('#lbirth').addEventListener('change',()=>{ m.querySelector('#lbErr').hidden = true; });
  }});

/* ---- Forgot password (sample: the real email and reset start once the login server is connected) ---- */
let fStep = 1, fMail = '';
P.forgot = () => {
  if(AU.link && AU.link.type==='recovery'){ fStep = 3; AU.link = null; }   /* came back from the reset email */
  const T = a => esc(tx(a));
  const dots = `<ol class="fp-steps" aria-label="${T(['ধাপ','الخطوات','Steps'])}">${[['ইমেইল','البريد','Email'],['লিংক','الرابط','Link'],['নতুন পাসওয়ার্ড','كلمة جديدة','New password']].map((x,i)=>`<li class="${i+1<fStep?'done':i+1===fStep?'on':''}"><span>${num(i+1)}</span>${T(x)}</li>`).join('')}</ol>`;
  let body;
  if(fStep===1) body = `<h1 class="fp-h">${T(['পাসওয়ার্ড ভুলে গেছেন?','نسيت كلمة المرور؟','Forgot your password?'])}</h1>
    <p class="muted">${T(['যে ইমেইল দিয়ে অ্যাকাউন্ট খুলেছেন সেটা লিখুন। আমরা সেখানে নতুন পাসওয়ার্ড দেওয়ার একটা লিংক পাঠাব।','اكتب البريد الذي فتحت به حسابك، وسنرسل إليه رابطًا لتعيين كلمة مرور جديدة.','Enter the email you signed up with. We will send a link there to set a new password.'])}</p>
    <div class="field"><label for="femail">${t('a_email')}</label><input id="femail" type="email" autocomplete="email" value="${esc(fMail)}" required>
      <span class="lg-err" id="feErr" role="alert" hidden>${T(['সঠিক ইমেইল লিখুন।','اكتب بريدًا صحيحًا.','Please enter a valid email.'])}</span></div>
    <button class="btn block" type="submit">${T(['রিসেট লিংক পাঠান','أرسل رابط الاستعادة','Send reset link'])}</button>`;
  else if(fStep===2) body = `<div class="fp-ic" aria-hidden="true">✉️</div><h1 class="fp-h">${T(['ইমেইল দেখুন','تفقّد بريدك','Check your email'])}</h1>
    <p class="muted">${T(['এই ঠিকানায় অ্যাকাউন্ট থাকলে একটা লিংক গেছে:','إن كان لهذا البريد حساب فقد أرسلنا رابطًا إلى:','If an account uses this address, we sent a link to:'])} <b dir="ltr">${esc(fMail)}</b></p>
    <ul class="fp-tips"><li>${T(['লিংকটা ১ ঘণ্টা কাজ করবে।','يعمل الرابط ساعة واحدة.','The link works for 1 hour.'])}</li><li>${T(['না পেলে স্প্যাম বা প্রমোশন ফোল্ডার দেখুন।','إن لم يصلك فتفقّد مجلد الرسائل المزعجة.','Not there? Check spam or promotions.'])}</li></ul>
    ${AU.on?'':`<button class="btn block" type="button" id="fOpen">${T(['নমুনা: ইমেইলের লিংকে ক্লিক করুন','مثال: اضغط الرابط في البريد','Sample: click the link in the email'])}</button>`}
    <div class="fp-row"><button class="link small" type="button" id="fAgain">${T(['আবার পাঠান','أعد الإرسال','Send again'])}</button><button class="link small" type="button" id="fBack">${T(['অন্য ইমেইল দিন','بريد آخر','Use another email'])}</button></div>`;
  else if(fStep===3) body = `<h1 class="fp-h">${T(['নতুন পাসওয়ার্ড দিন','عيّن كلمة مرور جديدة','Set a new password'])}</h1>
    <div class="field"><label for="fp1">${T(['নতুন পাসওয়ার্ড','كلمة المرور الجديدة','New password'])}</label><input id="fp1" type="password" autocomplete="new-password" minlength="8" required>
      <span class="hint">${T(['কমপক্ষে ৮ অক্ষর, একটা সংখ্যা সহ।','٨ أحرف على الأقل مع رقم.','At least 8 characters, with a number.'])}</span></div>
    <div class="field"><label for="fp2">${T(['আবার লিখুন','أعد كتابتها','Type it again'])}</label><input id="fp2" type="password" autocomplete="new-password" required>
      <span class="lg-err" id="fpErr" role="alert" hidden></span></div>
    <button class="btn block" type="submit">${T(['পাসওয়ার্ড বদলান','غيّر كلمة المرور','Change password'])}</button>`;
  else body = `<div class="fp-ic ok" aria-hidden="true">✓</div><h1 class="fp-h">${T(['পাসওয়ার্ড বদলেছে','تم تغيير كلمة المرور','Password changed'])}</h1>
    <p class="muted">${T(['এখন নতুন পাসওয়ার্ড দিয়ে লগইন করুন।','سجّل الدخول الآن بكلمة المرور الجديدة.','Log in now with your new password.'])}</p>
    <a class="btn block" href="${AU.user()?'#profile':'#login'}" id="fDone">${AU.user()?t('profile'):t('l_go')}</a>`;
  return { title:t('l_forgot'), h:`<section class="auth">
  <div class="art">${A.pattern('fp-pat',56).replace('class="pat"','class="pat" style="position:absolute;inset:0;width:100%;height:100%;opacity:.07"')}
    <div style="position:relative"><p class="ar">إِنَّ مَعَ الْعُسْرِ يُسْرًا</p><h2 style="font-size:clamp(22px,2.4vw,30px)">${T(['নিশ্চয়ই কষ্টের সাথে আছে স্বস্তি।','إن مع العسر يسرًا.','With hardship comes ease.'])}</h2><p style="color:#AFBDCD;margin-block-start:8px">${T(['সূরা আশ-শারহ ৯৪:৬','سورة الشرح ٩٤:٦','Surah Ash-Sharh 94:6'])}</p></div></div>
  <div class="box"><form id="fform" novalidate>
    <img src="img/mark.png" alt="" width="70" height="88" style="width:70px;height:auto">
    ${fStep<4?dots:''}${body}
    ${fStep<4?`<a class="link small" href="#login" style="justify-self:start">${T(['লগইনে ফিরুন','العودة إلى الدخول','Back to login'])}</a>`:''}
    ${AU.on?`<div class="lg-msg" id="fMsg" role="status" hidden></div>`:`<div class="notice small">${I.info}<span>${T(['এটা দেখার জন্য নমুনা। লগইন সার্ভার যুক্ত হলে সত্যিকারের ইমেইল যাবে।','هذا نموذج للعرض. سيُرسل البريد فعليًا بعد ربط خادم الدخول.','This is a sample to look at. Real emails go out once the login server is connected.'])}</span></div>`}
  </form></div></section>`,
  on(m){
    const go = n => { fStep = n; A.render(); };
    m.querySelector('#fform').addEventListener('submit',e=>{ e.preventDefault();
      const fm = txt => { const b = m.querySelector('#fMsg'); if(b){ b.hidden = !txt; b.textContent = txt||''; } };
      const busy = v => { const b = m.querySelector('#fform button[type=submit]'); if(b) b.disabled = v; };
      if(fStep===1){ const v = m.querySelector('#femail').value.trim(), ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); m.querySelector('#feErr').hidden = ok; if(!ok){ m.querySelector('#femail').focus(); return; } fMail = v;
        if(!AU.on) return go(2);
        busy(true); AU.recover(v).then(()=>go(2), err=>{ busy(false); fm(amsg(err)); }); }
      else if(fStep===3){ const a = m.querySelector('#fp1').value, b = m.querySelector('#fp2').value, er = m.querySelector('#fpErr');
        const msg = !pwOk(a) ? AM.weak : a!==b ? ['দুটো পাসওয়ার্ড মেলেনি।','كلمتا المرور غير متطابقتين.','The two passwords do not match.'] : null;
        er.hidden = !msg; if(msg){ er.textContent = tx(msg); return; }
        if(!AU.on) return go(4);
        busy(true); AU.setPassword(a).then(()=>go(4), err=>{ busy(false); er.hidden = false; er.textContent = amsg(err); }); } });
    const on = (id,f) => { const x = m.querySelector(id); if(x) x.addEventListener('click',f); };
    on('#fOpen',()=>go(3)); on('#fBack',()=>go(1));
    on('#fAgain',()=>{ if(!AU.on) return A.toast(tx(['নমুনা: লিংক আবার পাঠানো হলো।','مثال: أُعيد إرسال الرابط.','Sample: link sent again.']));
      AU.recover(fMail).then(()=>A.toast(tx(['নতুন লিংক পাঠানো হয়েছে।','أُرسل رابط جديد.','A new link has been sent.'])), err=>A.toast(amsg(err))); });
    on('#fDone',()=>{ fStep = 1; fMail = ''; });
  }};
};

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
      <div class="field"><label for="acountry">${t('a_country')} *</label><select id="acountry" required><option value="">${t('a_pick')}</option>${A.countryOptions('')}</select></div>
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
/* About: how we work and how we think (text from Ismail, lightly edited) */
const AB = {
  t:['আমাদের কর্মধারা ও চিন্তা-বিকাশ','منهجنا ورؤيتنا الفكرية','How we work and how we think'],
  p1:['জ্ঞানগত জাগরণের এক মহাপ্রত্যয় নিয়ে আদ-দিরাসাহর প্রতিষ্ঠা, তারুণ্যের ঐশ্বর্য আর ইলমে ওহীর আলোয় দীপ্ত কিছু তরুণের হাত ধরে। এই স্বপ্নবাজ তরুণদের আকাশছোঁয়া স্বপ্নের ঊর্ধ্বযাত্রার বাহন হতে যাচ্ছে Ad-Dirasah Online Academy (DOA)।',
      'تأسّست الدراسة بعزمٍ كبيرٍ على نهضةٍ علمية، على أيدي شبابٍ يتألّقون بحيوية الشباب ونور علم الوحي. وأكاديمية الدراسة أونلاين (DOA) هي المركب الذي يحمل أحلام هؤلاء الشباب نحو آفاقها العالية.',
      'Ad-Dirasah was founded with a great resolve for an awakening in knowledge, by young people bright with the energy of youth and the light of revealed knowledge. Ad-Dirasah Online Academy (DOA) is the vehicle that will carry their high hopes upward.'],
  p2:['আদ-দিরাসাহ মনে করে, একটি সমাজ শীর্ষে পৌঁছায় এই ধারাবাহিকতায়:','ترى الدراسة أن المجتمع يبلغ قمّته بهذا التسلسل:','We believe a society reaches its height through this sequence:'],
  steps:[['পাঠ','القراءة','Reading'],['চিন্তাবিকাশ','نموّ الفكر','Growth in thought'],['নিখাদ বোধ-বিশ্বাস','صفاء العقيدة والفهم','Sound belief'],['জাগরণ','النهضة','Awakening'],['সফলতা','الفلاح','Success']],
  p3:['তাই প্রাথমিকভাবে চারটি প্রোগ্রামে আমাদের পাঠ্যক্রম সাজানো হয়েছে। প্রতিটি প্রোগ্রামের রয়েছে নিজস্ব লক্ষ্য, আর তা পূরণে থাকবে:','ولذلك نُظّم منهجنا مبدئيًا في أربعة برامج، لكلٍّ منها أهدافه الخاصة، ولتحقيقها تكون:','So, to begin with, our curriculum is arranged in four programs. Each has its own aims, and to meet them there will be:'],
  how:[['গুচ্ছ কোর্স','دوراتٌ مجمّعة','Course bundles'],['বিষয়ভিত্তিক অন-ডিমান্ড কোর্স','دوراتٌ عند الطلب في الموضوع','On-demand courses on the subject'],['সাপ্তাহিক ও মাসিক মাজলিস','مجالس أسبوعية وشهرية','Weekly and monthly majlis']],
  pt:['আমাদের চারটি প্রোগ্রাম','برامجنا الأربعة','Our four programs'],
  ord:[['১ম প্রোগ্রাম','البرنامج الأول','Program 1'],['২য় প্রোগ্রাম','البرنامج الثاني','Program 2'],['৩য় প্রোগ্রাম','البرنامج الثالث','Program 3'],['৪র্থ প্রোগ্রাম','البرنامج الرابع','Program 4']],
  progs:[
    ['quran',['কুরআন শেখাবে এবং প্রজন্মকে কুরআনের সাথে যুক্ত করবে। হাদীস ও সাহাবায়ে কেরামের আসারের আলোকে বিশুদ্ধ তাফসীরের মাধ্যমে কুরআনের জ্ঞান তাদের হৃদয়ে রোপণ করবে।',
      'يعلّم القرآنَ ويربط الجيل به، ويغرس علومه في قلوبهم من خلال التفسير الصحيح في ضوء الحديث وآثار الصحابة رضي الله عنهم.',
      'Teaches the Qur\'an and connects the new generation to it, planting its knowledge in them through sound tafsir in the light of the hadith and the reports of the Companions.']],
    ['islamic',['প্রজন্মের মাঝে ইসলাম সম্পর্কে সুস্পষ্ট ধারণা ছড়িয়ে দেবে এবং ইসলামের গুরুত্বপূর্ণ শাখাগুলোর মৌলিক জ্ঞান শেখাবে। ইসলামী সমাজভাবনা, ইসলামী আইন ও বিশ্বভাবনায় তাদের চিন্তাকে আলোড়িত করবে, আর বিশ্ববাস্তবতার আলোকে ইসলামী আদর্শের যুগোপযোগী ভাষ্য নির্মাণ করবে।',
      'ينشر تصوّرًا واضحًا عن الإسلام بين الجيل، ويعلّم أساسيات فروعه المهمّة، ويحرّك تفكيرهم في الفكر الاجتماعي والتشريع الإسلامي والرؤية العالمية، ويصوغ خطابًا معاصرًا للمنهج الإسلامي في ضوء الواقع العالمي.',
      'Spreads a clear understanding of Islam and teaches the basics of its key branches. It stirs young minds on Islamic social thought, Islamic law and a world view, and builds a voice for the Islamic ideal that speaks to today\'s world.']],
    ['arabic',['আরবি ভাষা শিক্ষার মাধ্যমে প্রজন্মকে কুরআন ও হাদীসের সাথে সরাসরি পরিচিত করবে এবং তাদের আত্মিক যোগসূত্র হয়ে কাজ করবে। ফলে কুরআন ও হাদীসের ভাষাতেই তারা ইসলামের চেতনা ও বোধ-বিশ্বাসে সমৃদ্ধ হবে।',
      'يعرّف الجيلَ بالقرآن والحديث مباشرةً من خلال تعلّم العربية، ويكون صلةً روحيةً لهم بهما، فيتغذّون بروح الإسلام وعقيدته بلغة القرآن والحديث نفسها.',
      'Introduces the new generation directly to the Qur\'an and hadith by teaching Arabic, and becomes their spiritual bond with them, so they grow in the spirit and beliefs of Islam in the very language of the Qur\'an and hadith.']],
    ['youth',['তরুণ-তরুণীদের আধুনিকতার বিষাক্ত দিকগুলো সম্পর্কে সচেতন করবে এবং একবিংশ শতাব্দীর জাহিলিয়্যাতগুলো তাদের সামনে চিহ্নিত করবে। জ্ঞানগত ও মনস্তাত্ত্বিকভাবে তাদের উম্মাহসচেতন মুসলিম ব্যক্তিত্বে রূপান্তর করবে এবং আদর্শিক লড়াইয়ের জন্য প্রস্তুত করবে।',
      'يوعّي الشباب والفتيات بسموم الحداثة، ويكشف لهم جاهليات القرن الحادي والعشرين، ويصوغ منهم شخصياتٍ مسلمةً واعيةً بالأمة علميًا ونفسيًا، ويؤهّلهم للمعركة الفكرية.',
      'Makes young men and women aware of the harms in modernity and names the jahiliyyah of the twenty-first century for them. It shapes them, in knowledge and in mind, into Muslims who care for the Ummah, and prepares them for the struggle of ideas.']]
  ],
  ft:['আমাদের প্রথম পাঠ','درسنا الأول','Our first lesson'],
  f:['আরবি ভাষা প্রোগ্রামের অল স্কিল এরাবিক ল্যাঙ্গুয়েজ কোর্সের মাধ্যমে ইলমে ওহীর মূল উৎসের সাথে যোগসূত্র তৈরি করেই শুরু হচ্ছে আমাদের প্রথম পাঠ। ধীরে ধীরে সব প্রোগ্রাম আরও বিস্তারিত কার্যক্রমের মাধ্যমে পূর্ণতা পাবে, ইন শা আল্লাহ।',
     'يبدأ درسنا الأول بدورة اللغة العربية الشاملة لجميع المهارات ضمن برنامج اللغة العربية، لنصل الطلاب بالمصدر الأصيل لعلم الوحي. ثم تكتمل البرامج كلها تدريجيًا بأنشطةٍ أكثر تفصيلًا، إن شاء الله.',
     'Our first lesson begins with the All-Skill Arabic Language course in the Arabic program, building a link to the original source of revealed knowledge. Step by step, every program will grow with more detailed activities, in sha Allah.'],
  fbtn:['আরবি প্রোগ্রাম দেখুন','اعرض برنامج العربية','See the Arabic program'],
  rt:['সামনের পথ','الطريق أمامنا','The road ahead'],
  r:['বিশ্ববাস্তবতার চ্যালেঞ্জ পেরোতে বহুমুখী কার্যক্রমের মধ্য দিয়ে এগিয়ে চলবে আদ-দিরাসাহ। জ্ঞানের আলোয় দীপ্ত ও উম্মাহর চিন্তায় নিমগ্ন আলেমদের তত্ত্বাবধানে পাঠসমৃদ্ধ প্রোগ্রামগুলোর পাশাপাশি প্রকাশনা, রচনা ও মিডিয়া বিভাগের মাধ্যমে খুব শিগগিরই কার্যক্রম পূর্ণতা পাবে, ইন শা আল্লাহ।',
     'تمضي الدراسة في أنشطةٍ متعدّدة لمواجهة تحدّيات الواقع العالمي. وإلى جانب البرامج العلمية بإشراف علماء أضاءهم نور العلم وشغلهم همّ الأمة، ستكتمل أعمالنا قريبًا بقسم النشر وقسم التأليف وقسم الإعلام، إن شاء الله.',
     'Ad-Dirasah will move forward through many kinds of work to meet the challenges of today\'s world. Alongside programs rich in study, led by scholars lit by knowledge and devoted to the Ummah\'s concerns, our work will soon be complete with publishing, writing and media departments, in sha Allah.'],
  depts:[['publishing',['প্রকাশনা বিভাগ','قسم النشر','Publishing']],['writing',['রচনা বিভাগ','قسم التأليف','Writing']],['media',['মিডিয়া বিভাগ','قسم الإعلام','Media']]],
  dmore:['বিস্তারিত পরিকল্পনা দেখুন','اعرض الخطة المفصّلة','See the detailed plan']
};
const abL = a => esc(tx(a));
const abSection = () => `
  <section class="band paper ab"><div class="wrap">
    <div class="ab-intro"><h2>${abL(AB.t)}</h2><p class="lead">${abL(AB.p1)}</p><p>${abL(AB.p2)}</p>
      <ol class="ab-flow">${AB.steps.map(s=>`<li>${abL(s)}</li>`).join('')}</ol>
      <p>${abL(AB.p3)}</p><ul class="ab-how">${AB.how.map(h=>`<li>${abL(h)}</li>`).join('')}</ul></div>
    <h3 class="ab-pt">${abL(AB.pt)}</h3>
    <div class="ab-progs">${AB.progs.map(([id,txt],i)=>{ const p = D.PROGRAMS.find(x=>x.id===id); return `<a class="ab-prog" href="#program-${id}" style="--pc:${p.pc}"><small>${abL(AB.ord[i])}</small><b>${abL(p.name)}</b><p>${abL(txt)}</p></a>`; }).join('')}</div>
    <div class="ab-first"><div><h3>${abL(AB.ft)}</h3><p>${abL(AB.f)}</p></div><a class="btn gold" href="#program-arabic">${abL(AB.fbtn)}</a></div>
    <div class="ab-road"><h3>${abL(AB.rt)}</h3><p>${abL(AB.r)}</p><ul class="ab-depts">${AB.depts.map(([id,d])=>`<li><a href="#dept-${id}" title="${abL(AB.dmore)}">${abL(d)}<span aria-hidden="true" class="ab-dgo">›</span></a></li>`).join('')}</ul></div>
  </div></section>`;
P.about = () => ({ title:t('about'), h: A.ph(t('about'), t('ab_lead'), 'الدراسة', [[null,t('about')]]) + `
  <section class="band"><div class="wrap cols2">
    <div><h2 style="margin-block-end:16px">${t('ab_1t')}</h2><p class="lead" style="color:var(--ink)">${t('ab_1')}</p></div>
    <div><h2 style="margin-block-end:16px">${t('ab_2t')}</h2><ul class="ticks" style="font-size:18px">${[1,2,3,4].map(i=>`<li>${t('ab_v'+i)}</li>`).join('')}</ul></div></div></section>
  ${abSection()}
  <section class="band navy"><div class="wrap"><p class="quote">وَقُل رَّبِّ زِدْنِي عِلْمًا</p><p class="quote-src">${t('ayah_src')}</p>
    <div class="world"><div><b>${esc(tx(['৬,০০০+','٦٬٠٠٠+','6,000+']))}</b><span>${esc(tx(['শিক্ষার্থী আমাদের সাথে পড়ছেন','طالب وطالبة يدرسون معنا','students learning with us']))}</span></div><div><b>${t('world_n')}</b><span>${t('f_countries')}</span></div><div><b>${num(4)}</b><span>${t('f_programs')}</span></div><div><b>${num(3)}</b><span>${t('f_langs')}</span></div></div></div></section>
  <section class="band ab-end"><div class="wrap"><div class="ab-cta">
    <div class="ab-cta-in">
      <span class="eyebrow">${esc(tx(['আপনার পথচলা','رحلتك تبدأ هنا','Your journey']))}</span>
      <h2>${esc(tx(['জ্ঞানের এই পথে আমাদের সঙ্গী হোন','كن رفيقنا في طريق العلم','Walk this path of knowledge with us']))}</h2>
      <p>${esc(tx(['প্রোগ্রাম বেছে নিন, লেভেল টেস্ট দিয়ে নিজের জায়গা জানুন, অথবা সরাসরি আমাদের সাথে কথা বলুন।','اختر برنامجك، واعرف مستواك باختبار قصير، أو تحدّث معنا مباشرة.','Choose a program, find your level with a short test, or talk to us directly.']))}</p>
      <div class="ab-cta-b"><a class="btn gold" href="#programs">${t('programs')}</a><a class="btn light" href="#placement">${t('placement')}</a><a class="btn light" href="${A.waLink()}" target="_blank" rel="noopener">${I.wa}${esc(tx(['হোয়াটসঅ্যাপে কথা বলুন','تحدّث عبر واتساب','Chat on WhatsApp']))}</a></div>
      <div class="ab-cta-l"><a href="#teachers">${t('teachers')}</a><a href="#faq">${t('faq')}</a><a href="#contact">${t('contact')}</a></div>
    </div></div></div></section>` });

P.faq = () => ({ title:t('faq'), h: A.ph(t('faq'), '', A.lang()==='ar'?'؟':'?', [[null,t('faq')]]) + `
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
        <div class="card cinfo"><h3 style="margin:0 0 10px">${t('follow')}</h3>${A.socialRow('soc-big')}</div>
        <div class="card cinfo"><h3 style="margin:0 0 10px">${t('c_quick')}</h3>
          <div class="qlinks"><a href="#faq">${I.info}<span>${t('faq')}</span></a><a href="#admission">${I.award}<span>${t('admission')}</span></a><a href="#verify">${I.check}<span>${t('verify')}</span></a><a href="#tutors">${I.user}<span>${t('tutors')}</span></a></div></div>
      </div>
    </div>
  </div></section>`,
  on(m){
    let topic='adm';
    m.addEventListener('click', e => {
      const cp=e.target.closest('[data-copy]'); if(cp){ A.copyText(cp.dataset.copy, cp); }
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
