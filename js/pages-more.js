/* Kidsland, book store, cart, private tutors, donations */
(() => {
const A = APP, {D,I,t,tx,num,esc,money} = A;
const P = window.PAGE;
const K = '#153151';

/* ---- Kidsland illustrations (original drawings) ---- */
const ART = {
  letters:`<rect x="10" y="30" width="32" height="32" rx="7" fill="#fff" stroke="${K}" stroke-width="3"/><rect x="44" y="18" width="32" height="32" rx="7" fill="#FF7A62" stroke="${K}" stroke-width="3"/><rect x="78" y="34" width="32" height="32" rx="7" fill="#8FD8F7" stroke="${K}" stroke-width="3"/>
    <text x="26" y="54" font-family="Amiri" font-size="22" font-weight="700" text-anchor="middle" fill="${K}">أ</text><text x="60" y="42" font-family="Amiri" font-size="22" font-weight="700" text-anchor="middle" fill="#fff">ب</text><text x="94" y="58" font-family="Amiri" font-size="22" font-weight="700" text-anchor="middle" fill="${K}">ت</text>`,
  book:`<path d="M60 26C48 18 30 16 14 19v46c16-3 34-1 46 7 12-8 30-10 46-7V19c-16-3-34-1-46 7Z" fill="#fff" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M60 26v46" stroke="${K}" stroke-width="3"/><path d="M24 32h24M24 42h24M72 32h24M72 42h24" stroke="#7EDDB4" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="14" r="5" fill="#FFC94A" stroke="${K}" stroke-width="3"/>`,
  moon:`<path d="M70 12a32 32 0 1 0 26 50A28 28 0 0 1 70 12Z" fill="#FFC94A" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="m28 18 3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1Z" fill="#fff" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="100" cy="22" r="4" fill="#fff" stroke="${K}" stroke-width="2.5"/><circle cx="62" cy="44" r="3" fill="${K}"/><path d="M60 54q6 5 12 0" stroke="${K}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  ship:`<path d="M8 70q13-8 26 0t26 0 26 0 26 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M22 50h76l-10 16H32Z" fill="#B07B4F" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><rect x="40" y="30" width="40" height="20" rx="4" fill="#FFE6A8" stroke="${K}" stroke-width="3"/><path d="M50 30l10-12 10 12" fill="#FF7A62" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><circle cx="52" cy="40" r="3" fill="${K}"/><circle cx="68" cy="40" r="3" fill="${K}"/>`,
  heart:`<path d="M60 76S22 56 18 34c-3-14 7-24 19-24 9 0 16 5 23 14 7-9 14-14 23-14 12 0 22 10 19 24-4 22-42 42-42 42Z" fill="#FF7A62" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><circle cx="48" cy="38" r="3.5" fill="${K}"/><circle cx="72" cy="38" r="3.5" fill="${K}"/><path d="M50 50q10 9 20 0" stroke="${K}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  chat:`<path d="M12 18h56a8 8 0 0 1 8 8v22a8 8 0 0 1-8 8H36l-14 12V56h-10a8 8 0 0 1-8-8V26a8 8 0 0 1 8-8Z" fill="#fff" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M84 34h20a8 8 0 0 1 8 8v16a8 8 0 0 1-8 8h-4v10l-12-10h-4" fill="#8FD8F7" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><text x="40" y="45" font-family="Amiri" font-size="24" font-weight="700" text-anchor="middle" fill="${K}">مرحبا</text>`,
  mat:`<rect x="30" y="8" width="60" height="76" rx="6" fill="#7EDDB4" stroke="${K}" stroke-width="3"/><path d="M42 36q18-22 36 0v38H42Z" fill="#fff" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M38 16h44M38 80h44" stroke="${K}" stroke-width="2" stroke-dasharray="3 4"/><circle cx="60" cy="54" r="5" fill="#FFC94A" stroke="${K}" stroke-width="2.5"/>`
};
window.KIDART = ic => `<svg viewBox="0 0 120 90" role="img" aria-hidden="true">${ART[ic]||ART.book}</svg>`;

const NOOR = `<svg class="noor" viewBox="0 0 260 320" role="img" aria-label="Noor"><g class="bob">
  <circle cx="130" cy="22" r="12" fill="none" stroke="${K}" stroke-width="6"/>
  <path d="M84 70c0-24 20-36 46-36s46 12 46 36Z" fill="${K}"/><path d="M118 34h24" stroke="${K}" stroke-width="8" stroke-linecap="round"/>
  <rect x="70" y="66" width="120" height="14" rx="7" fill="#D4AF5A" stroke="${K}" stroke-width="4"/>
  <path d="M78 80h104l10 120c1 12-8 22-20 22H88c-12 0-21-10-20-22Z" fill="#FFE18A" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M100 80l-8 142M160 80l8 142" stroke="#F2B93B" stroke-width="5"/>
  <ellipse cx="130" cy="150" rx="40" ry="44" fill="#FFF3C4"/>
  <g class="blink"><ellipse cx="114" cy="142" rx="7" ry="10" fill="${K}"/><ellipse cx="146" cy="142" rx="7" ry="10" fill="${K}"/><circle cx="116" cy="138" r="2.5" fill="#fff"/><circle cx="148" cy="138" r="2.5" fill="#fff"/></g>
  <circle cx="102" cy="162" r="7" fill="#FF9C86" opacity=".7"/><circle cx="158" cy="162" r="7" fill="#FF9C86" opacity=".7"/>
  <path d="M116 166q14 14 28 0" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/>
  <rect x="74" y="222" width="112" height="18" rx="9" fill="#D4AF5A" stroke="${K}" stroke-width="5"/>
  <path d="M100 240h60l-8 22h-44Z" fill="${K}"/></g>
  <ellipse cx="130" cy="306" rx="56" ry="9" fill="${K}" opacity=".12"/></svg>`;

const HILLS = `<svg class="scene" viewBox="0 0 1440 260" preserveAspectRatio="none" aria-hidden="true">
  <circle cx="1240" cy="70" r="46" fill="#FFC94A"/>
  <g fill="#fff" opacity=".9"><ellipse cx="220" cy="60" rx="70" ry="22"/><ellipse cx="270" cy="48" rx="46" ry="26"/><ellipse cx="980" cy="40" rx="60" ry="18"/><ellipse cx="1020" cy="30" rx="36" ry="20"/></g>
  <path d="M0 170Q240 90 480 160T960 150T1440 140V260H0Z" fill="#A6E3C4"/>
  <path d="M0 210Q300 140 620 200T1440 190V260H0Z" fill="#7EDDB4"/>
  <g><rect x="1100" y="150" width="8" height="34" fill="#B07B4F"/><circle cx="1104" cy="140" r="24" fill="#5CC995"/><rect x="300" y="168" width="7" height="30" fill="#B07B4F"/><circle cx="303" cy="160" r="20" fill="#5CC995"/></g>
  <g transform="translate(640 120)"><rect x="0" y="40" width="90" height="50" fill="#fff" stroke="${K}" stroke-width="4"/><path d="M10 40q35-46 70 0Z" fill="#FFC94A" stroke="${K}" stroke-width="4"/><rect x="34" y="62" width="22" height="28" rx="11" fill="#8FD8F7" stroke="${K}" stroke-width="3"/><path d="M45 -6v-8" stroke="${K}" stroke-width="3"/><circle cx="45" cy="-2" r="3" fill="${K}"/></g>
</svg>`;

const kidCard = k => `<a class="kc" href="#kid-${k.id}" style="--kcol:${k.kc}"><div class="kt">${KIDART(k.ic)}<span class="age">${t('k_years',{x:num(k.age[0])+'–'+num(k.age[1])})}</span></div>
  <div class="kb"><h3>${esc(tx(k.t))}</h3><p>${esc(tx(k.s))}</p><div class="kf"><span>${k.f==='live'?t('f_live'):t('f_rec')} · ${t('lessons',{n:k.les})}</span><span>${money(k.bdt,k.usd)}</span></div></div></a>`;

/* All 28 letters: [letter, name bn/ar/en, word with harakat, meaning bn/ar/en, picture] */
const LETTERS = [
  ['أ',['আলিফ','ألف','Alif'],'أَرْنَب',['খরগোশ','أرنب','rabbit'],'🐇'],['ب',['বা','باء','Ba'],'بَيْت',['ঘর','بيت','house'],'🏠'],
  ['ت',['তা','تاء','Ta'],'تُفَّاح',['আপেল','تفاح','apple'],'🍎'],['ث',['ছা','ثاء','Tha'],'ثَعْلَب',['শিয়াল','ثعلب','fox'],'🦊'],
  ['ج',['জীম','جيم','Jim'],'جَمَل',['উট','جمل','camel'],'🐫'],['ح',['হা','حاء','Ḥa'],'حِصَان',['ঘোড়া','حصان','horse'],'🐎'],
  ['خ',['খা','خاء','Kha'],'خُبْز',['রুটি','خبز','bread'],'🍞'],['د',['দাল','دال','Dal'],'دُبّ',['ভালুক','دب','bear'],'🐻'],
  ['ذ',['যাল','ذال','Dhal'],'ذُرَة',['ভুট্টা','ذرة','corn'],'🌽'],['ر',['রা','راء','Ra'],'رِيشَة',['পালক','ريشة','feather'],'🪶'],
  ['ز',['যা','زاي','Zay'],'زَهْرَة',['ফুল','زهرة','flower'],'🌸'],['س',['সীন','سين','Sin'],'سَمَكَة',['মাছ','سمكة','fish'],'🐟'],
  ['ش',['শীন','شين','Shin'],'شَمْس',['সূর্য','شمس','sun'],'☀️'],['ص',['সোয়াদ','صاد','Ṣad'],'صَقْر',['বাজপাখি','صقر','falcon'],'🦅'],
  ['ض',['দোয়াদ','ضاد','Ḍad'],'ضِفْدَع',['ব্যাঙ','ضفدع','frog'],'🐸'],['ط',['ত্বা','طاء','Ṭa'],'طَائِرَة',['বিমান','طائرة','airplane'],'✈️'],
  ['ظ',['যোয়া','ظاء','Ẓa'],'ظَرْف',['খাম','ظرف','envelope'],'✉️'],['ع',['আইন','عين','ʿAyn'],'عِنَب',['আঙুর','عنب','grapes'],'🍇'],
  ['غ',['গাইন','غين','Ghayn'],'غَيْمَة',['মেঘ','غيمة','cloud'],'☁️'],['ف',['ফা','فاء','Fa'],'فِيل',['হাতি','فيل','elephant'],'🐘'],
  ['ق',['ক্বাফ','قاف','Qaf'],'قَمَر',['চাঁদ','قمر','moon'],'🌙'],['ك',['কাফ','كاف','Kaf'],'كِتَاب',['বই','كتاب','book'],'📖'],
  ['ل',['লাম','لام','Lam'],'لَيْمُون',['লেবু','ليمون','lemon'],'🍋'],['م',['মীম','ميم','Mim'],'مَوْز',['কলা','موز','banana'],'🍌'],
  ['ن',['নূন','نون','Nun'],'نَحْلَة',['মৌমাছি','نحلة','bee'],'🐝'],['ه',['হা','هاء','Ha'],'هَدِيَّة',['উপহার','هدية','gift'],'🎁'],
  ['و',['ওয়াও','واو','Waw'],'وَرْدَة',['গোলাপ','وردة','rose'],'🌹'],['ي',['ইয়া','ياء','Ya'],'يَد',['হাত','يد','hand'],'✋']
];
const KL_NOJOIN = 'اأدذرزو';
const KL_UI = {
  forms:['বর্ণটা শব্দে যেভাবে বসে','أشكال الحرف في الكلمة','How it looks in a word'],
  f:[['একা','مفردًا','Alone'],['শুরুতে','في الأول','Start'],['মাঝে','في الوسط','Middle'],['শেষে','في الآخر','End']],
  word:['এই বর্ণ দিয়ে শব্দ','كلمة بهذا الحرف','A word with this letter'],
  hear:['শুনি','اسمع','Listen'], prev:['আগের বর্ণ','الحرف السابق','Previous letter'], next:['পরের বর্ণ','الحرف التالي','Next letter'],
  close:['বন্ধ করো','إغلاق','Close'], noplay:['শব্দ চালানো গেল না, আবার চাপো','تعذّر تشغيل الصوت، اضغط مرة أخرى','The sound didn\'t play, tap again'],
  of:['২৮টার মধ্যে','من ٢٨','of 28']
};
const KL_COL = [['#FFE7A3','#FFC94A'],['#CDEFFF','#5DBBF0'],['#FFD3C9','#FF7A62'],['#D9F5E8','#3FBF88']];
const klForms = ch => { const x = ch==='أ'?'ا':ch, Z='\u200d'; return KL_NOJOIN.includes(ch) ? [x,x,Z+x,Z+x] : [x,x+Z,Z+x+Z,Z+x]; };
function klCard(i){
  const x = LETTERS[i], [bg,ac] = KL_COL[i%4], fm = klForms(x[0]), L = a => esc(tx(a));
  return `<div class="klc" role="dialog" aria-modal="true" aria-label="${L(x[1])}" style="--kb:${bg};--ka:${ac}">
    <button type="button" class="klc-x" data-klx aria-label="${L(KL_UI.close)}">×</button>
    <div class="klc-top"><span class="klc-n">${num(i+1)} ${L(KL_UI.of)}</span>
      <div class="klc-big" lang="ar" dir="rtl">${x[0]}</div><b class="klc-name">${L(x[1])}</b></div>
    <div class="klc-word"><span class="klc-pic" aria-hidden="true">${x[4]}</span><div><small>${L(KL_UI.word)}</small><b lang="ar" dir="rtl">${esc(x[2])}</b>${A.lang()==='ar'?'':`<span>${L(x[3])}</span>`}</div></div>
    <div class="klc-forms"><small>${L(KL_UI.forms)}</small><div dir="rtl">${KL_UI.f.map((f,j)=>`<span><b lang="ar">${fm[j]}</b><i>${L(f)}</i></span>`).join('')}</div></div>
    <div class="klc-nav"><button type="button" class="k-btn white" data-klgo="${(i+27)%28}" aria-label="${L(KL_UI.prev)}">‹</button>
      <button type="button" class="k-btn" data-klsay="${i}">🔊 ${L(KL_UI.hear)}</button>
      <button type="button" class="k-btn white" data-klgo="${(i+1)%28}" aria-label="${L(KL_UI.next)}">›</button></div>
  </div>`;
}
function klOpen(i){
  let ov = document.getElementById('klov');
  if(!ov){ ov = document.createElement('div'); ov.id='klov'; ov.className='klov'; document.body.appendChild(ov);
    ov.addEventListener('click', e => {
      if(e.target===ov || e.target.closest('[data-klx]')) return klClose();
      const g = e.target.closest('[data-klgo]'); if(g) return klOpen(+g.dataset.klgo);
      const s = e.target.closest('[data-klsay]'); if(s) klSpeak(+s.dataset.klsay);
    });
    document.addEventListener('keydown', e => { if(!document.getElementById('klov')?.classList.contains('open')) return;
      const cur = +ov.dataset.i, rtl = document.documentElement.dir==='rtl';
      if(e.key==='Escape') klClose();
      else if(e.key==='ArrowRight') klOpen((cur+(rtl?27:1))%28);
      else if(e.key==='ArrowLeft') klOpen((cur+(rtl?1:27))%28);
    });
    window.addEventListener('hashchange', klClose);
  }
  ov.dataset.i = i; ov.innerHTML = klCard(i); ov.classList.add('open');
  ov.querySelector('.klc').classList.add('pop'); ov.querySelector('[data-klsay]').focus({preventScroll:true});
  document.querySelectorAll('.k-letters [data-l]').forEach(b=>b.setAttribute('aria-pressed', +b.dataset.l===i));
}
function klClose(){ const ov=document.getElementById('klov'); if(!ov||!ov.classList.contains('open')) return; ov.classList.remove('open'); ov.innerHTML='';
  const b=document.querySelector(`.k-letters [data-l="${ov.dataset.i}"]`); b&&b.focus({preventScroll:true}); try{ klAudio && klAudio.pause(); }catch(_){} }
let klAudio = null;
function klSpeak(i){
  try{ if(klAudio){ klAudio.pause(); } klAudio = new Audio(`audio/letters/l${String(i).padStart(2,'0')}.mp3`); klAudio.play().catch(()=>A.toast(tx(KL_UI.noplay))); }catch(_){ A.toast(tx(KL_UI.noplay)); }
}

let kAge = 'all';
P.kidsland = () => ({ kids:true, title:'Kidsland', h:`<div class="k">
  <section class="k-hero"><div class="wrap">
    <div><span class="hello">${t('k_hello')}</span><h1>${t('k_title')}</h1><p class="lead" style="margin-block:16px 26px">${t('k_lead')}</p>
      <div style="display:flex;gap:14px;flex-wrap:wrap"><a class="k-btn" href="#kgrid">${t('k_start')}</a><a class="k-btn white" href="#kparents">${t('k_parents')}</a></div></div>
    <div class="kstage"><div class="kletters" aria-hidden="true"><span class="bub" style="top:2%;inset-inline-start:2%"><i>ا</i></span><span class="bub" style="top:0;inset-inline-end:6%"><i>ب</i></span><span class="bub" style="top:44%;inset-inline-end:0"><i>ت</i></span><span class="bub" style="top:50%;inset-inline-start:0"><i>ث</i></span></div>${NOOR}<span class="hello" style="margin:0;position:relative;z-index:1">${t('k_noor')}</span></div>
  </div>${HILLS}</section>
  <section class="k-band" id="kgrid"><div class="wrap">
    <h2>${t('k_courses')}</h2>
    <div class="ages" role="group" aria-label="${t('k_all')}">${[['all',t('k_all')],['4-6',t('k_age',{x:num(4)+'–'+num(6)})],['7-9',t('k_age',{x:num(7)+'–'+num(9)})],['10-12',t('k_age',{x:num(10)+'–'+num(12)})]].map(([v,l])=>`<button type="button" data-age="${v}" aria-pressed="${kAge===v}">${l}</button>`).join('')}</div>
    <div class="islands" id="kl"></div></div></section>
  <section class="k-band sun"><div class="wrap"><div class="k-why">
    ${[['k_w1','#fff','<circle cx="30" cy="30" r="24" fill="#fff" stroke="#153151" stroke-width="3"/><path d="M30 16v14l9 6" stroke="#153151" stroke-width="3.5" stroke-linecap="round" fill="none"/>'],
       ['k_w2','#fff','<path d="m30 6 7 15 16 2-12 11 3 16-14-8-14 8 3-16L7 23l16-2Z" fill="#FFC94A" stroke="#153151" stroke-width="3" stroke-linejoin="round"/>'],
       ['k_w3','#fff','<circle cx="20" cy="24" r="9" fill="#8FD8F7" stroke="#153151" stroke-width="3"/><circle cx="40" cy="24" r="9" fill="#FF7A62" stroke="#153151" stroke-width="3"/><path d="M6 52c2-10 8-14 14-14s12 4 14 14M26 52c2-10 8-14 14-14s12 4 14 14" fill="none" stroke="#153151" stroke-width="3"/>'],
       ['k_w4','#fff','<path d="M30 6 50 14v14c0 13-9 22-20 26-11-4-20-13-20-26V14Z" fill="#7EDDB4" stroke="#153151" stroke-width="3" stroke-linejoin="round"/><path d="m21 30 7 7 12-13" stroke="#153151" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>']]
      .map(([k,,svg])=>`<div><svg viewBox="0 0 60 60" aria-hidden="true">${svg}</svg><b>${t(k)}</b><span>${t(k+'d')}</span></div>`).join('')}
  </div></div></section>
  <section class="k-band"><div class="wrap" style="max-width:900px;text-align:center">
    <h2>${t('k_play')}</h2>
    <div class="k-letters" style="margin-block-start:24px">${LETTERS.map((l,i)=>`<button type="button" data-l="${i}" aria-label="${esc(tx(l[1]))}" aria-pressed="false">${l[0]}</button>`).join('')}</div>
    <div class="k-say" id="ksay" aria-live="polite">${t('k_tap')}</div></div></section>
  <section class="k-band mint" id="kparents"><div class="wrap"><div class="k-parent">
    <div><h2>${t('k_par_t')}</h2><p class="lead" style="margin-block:14px 22px">${t('k_par_d')}</p>
      <div style="display:flex;gap:12px;flex-wrap:wrap"><a class="k-btn" href="#kgrid">${t('k_start')}</a><a class="k-btn white" href="#contact">${t('contact')}</a></div></div>
    <div class="card" style="border:3px solid ${K};border-radius:24px;background:#FFF8EA">
      <div class="card-head"><h3 style="font-family:inherit">${t('this_week')}</h3><div class="stars-row">${[1,1,1,1,0].map(f=>`<svg viewBox="0 0 24 24"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9Z" fill="${f?'#FFC94A':'#fff'}" stroke="${K}" stroke-width="1.8" stroke-linejoin="round"/></svg>`).join('')}</div></div>
      <div class="prog-row" style="grid-template-columns:48px 1fr auto"><span class="sq" style="--pc:#FFD66B;width:48px;height:48px;color:${K}">ب</span><div><b>${esc(tx(D.KIDS[0].t))}</b><div class="bar"><i style="width:70%;background:#FF7A62"></i></div></div><b>${num(70)}%</b></div>
      <div class="prog-row" style="grid-template-columns:48px 1fr auto"><span class="sq" style="--pc:#B9D9FF;width:48px;height:48px;color:${K}">ق</span><div><b>${esc(tx(D.KIDS[2].t))}</b><div class="bar"><i style="width:45%;background:#7EDDB4"></i></div></div><b>${num(45)}%</b></div>
      <p class="small" style="margin-block-start:10px;color:#3D5874">${t('sample_student')}</p></div>
  </div></div></section></div>`,
  on(m){
    const draw = () => {
      const list = D.KIDS.filter(k=>{ if(kAge==='all') return true; const [a,b]=kAge.split('-').map(Number); return k.age[0]<=b && k.age[1]>=a; });
      m.querySelector('#kl').innerHTML = list.map(kidCard).join('');
      m.querySelectorAll('[data-age]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.age===kAge));
    };
    m.addEventListener('click', e => {
      const b=e.target.closest('[data-age]'); if(b){ kAge=b.dataset.age; draw(); }
      const l=e.target.closest('[data-l]'); if(l) klOpen(+l.dataset.l);
      if(e.target.closest('[data-kidadm]')) A.preset({who:'child'});
      const a=e.target.closest('a[href="#kgrid"],a[href="#kparents"]'); if(a){ e.preventDefault(); m.querySelector(a.getAttribute('href')).scrollIntoView({behavior:'smooth'}); }
    });
    draw();
  }});

P.kid = id => {
  const k = A.kid(id); if(!k) return null; const tc=A.teacher(k.tch);
  return { kids:true, nav:'kidsland', title:tx(k.t), h:`<div class="k">
  <section class="k-hero" style="background:linear-gradient(${k.kc},#FFF8EA)"><div class="wrap" style="padding-block-end:clamp(48px,6vw,80px)">
    <div><a href="#kidsland" class="hello" style="text-decoration:none">← ${t('k_back')}</a><h1>${esc(tx(k.t))}</h1><p class="lead" style="margin-block:14px 0">${esc(tx(k.s))}</p></div>
    <div style="width:min(100%,320px);justify-self:center;background:#fff;border:3px solid ${K};border-radius:32px;padding:24px;box-shadow:0 8px 0 ${K}">${KIDART(k.ic)}</div></div></section>
  <section class="k-band"><div class="wrap k-detail">
    <div><h2 style="margin-block-end:18px">${t('k_units')}</h2>
      <div class="k-units">${k.u.map((u,i)=>`<div><i style="background:${['#FFD66B','#9FE2C5','#B9D9FF','#FFB8A3'][i%4]}">${num(i+1)}</i><div><b>${esc(tx(u))}</b><span>${t('unit_les',{n:Math.round(k.les/k.u.length)})} · ${t('quiz')}</span></div></div>`).join('')}</div></div>
    <aside class="panel"><div style="font-size:34px;font-weight:800">${money(k.bdt,k.usd)}</div>
      <dl style="display:grid;grid-template-columns:auto 1fr;gap:8px 14px;margin:14px 0 18px;font-size:16px"><dt>${t('age')}</dt><dd style="margin:0;font-weight:800;text-align:end">${t('k_years',{x:num(k.age[0])+'–'+num(k.age[1])})}</dd>
        <dt>${t('format')}</dt><dd style="margin:0;font-weight:800;text-align:end">${k.f==='live'?t('f_live'):t('f_rec')}</dd><dt>${t('courses')}</dt><dd style="margin:0;font-weight:800;text-align:end">${t('lessons',{n:k.les})}</dd>
        <dt>${t('teacher')}</dt><dd style="margin:0;font-weight:800;text-align:end">${esc(tx(tc.name))}</dd></dl>
      <div style="display:grid;gap:12px"><a class="k-btn" href="#checkout-kid-${k.id}" style="justify-content:center">${t('k_join')}</a>
        <button class="k-btn white${A.inCart('kid',k.id)?' added':''}" type="button" data-add="kid|${k.id}" style="justify-content:center">${A.cartBtnInner('kid',k.id)}</button></div>
      <p class="small" style="margin-block-start:12px;color:#3D5874">${t('sample')}</p></aside>
  </div></section></div>`,
  };
};

/* ---- Book store ---- */
let bF = 'all', bC = 'all';
P.store = () => ({ title:t('store'), h: A.ph(t('store'), t('store_lead2'), 'المكتبة', [[null,t('store')]]) + `
  <section class="band"><div class="wrap">
    <div class="filters bfilters"><div class="seg" role="group" aria-label="${esc(tx(['বিভাগ','التصنيف','Category']))}">${[['all',t('all'),D.BOOKS.length],...D.BOOK_CATS.map(([k,l])=>[k,tx(l),D.BOOKS.filter(b=>b.cat===k).length])].map(([v,l,n])=>`<button type="button" data-bc="${v}" aria-pressed="${bC===v}">${esc(l)} <span class="cnt">${A.num(n)}</span></button>`).join('')}</div>
      <div class="seg" role="group">${[['all',t('all')],['print',t('print')],['ebook',t('ebook')]].map(([v,l])=>`<button type="button" data-bf="${v}" aria-pressed="${bF===v}">${l}</button>`).join('')}</div></div>
    <div class="bgrid" id="bl"></div>${A.sampleNote()}</div></section>`,
  on(m){
    const draw = () => { const list = D.BOOKS.filter(b=>(bF==='all'||b.fmt==='both'||b.fmt===bF) && (bC==='all'||b.cat===bC));
      m.querySelector('#bl').innerHTML = list.length ? list.map(A.bookCard).join('') : `<p class="muted">${esc(tx(['এই বিভাগে এই ধরনের বই এখনো নেই।','لا توجد كتب من هذا النوع في هذا التصنيف بعد.','No books of this kind in this category yet.']))}</p>`;
      m.querySelectorAll('[data-bf]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.bf===bF));
      m.querySelectorAll('[data-bc]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.bc===bC)); };
    m.addEventListener('click', e => { const b=e.target.closest('[data-bf]'); if(b){ bF=b.dataset.bf; draw(); return; } const c=e.target.closest('[data-bc]'); if(c){ bC=c.dataset.bc; draw(); } });
    draw();
  }});

P.book = id => {
  const b = A.book(id); if(!b) return null;
  const opts = [];
  if(b.fmt!=='ebook') opts.push(['print',money(b.bdt,b.usd),t('delivery')]);
  if(b.fmt!=='print') opts.push(['ebook',money(b.ebdt,b.eusd),t('instant')]);
  let pick = opts[0][0];
  return { title:tx(b.t), nav:'store', h: A.ph(tx(b.t), tx(b.sub), b.ar, [['store',t('store')],[null,tx(b.t)]]) + `
  <section class="band"><div class="wrap bd">${A.bookCover(b)}
    <div style="display:grid;gap:18px">
      <p class="lead" style="color:var(--ink)">${esc(tx(b.d))}</p>
      <div class="chips">${(()=>{ const c=D.BOOK_CATS.find(x=>x[0]===b.cat); return c?`<span class="chip bcatchip">${esc(tx(c[1]))}</span>`:''; })()}<span class="chip">${t('author')}: ${esc(tx(D.AUTHOR))}</span><span class="chip">${t('b_lang')}: ${esc(A.bookLang(b))}</span><span class="chip">${t('pages',{n:b.pages})}</span>${b.real?`<span class="chip">${t('from_series')}</span>`:''}</div>
      <h3>${t('choose_fmt')}</h3>
      <div style="display:grid;gap:10px" role="group">${opts.map(([v,pr,note],i)=>`<button type="button" class="opt" data-opt="${v}" aria-pressed="${i===0}"><span><b>${t(v)}</b><br><span class="small muted">${note}</span></span><span class="price">${pr}</span></button>`).join('')}</div>
      <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn${A.inCart('book',b.id)?' added':''}" type="button" id="addBook">${A.cartBtnInner('book',b.id)}</button><button class="btn gold" type="button" id="buyBook">${t('buy_now')}</button>${A.bookPreview?`<a class="btn ghost" href="#lookinside" id="lookBtn">${esc(tx(['ভেতরে দেখুন','تصفّح الكتاب','Look inside']))}</a>`:''}</div>
      ${A.sampleNote()}
    </div></div></section>
  ${A.bookPreview ? A.bookPreview(b) : ''}
  <section class="band paper"><div class="wrap"><h2 style="margin-block-end:24px">${t('store_title')}</h2><div class="bgrid">${D.BOOKS.filter(x=>x.id!==b.id).slice(0,5).map(A.bookCard).join('')}</div></div></section>`,
  on(m){
    m.querySelectorAll('[data-opt]').forEach(o=>o.addEventListener('click',()=>{ pick=o.dataset.opt; m.querySelectorAll('[data-opt]').forEach(x=>x.setAttribute('aria-pressed',x===o)); }));
    m.querySelector('#addBook').addEventListener('click',e=>{ A.addCart({k:'book',id:b.id,v:pick}); A.markAdded(e.currentTarget); });
    m.querySelector('#buyBook').addEventListener('click',()=>{ location.hash='#checkout-book-'+b.id+'~'+pick; });
    const lb = m.querySelector('#lookBtn'); if(lb) lb.addEventListener('click', e => { e.preventDefault(); m.querySelector('#lookinside')?.scrollIntoView({behavior:'smooth', block:'start'}); });
    if(A.bookPreviewOn) A.bookPreviewOn(m);
  }};
};

/* ---- Cart ---- */
function lineInfo(x){
  if(x.k==='course'){ const c=A.course(x.id); return c && {name:tx(c.t), sub:t('course')+' · '+(c.f==='live'?t('f_live'):t('f_rec')), col:A.prog(c.p).pc, bdt:c.bdt, usd:c.usd}; }
  if(x.k==='kid'){ const k=A.kid(x.id); return k && {name:tx(k.t), sub:'Kidsland', col:k.kc, bdt:k.bdt, usd:k.usd}; }
  if(x.k==='book'){ const b=A.book(x.id); if(!b) return null; const e=x.v==='ebook'; return {name:tx(b.t), sub:t('book')+' · '+t(e?'ebook':'print'), col:b.bc, bdt:e?b.ebdt:b.bdt, usd:e?b.eusd:b.usd, qty:!e}; }
}
P.cart = () => ({ title:t('cart'), h: A.ph(t('cart'), '', 'السلة', [[null,t('cart')]]) + `<section class="band"><div class="wrap" id="cartWrap"></div></section>`,
  on(m){
    const draw = () => {
      const c = A.cart().map(x=>({x,i:lineInfo(x)})).filter(r=>r.i);
      if(!c.length){ m.querySelector('#cartWrap').innerHTML = `<div class="empty"><b>${t('cart_empty')}</b>${t('cart_empty_d')}<div style="margin-block-start:16px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><a class="btn" href="#courses">${t('courses')}</a><a class="btn ghost" href="#store">${t('store')}</a></div></div>`; return; }
      const sb = c.reduce((a,r)=>a+r.i.bdt*r.x.q,0), su = c.reduce((a,r)=>a+r.i.usd*r.x.q,0);
      const hasPrint = c.some(r=>r.i.qty);
      const text = c.map(r=>`${r.i.name} (${r.i.sub}) x${r.x.q}`).join('\n') + '\n' + t('total') + ': ' + money(sb,su);
      m.querySelector('#cartWrap').innerHTML = `<div class="cart"><div>${c.map((r,i)=>`<div class="line"><span class="mini" style="--bc:${r.i.col}"></span>
        <div class="info"><b>${esc(r.i.name)}</b><span>${esc(r.i.sub)}</span></div>
        ${r.i.qty?`<div class="qty"><button type="button" data-q="${i}|-1" aria-label="-">−</button><span>${num(r.x.q)}</span><button type="button" data-q="${i}|1" aria-label="+">+</button></div>`:''}
        <span class="price" style="font-size:16px;min-width:70px;text-align:end">${money(r.i.bdt*r.x.q,r.i.usd*r.x.q)}</span>
        <button class="rm" type="button" data-rm="${i}" aria-label="${t('remove')}">${I.trash.replace('<svg','<svg style="width:20px;height:20px"')}</button></div>`).join('')}
        <a class="link" href="#courses" style="display:inline-block;margin-block-start:18px">${t('keep')}</a></div>
        <aside class="card" style="display:grid;gap:12px"><h3 style="margin:0">${t('total')}</h3>
          <div><div class="sum"><span>${t('subtotal')}</span><b>${money(sb,su)}</b></div>${hasPrint?`<div class="sum"><span>${t('ship')}</span><span class="muted">${t('ship_calc')}</span></div>`:''}
          <div class="sum total"><span>${t('total')}</span><span>${money(sb,su)}</span></div></div>
          <a class="btn gold block" href="#checkout-cart">${t('checkout')}</a>
          <div class="pay"><span>bKash</span><span>Nagad</span><span>Visa / Master</span><span>PayPal</span></div>
          <a class="link small" href="${A.waLink(text)}" target="_blank" rel="noopener" style="justify-self:center">${t('wa_order')}</a></aside></div>`;
    };
    m.addEventListener('click', e => {
      const q=e.target.closest('[data-q]'), r=e.target.closest('[data-rm]'); const list=A.cart().filter(x=>lineInfo(x));
      if(q){ const [i,d]=q.dataset.q.split('|').map(Number); list[i].q=Math.max(1,list[i].q+d); A.setCart(list); draw(); }
      if(r){ list.splice(+r.dataset.rm,1); A.setCart(list); draw(); }
    });
    draw();
  }});

/* ---- Private tutors ---- */
const SUBJ = [['arabic',['আরবি ভাষা','اللغة العربية','Arabic language']],['quran',['তাজবীদ ও তিলাওয়াত','التجويد والتلاوة','Tajwid and recitation']],['hifz',['হিফজ','الحفظ','Hifz']],
  ['fiqh',['ফিকহ ও আকীদা','الفقه والعقيدة','Fiqh and aqidah']],['hadith',['হাদীস ও সীরাত','الحديث والسيرة','Hadith and sirah']],['youth',['ইয়ুথ মেন্টরিং','إرشاد الشباب','Youth mentoring']],['kids',['শিশুদের ক্লাস','دروس الأطفال','Classes for children']]];
const TSUB = {t1:['arabic'],t2:['quran','kids'],t3:['hifz','kids','quran'],t4:['fiqh'],t5:['hadith'],t6:['youth'],t7:['arabic'],t8:['quran','hifz','kids']};
const BASE_SLOTS = [[7,0],[9,0],[11,0],[15,0],[17,0],[19,30],[21,0],[22,30]];
let TB = {s:'arabic', tid:null, day:0, slotT:null, len:60, sis:false, mode:'one', wd:[], months:1};
/* time zone maths: wall time in a zone <-> UTC */
const tzOff = (ms, zone) => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:zone,hourCycle:'h23',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}).formatToParts(new Date(ms)).map(x=>[x.type,x.value]));
  return Date.UTC(+p.year,+p.month-1,+p.day,+p.hour%24,+p.minute) - Math.floor(ms/60000)*60000; };
const zUtc = (y,mo,d,h,mi,zone) => { let g=Date.UTC(y,mo,d,h,mi); let r=g-tzOff(g,zone); r=g-tzOff(r,zone); return r; };
const ymdIn = (ms, zone) => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date(ms)).map(x=>[x.type,x.value])); return [+p.year,+p.month-1,+p.day]; };
const availOf = id => A.store.get('avail_'+id, null) || (D.AVAIL||{})[id] || {tz:'Asia/Dhaka', week:{}};
A.availOf = availOf; A.zUtc = zUtc;
const zoneName = z => { try{ const n = new Intl.DateTimeFormat(A.LOCALE(),{timeZone:z,timeZoneName:'shortOffset'}).formatToParts(new Date()).find(x=>x.type==='timeZoneName')?.value; return z.split('/').pop().replace(/_/g,' ')+(n?' ('+n+')':''); }catch(e){ return z; } };
A.zoneName = zoneName;
P.tutors = () => { const zones = [...new Set([APP.myTz(), APP.tz(), ...(APP.ZONES||[])])];
  return { title:t('tutors'), h: A.ph(t('tutors'), t('tut_lead'), 'معلم', [[null,t('tutors')]]) + `
  <section class="band"><div class="wrap tut">
    <div style="display:grid;gap:22px">
      <div><h3 style="margin-block-end:12px">${t('t_subj')}</h3><div class="seg" role="group">${SUBJ.filter(([v])=>D.TEACHERS.some(x=>A.isTutor(x)&&(TSUB[x.id]||[]).includes(v))).map(([v,l])=>`<button type="button" data-ts="${v}" aria-pressed="${TB.s===v}">${esc(tx(l))}</button>`).join('')}</div></div>
      <div><div class="card-head" style="margin:0 0 12px"><h3 style="margin:0">${t('t_pick')}</h3>
        <label style="display:flex;gap:8px;align-items:center;cursor:pointer;min-height:44px"><input type="checkbox" id="tsis" ${TB.sis?'checked':''} style="width:20px;height:20px"> ${t('t_sisters')}</label></div>
        <div id="tlist" style="display:grid;gap:12px"></div>
        <p class="small" style="margin-block-start:14px"><a href="#availability">${t('av_link')}</a></p></div>
    </div>
    <aside class="card buy" style="padding:22px;display:grid;gap:18px">
      <h3 style="margin:0">${t('t_sum')}</h3>
      <div class="field" style="margin:0"><label for="ttz" class="small muted">${t('t_mytz')}</label><select id="ttz">${zones.map(z=>`<option value="${esc(z)}" ${z===APP.tz()?'selected':''}>${esc(zoneName(z))}</option>`).join('')}</select></div>
      <div class="seg tmode" role="radiogroup" aria-label="${t('t_mode')}">${['one','reg'].map(k=>`<button type="button" data-tm="${k}" aria-pressed="${TB.mode===k}">${t('t_mode_'+k)}</button>`).join('')}</div>
      <p class="small muted" id="tmodeNote" style="margin:-8px 0 0"></p>
      <div id="tregBox" hidden>
        <div class="small muted" style="margin-block-end:8px">${t('t_wdays')}</div><div class="wdays" id="twd"></div>
        <div class="small muted" style="margin-block:14px 8px">${t('t_months')}</div><div class="seg" role="group">${[1,3,6].map(n=>`<button type="button" data-tmo="${n}" aria-pressed="${TB.months===n}">${t('t_mo',{n:num(n)})}</button>`).join('')}</div>
      </div>
      <div><div class="small muted" style="margin-block-end:8px">${t('t_len')}</div><div class="seg" role="group">${[30,45,60].map(n=>`<button type="button" data-tl="${n}" aria-pressed="${TB.len===n}">${t('min',{n})}</button>`).join('')}</div></div>
      <div><div class="small muted" style="margin-block-end:8px" id="tdayLbl">${t('t_day')}</div><div class="days" id="tdays"></div></div>
      <div><div class="small muted" style="margin-block-end:8px" id="ttimeLbl"></div><div class="slots" id="tslots"></div></div>
      <div id="tsum"></div>
      <div class="notice">${I.gift}<span>${t('t_trial')}</span></div>
    </aside></div></section>`,
  on(m){
    const bz = () => APP.tz();
    const dayList = () => { const [y,mo,d] = ymdIn(Date.now(), bz()); return [...Array(14)].map((_,i)=>{ const u=new Date(Date.UTC(y,mo,d+i,12)); return [u.getUTCFullYear(),u.getUTCMonth(),u.getUTCDate()]; }); };
    const lblD = ([y,mo,d],o) => new Intl.DateTimeFormat(A.LOCALE(),{...o,timeZone:'UTC'}).format(new Date(Date.UTC(y,mo,d,12)));
    const fmtT = (ms, zone) => new Intl.DateTimeFormat(A.LOCALE(),{hour:'numeric',minute:'2-digit',timeZone:zone}).format(new Date(ms));
    const slotsFor = (ymd) => {
      const x = A.teacher(TB.tid); if(!x) return [];
      const av = availOf(x.id), Z = bz();
      const from = zUtc(ymd[0],ymd[1],ymd[2],0,0,Z), to = from + 864e5;
      const out = new Map();
      for(let k=-1;k<=1;k++){
        const u = new Date(Date.UTC(ymd[0],ymd[1],ymd[2]+k,12)); const ty=u.getUTCFullYear(), tm=u.getUTCMonth(), td=u.getUTCDate(); const dow=u.getUTCDay();
        (av.week[dow]||[]).forEach(([s0,e0])=>{ for(let h=s0; h+TB.len/60<=e0+1e-9; h+=1){ const ms = zUtc(ty,tm,td,Math.floor(h),Math.round((h%1)*60),av.tz); if(ms>=from && ms<to && ms>Date.now()+36e5) out.set(ms, true); } });
      }
      return [...out.keys()].sort((p,q)=>p-q).map((ms,i)=>({ms, label:fmtT(ms,Z), tlabel:fmtT(ms,av.tz), busy: ((Math.floor(ms/36e5) + x.id.charCodeAt(1)) % 6)===0 }));
    };
    const draw = () => {
      const list = D.TEACHERS.filter(x=>A.isTutor(x) && (TSUB[x.id]||[]).includes(TB.s) && (!TB.sis || x.sisters));
      if(!list.some(x=>x.id===TB.tid)) TB.tid = list[0]?.id || null;
      m.querySelector('#tlist').innerHTML = list.length ? list.map(x=>`<button type="button" class="tutor-card" data-tid="${x.id}" aria-pressed="${x.id===TB.tid}">
        <span class="ava" style="--pc:${x.pc}">${esc(x.ini)}</span><span class="info"><b>${esc(tx(x.name))}</b><span class="small" style="color:var(--kh-ink);font-weight:600">${esc(tx(x.role))}</span>
        <span class="small muted">${t('speaks',{x:tx(x.langs)})}</span><span class="small muted">${t('t_their_tz',{x:esc(zoneName(availOf(x.id).tz))})}</span></span><span class="rate">${money(x.rate*120,x.rate)}<span class="small muted" style="font-weight:400">${t('per_hour')}</span></span></button>`).join('')
        : `<div class="empty"><b>${t('none_t')}</b></div>`;
      const days = dayList();
      m.querySelector('#tdays').innerHTML = days.map((d,i)=>`<button type="button" data-td="${i}" aria-pressed="${i===TB.day}"><span>${esc(lblD(d,{weekday:'short'}))}</span><b>${esc(lblD(d,{day:'numeric'}))}</b><span>${esc(lblD(d,{month:'short'}))}</span></button>`).join('');
      let sl = slotsFor(days[TB.day]);
      if(!TB.dayPicked && !sl.some(x=>!x.busy)){ for(let i=0;i<days.length;i++){ const c=slotsFor(days[i]); if(c.some(x=>!x.busy)){ TB.day=i; sl=c; break; } } m.querySelectorAll('[data-td]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.td===TB.day)); }
      if(TB.slotT!=null && !sl.some(x=>x.ms===TB.slotT && !x.busy)) TB.slotT=null;
      m.querySelector('#ttimeLbl').textContent = `${t('t_time')} · ${zoneName(bz())}`;
      m.querySelector('#tslots').innerHTML = sl.length ? sl.map(x=>`<button type="button" data-tt="${x.ms}" aria-pressed="${x.ms===TB.slotT}" ${x.busy?'disabled':''} title="${esc(t('t_tutor_time',{x:x.tlabel}))}">${esc(x.label)}</button>`).join('') : `<p class="noslot" role="status">${I.info}<span>${t('t_no_slots')}</span></p>`;
      const cur = sl.find(x=>x.ms===TB.slotT);
      const reg = TB.mode==='reg';
      m.querySelector('#tregBox').hidden = !reg;
      m.querySelector('#tmodeNote').textContent = t('t_mode_'+TB.mode+'_n');
      m.querySelector('#tdayLbl').textContent = reg ? t('t_start') : t('t_day');
      const order = A.lang()==='en' ? [1,2,3,4,5,6,0] : [6,0,1,2,3,4,5]; /* 0=Sun … 6=Sat; Saturday first in bn/ar */
      const wdName = (i,st) => new Intl.DateTimeFormat(A.LOCALE(),{weekday:st,timeZone:'UTC'}).format(new Date(Date.UTC(2024,0,7+i,12))); /* 7 Jan 2024 = Sunday */
      m.querySelector('#twd').innerHTML = order.map(i=>`<button type="button" data-twd="${i}" aria-pressed="${TB.wd.includes(i)}">${esc(wdName(i,'short'))}</button>`).join('');
      m.querySelectorAll('[data-tm]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tm===TB.mode));
      m.querySelectorAll('[data-tmo]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.tmo===TB.months));
      const x = A.teacher(TB.tid); const ready = x && cur && (!reg || TB.wd.length>0);
      const one = x ? {b:Math.round(x.rate*120*TB.len/60), u:+(x.rate*TB.len/60).toFixed(1)} : null;
      const perMonth = TB.wd.length*4;
      const monthly = one && reg ? {b:one.b*perMonth, u:+(one.u*perMonth).toFixed(1)} : null;
      const price = !one ? '' : reg ? money(monthly.b, monthly.u) : money(one.b, one.u);
      const subj = tx(SUBJ.find(s=>s[0]===TB.s)[1]);
      const days_ = order.filter(i=>TB.wd.includes(i)).map(i=>wdName(i,'long')).join(', ');
      const when = !ready ? '' : reg ? `${days_}, ${cur.label}` : lblD(days[TB.day],{weekday:'long',day:'numeric',month:'long'})+', '+cur.label;
      const row = (k,v,big) => `<dt class="muted">${k}</dt><dd style="margin:0;text-align:end;font-weight:${big?700:600}${big?';font-size:18px':''}">${v}</dd>`;
      m.querySelector('#tsum').innerHTML = `<dl style="display:grid;grid-template-columns:auto 1fr;gap:8px 14px;margin:0 0 14px;font-size:15px">
        ${row(t('t_subj'),esc(subj))}${row(t('teacher'),x?esc(tx(x.name)):'—')}
        ${row(t('t_time'),ready?esc(when):'—')}
        ${ready?row(t('t_tutor_tz'),esc(cur.tlabel+' · '+zoneName(availOf(x.id).tz))):''}
        ${reg?row(t('t_start'),esc(lblD(days[TB.day],{day:'numeric',month:'long'})))+row(t('t_per_month'),t('t_cls',{n:num(perMonth)}))+row(t('t_months'),t('t_mo',{n:num(TB.months)})):''}
        ${row(reg?t('t_monthly'):t('total'),price,true)}
        ${reg&&one?row(t('t_whole'),money(monthly.b*TB.months, +(monthly.u*TB.months).toFixed(1))):''}</dl>
        <button class="btn gold block" type="button" id="tbook" ${ready?'':'disabled'}>${reg?t('t_book_reg'):t('t_book')}</button>${ready?'':`<p class="small muted" style="margin-block-start:8px">${reg?t('t_pick_reg'):t('t_pick_all')}</p>`}`;
      m.querySelectorAll('[data-ts]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.ts===TB.s));
      m.querySelectorAll('[data-tl]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.tl===TB.len));
      const bk = m.querySelector('#tbook'); if(bk && ready) bk.onclick = () => {
        const msg = `${t('tutors')}: ${subj}${reg?' · '+t('t_mode_reg'):''}\n${t('teacher')}: ${tx(x.name)}\n${when} (${zoneName(bz())})\n${t('t_tutor_tz')}: ${cur.tlabel} (${zoneName(availOf(x.id).tz)})\n${t('t_len')}: ${t('min',{n:TB.len})}` +
          (reg ? `\n${t('t_start')}: ${lblD(days[TB.day],{day:'numeric',month:'long'})}\n${t('t_months')}: ${t('t_mo',{n:num(TB.months)})}\n${t('t_monthly')}: ${price}` : '');
        A.modal(`<h3>${reg?t('t_done_reg'):t('t_done')}</h3><p class="muted" style="white-space:pre-line;margin-block-end:12px">${esc(msg)}</p><p class="small muted">${reg?t('t_done_reg_d'):t('t_done_d')}</p>
          <div class="acts"><button class="btn ghost" data-close>${t('close')}</button><a class="btn" href="${A.waLink(msg)}" target="_blank" rel="noopener">${t('t_send')}</a></div>`);
      };
    };
    m.addEventListener('click', e => {
      const g = (s) => e.target.closest(s);
      if(g('[data-ts]')){ TB.s=g('[data-ts]').dataset.ts; TB.slotT=null; TB.dayPicked=false; }
      else if(g('[data-tid]')){ TB.tid=g('[data-tid]').dataset.tid; TB.slotT=null; TB.dayPicked=false; }
      else if(g('[data-td]')){ TB.day=+g('[data-td]').dataset.td; TB.dayPicked=true; TB.slotT=null; }
      else if(g('[data-tt]')){ TB.slotT=+g('[data-tt]').dataset.tt; }
      else if(g('[data-tl]')){ TB.len=+g('[data-tl]').dataset.tl; TB.slotT=null; }
      else if(g('[data-tm]')){ TB.mode=g('[data-tm]').dataset.tm; }
      else if(g('[data-tmo]')){ TB.months=+g('[data-tmo]').dataset.tmo; }
      else if(g('[data-twd]')){ const v=+g('[data-twd]').dataset.twd; TB.wd = TB.wd.includes(v) ? TB.wd.filter(x=>x!==v) : [...TB.wd, v]; }
      else return;
      draw();
    });
    m.querySelector('#tsis').addEventListener('change', e => { TB.sis=e.target.checked; draw(); });
    m.querySelector('#ttz').addEventListener('change', e => { APP.setTz(e.target.value); TB.slotT=null; draw(); });
    draw();
  }}; };

/* ---- Tutor availability: each tutor sets weekly hours in their own time zone ---- */
let AVT = 't1';
P.availability = () => {
  const zones = [...new Set([APP.myTz(), ...(APP.ZONES||[])])];
  return { title:t('av_title'), nav:'tutors', h: A.ph(t('av_title'), t('av_lead'), 'الأوقات', [['tutors',t('tutors')],[null,t('av_title')]]) + `
  <section class="band"><div class="wrap" style="max-width:900px;display:grid;gap:18px">
    <div class="card" style="display:grid;gap:14px">
      <div class="form">
        <div class="field"><label for="avt">${t('teacher')}</label><select id="avt">${D.TEACHERS.filter(A.isTutor).map(x=>`<option value="${x.id}" ${x.id===AVT?'selected':''}>${esc(tx(x.name))}</option>`).join('')}</select></div>
        <div class="field"><label for="avz">${t('av_tz')}</label><select id="avz">${zones.map(z=>`<option value="${esc(z)}">${esc(zoneName(z))}</option>`).join('')}</select></div>
      </div>
      <p class="small muted" style="margin:0">${t('av_how')}</p>
    </div>
    <div class="card avgrid" id="avgrid"></div>
    <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn gold" type="button" id="avsave">${t('av_save')}</button><a class="btn ghost" href="#tutors">${t('av_see')}</a><button class="btn ghost" type="button" id="avreset">${t('av_reset')}</button></div>
    <p class="small muted">${t('av_note')}</p>
  </div></section>`,
  on(m){
    let st;
    const hours = [...Array(25)].map((_,h)=>h);
    const hl = h => new Intl.DateTimeFormat(A.LOCALE(),{hour:'numeric',timeZone:'UTC'}).format(new Date(Date.UTC(2024,0,1,h%24)));
    const order = A.lang()==='en' ? [1,2,3,4,5,6,0] : [6,0,1,2,3,4,5];
    const wdName = i => new Intl.DateTimeFormat(A.LOCALE(),{weekday:'long',timeZone:'UTC'}).format(new Date(Date.UTC(2024,0,7+i,12)));
    const load = () => { st = JSON.parse(JSON.stringify(availOf(AVT))); if(!st.week) st.week={}; m.querySelector('#avz').value = st.tz; if(m.querySelector('#avz').value!==st.tz){ const o=document.createElement('option'); o.value=st.tz; o.textContent=zoneName(st.tz); m.querySelector('#avz').prepend(o); m.querySelector('#avz').value=st.tz; } };
    const sel = (v,cls,di,ri,min) => `<select class="${cls}" data-di="${di}" data-ri="${ri}" aria-label="${cls==='avs'?t('av_from'):t('av_to')}">${hours.filter(h=>cls==='avs'?h<24:h>0).map(h=>`<option value="${h}" ${h===v?'selected':''}>${esc(h===24?t('av_midnight'):hl(h))}</option>`).join('')}</select>`;
    const draw = () => {
      m.querySelector('#avgrid').innerHTML = order.map(di=>{ const rs = st.week[di]||[];
        return `<div class="avrow"><b>${esc(wdName(di))}</b><div class="avr">${rs.length? rs.map(([a,b],ri)=>`<span class="avpair">${sel(a,'avs',di,ri)}<span>–</span>${sel(b,'ave',di,ri)}<button type="button" class="icon-btn" data-avdel="${di}|${ri}" aria-label="${t('av_del')}">${I.x}</button></span>`).join('') : `<span class="muted small">${t('av_off')}</span>`}
          <button type="button" class="btn sm ghost" data-avadd="${di}">${t('av_add')}</button></div></div>`; }).join('');
    };
    m.querySelector('#avt').addEventListener('change', e => { AVT=e.target.value; load(); draw(); });
    m.querySelector('#avz').addEventListener('change', e => { st.tz=e.target.value; });
    m.querySelector('#avgrid').addEventListener('change', e => { const s=e.target.closest('select'); if(!s) return; const di=+s.dataset.di, ri=+s.dataset.ri; const r=st.week[di][ri]; if(s.classList.contains('avs')) r[0]=+s.value; else r[1]=+s.value; if(r[1]<=r[0]) r[1]=Math.min(24,r[0]+1); draw(); });
    m.querySelector('#avgrid').addEventListener('click', e => {
      const ad=e.target.closest('[data-avadd]'), dl=e.target.closest('[data-avdel]');
      if(ad){ const di=+ad.dataset.avadd; const rs=st.week[di]=st.week[di]||[]; const last=rs[rs.length-1]; const s0 = last? Math.min(22,last[1]+1) : 18; rs.push([s0, Math.min(24,s0+2)]); draw(); }
      if(dl){ const [di,ri]=dl.dataset.avdel.split('|').map(Number); st.week[di].splice(ri,1); if(!st.week[di].length) delete st.week[di]; draw(); }
    });
    m.querySelector('#avsave').addEventListener('click', () => { A.store.set('avail_'+AVT, st); A.toast(t('av_saved')); });
    m.querySelector('#avreset').addEventListener('click', () => { A.store.set('avail_'+AVT, null); load(); draw(); A.toast(t('av_reset_done')); });
    load(); draw();
  }};
};

/* ---- Donations ---- */
const fmtDate = s => new Intl.DateTimeFormat(A.LOCALE(),{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(s+'T00:00:00Z'));
const projMoney = n => money(n, Math.round(n/120));
window.PROJ_CARD = p => {
  const pct = Math.min(100, Math.round(p.raised/p.goal*100));
  const today = new Date(); const dl = Math.max(0, Math.ceil((new Date(p.ends+'T23:59:59') - today)/864e5));
  const segs = 20, on = Math.round(segs*pct/100);
  return `<article class="dcard">
    <div class="dtop">
      <span class="dtag">${p.zakat===false?t('sadaqah'):t('sadaqah')+' · '+t('zakat')}</span>
      <span class="dword" lang="ar">${esc(p.w)}</span>
      <div class="dbox"><h3>${esc(tx(p.t))}</h3></div>
      <div class="dcorner"><b>${num(dl)}</b><small>${t('days_left')}</small></div>
    </div>
    <div class="dbody">
      <p>${esc(tx(p.s))}</p>
      <div class="dsegs" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="${num(pct)}%">${Array.from({length:segs},(_,i)=>`<i class="${i<on?'on':''}"></i>`).join('')}</div>
      <div class="dnums"><b>${t('raised',{x:projMoney(p.raised)})}</b><span>${num(pct)}% · ${t('of_goal',{x:projMoney(p.goal)})}</span></div>
      ${p.unit?`<div class="dunit">${t('unit_gives',{x:projMoney(p.unit[0]),y:tx(p.unit[1])})}</div>`:''}
      <div class="dmeta">${t('donors',{n:p.donors})} · ${t('ends',{x:fmtDate(p.ends)})}</div>
      <a class="btn block" href="#project-${p.id}">${t('give_proj')}</a>
    </div></article>`;
};
let DN = {type:'sadaqah', freq:'once', amt:null, proj:'general'};
/* Read a number typed with Bangla, Arabic or Latin digits, with commas */
const numIn = s => { s = String(s||'').trim().replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/٫/g,'.').replace(/[,،٬\s]/g,''); const n = parseFloat(s); return isFinite(n) && n>0 ? n : 0; };
const ZN = {basis:'silver', grams:{gold:87.48, silver:612.36}, ppg:{gold:'', silver:''}};
P.donate = () => {
  const pre = A.getPreset(); if(pre.proj){ DN.proj=pre.proj; DN.type='sadaqah'; } if(pre.zakat){ DN.type='zakat'; DN.amt=pre.zakat; }
  if(pre.amt>0){ DN.amt = A.currency()==='BDT' ? pre.amt : Math.max(1, Math.round(pre.amt/120)); }
  const bd = A.currency()==='BDT', presets = bd ? [500,1000,2500,5000] : [10,25,50,100];
  const fmtAmt = n => bd ? money(n,null) : money(null,n);
  return { title:t('donate'), h: A.ph(t('don_title'), t('don_lead'), 'صدقة', [[null,t('donate')]]) + `
  <section class="band"><div class="wrap cols2" style="align-items:start">
    <form class="card" id="dform" style="display:grid;gap:20px" novalidate>
      <div><h3 style="margin-block-end:12px">${t('don_types')}</h3><div style="display:grid;gap:10px" role="group">
        ${['zakat','sadaqah','general'].map(k=>`<button type="button" class="opt" data-dt="${k}" aria-pressed="${DN.type===k}"><span><b>${t(k)}</b><br><span class="small muted">${t(k+'_d')}</span></span></button>`).join('')}</div></div>
      <div class="seg" role="group">${['once','monthly'].map(k=>`<button type="button" data-df="${k}" aria-pressed="${DN.freq===k}">${t(k)}</button>`).join('')}</div>
      <div><h3 style="margin-block-end:12px">${t('amount')}</h3><div class="slots" style="grid-template-columns:repeat(4,minmax(0,1fr))">${presets.map(n=>`<button type="button" data-da="${n}" aria-pressed="${DN.amt===n}">${fmtAmt(n)}</button>`).join('')}</div>
        <div class="field" style="margin-block-start:10px"><label for="damt" class="small">${t('other_amt')} (${bd?'৳':'$'})</label><input id="damt" type="text" inputmode="decimal" autocomplete="off" value="${DN.amt && !presets.includes(DN.amt)?DN.amt:''}"></div></div>
      <div class="field"><label for="dproj">${t('projects')}</label><select id="dproj"><option value="general">${t('general')}</option>${D.PROJECTS.map(p=>`<option value="${p.id}" data-noz="${p.zakat===false?1:''}" ${DN.proj===p.id?'selected':''}>${esc(tx(p.t))}</option>`).join('')}</select><span class="hint" id="dprojh" hidden>${tx(['যাকাতের টাকা শুধু যাকাতের উপযুক্ত প্রকল্পে যায়।','تُصرف الزكاة في المشاريع المستحقة لها فقط.','Zakat goes only to projects where zakat may be spent.'])}</span></div>
      <div><h3 style="margin-block-end:12px">${t('co_method')}</h3>
        <div class="methods">${(()=>{ const M=A.PAY_METHODS||[]; const L=bd?M:[...M.filter(x=>!x.bd),...M.filter(x=>x.bd)]; return L.map((x,i)=>`<label><input type="radio" name="dmeth" value="${x.id}" ${i===0?'checked':''}><span class="mk" style="background:${x.col}">${x.manual?'TrxID':esc(x.name.split(' ')[0])}</span><b>${esc(x.manual?t('man_name'):x.name)}</b><span>${t('m_'+x.id)}</span></label>`).join(''); })()}</div>
        <div class="paybox on" id="dinfo" style="margin-block-start:12px"></div>
        <div class="paybox on man" id="dman" style="margin-block-start:12px" hidden>
          <ol><li>${t('man_step1',{x:'<b class="mamt">—</b>'})}</li><li>${t('man_step2')}</li></ol>
          <div class="mnum"><span><small>${t('man_num')}</small><b dir="ltr">${esc(D.PAY_NUMBER)}</b></span><button type="button" class="btn sm ghost" id="dcopy">${t('man_copy')}</button></div>
          <div class="form">
            <div class="field"><label for="dapp">${t('man_app')} *</label><select id="dapp"><option value="bKash">bKash</option><option value="Nagad">Nagad</option></select></div>
            <div class="field"><label for="dfrom">${t('man_from')} *</label><input id="dfrom" type="tel" dir="ltr" inputmode="tel" autocomplete="tel"></div>
            <div class="field full"><label for="dtrx">${t('man_trx')} *</label><input id="dtrx" dir="ltr" autocapitalize="characters" spellcheck="false" maxlength="20"><span class="hint">${t('man_trx_h')}</span></div>
          </div></div></div>
      <button class="btn gold block" type="submit" id="dgo">${t('give')}</button>
      <p class="small muted" id="dnote"></p>
    </form>
    <div class="card" id="zcalc" style="display:grid;gap:14px"><h3 style="margin:0">${t('zcalc')}</h3><p class="muted small">${t('zc_lead')}</p>
      <div class="form">${['zc_cash','zc_gold','zc_inv','zc_biz','zc_recv','zc_debt'].map(k=>`<div class="field"><label for="${k}" class="small">${t(k)} (${bd?'৳':'$'})</label><input id="${k}" type="text" inputmode="decimal" autocomplete="off" placeholder="0"></div>`).join('')}</div>
      <fieldset class="zn"><legend>${t('zc_nisab')}</legend>
        <div class="seg" role="group" aria-label="${t('zc_nisab')}">${['silver','gold'].map(k=>`<button type="button" data-zb="${k}" aria-pressed="${ZN.basis===k}">${t('zc_b_'+k)}</button>`).join('')}</div>
        <div class="form">
          <div class="field"><label for="zc_ppg" class="small">${t('zc_ppg')} (${bd?'৳':'$'})</label><input id="zc_ppg" type="text" inputmode="decimal" autocomplete="off" placeholder="0"></div>
          <div class="field"><label for="zc_g" class="small">${t('zc_grams')}</label><input id="zc_g" type="text" inputmode="decimal" autocomplete="off" value="${ZN.grams[ZN.basis]}"></div>
          <div class="field full"><label for="zc_nisab" class="small">${t('zc_nisab')} (${bd?'৳':'$'})</label><input id="zc_nisab" type="text" inputmode="decimal" autocomplete="off" placeholder="0"><span class="hint" id="zc_nh"></span></div>
        </div></fieldset>
      <div class="notice" id="zout" style="flex-direction:column;gap:6px"></div>
      <p class="small muted">${t('zc_ask')}</p></div>
  </div></section>
  <section class="band paper"><div class="wrap"><div class="sec-head"><div><h2>${t('projects')}</h2><p class="lead">${t('projects_lead')}</p></div></div>
    <div class="progs" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr))">${D.PROJECTS.map(PROJ_CARD).join('')}</div>${A.sampleNote()}</div></section>`,
  on(m){
    const upd = () => {
      m.querySelectorAll('[data-dt]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.dt===DN.type));
      m.querySelectorAll('[data-df]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.df===DN.freq));
      m.querySelectorAll('[data-da]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.da===DN.amt));
      const sel = m.querySelector('#dproj'), isZ = DN.type==='zakat';
      sel.querySelectorAll('option[data-noz="1"]').forEach(o=>{ o.disabled = isZ; });
      if(isZ && sel.selectedOptions[0] && sel.selectedOptions[0].disabled){ sel.value='general'; DN.proj='general'; }
      m.querySelector('#dprojh').hidden = !isZ;
      const meth = (A.PAY_METHODS||[]).find(x=>x.id===m.querySelector('input[name=dmeth]:checked')?.value) || {};
      m.querySelector('#dman').hidden = !meth.manual;
      m.querySelector('#dinfo').hidden = !!meth.manual;
      if(!meth.manual && meth.id) m.querySelector('#dinfo').innerHTML = `<b style="color:var(--brand-ink)">${esc(meth.name)}</b><br>${t('mi_'+(meth.bd?'mfs':meth.id))}`;
      m.querySelector('#dnote').textContent = meth.manual ? t('man_done_don') : t('don_soon');
      m.querySelector('#dgo').textContent = meth.manual ? t('man_btn') : (DN.amt ? t('give_x',{x:fmtAmt(DN.amt)}) : t('give'));
      const ma = m.querySelector('#dman .mamt'); if(ma) ma.textContent = DN.amt ? (bd ? fmtAmt(DN.amt) : fmtAmt(DN.amt)+' (≈ ৳'+num(Math.round(DN.amt*120))+')') : t('amount');
    };
    m.querySelectorAll('input[name=dmeth]').forEach(r=>r.addEventListener('change', upd));
    m.querySelector('#dcopy')?.addEventListener('click', e => A.copyText(D.PAY_NUMBER, e.currentTarget, t('man_copied')));
    m.addEventListener('click', e => {
      const a=e.target.closest('[data-dt]'), f=e.target.closest('[data-df]'), n=e.target.closest('[data-da]');
      if(a) DN.type=a.dataset.dt; if(f) DN.freq=f.dataset.df; if(n){ DN.amt=+n.dataset.da; m.querySelector('#damt').value=''; }
      if(a||f||n) upd();
      if(e.target.closest('#zpay')){ DN.type='zakat'; DN.amt=+e.target.closest('#zpay').dataset.v; m.querySelector('#damt').value = presets.includes(DN.amt)?'':DN.amt; upd(); m.querySelector('#dform').scrollIntoView({behavior:'smooth'}); m.querySelector('#dgo').focus({preventScroll:true}); }
      const zb=e.target.closest('[data-zb]'); if(zb){ ZN.basis=zb.dataset.zb; m.querySelectorAll('[data-zb]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.zb===ZN.basis)); m.querySelector('#zc_g').value=ZN.grams[ZN.basis]; m.querySelector('#zc_ppg').value=ZN.ppg[ZN.basis]; const nf=m.querySelector('#zc_nisab'); nf.dataset.auto='1'; if(!ZN.ppg[ZN.basis]) nf.value=''; zc(); }
    });
    m.querySelector('#damt').addEventListener('input', e => { DN.amt = numIn(e.target.value) || null; upd(); });
    m.querySelector('#dproj').addEventListener('change', e => { DN.proj = e.target.value; });
    m.querySelector('#dform').addEventListener('submit', e => { e.preventDefault();
      let man = null;
      const meth = (A.PAY_METHODS||[]).find(x=>x.id===m.querySelector('input[name=dmeth]:checked')?.value) || {};
      if(!DN.amt){ m.querySelector('#damt').focus(); A.toast(t('required')); return; }
      if(meth.manual){
        let bad = null;
        ['dfrom','dtrx'].forEach(id=>{ const el=m.querySelector('#'+id); const v=el.value.trim(); const ok = id==='dtrx' ? /^[A-Za-z0-9]{6,20}$/.test(v) : !!v; el.setAttribute('aria-invalid',!ok); el.style.borderColor=ok?'':'var(--live)'; if(!ok&&!bad) bad=el; });
        if(bad){ bad.focus(); A.toast(bad.id==='dtrx'?t('man_trx_short'):t('required')); return; }
        man = {app:m.querySelector('#dapp').value, from:m.querySelector('#dfrom').value.trim(), trx:m.querySelector('#dtrx').value.trim().toUpperCase()};
      }
      const pj = DN.proj==='general' ? t('general') : tx(A.D.PROJECTS.find(p=>p.id===DN.proj).t);
      const msg = `${t('donate')}: ${t(DN.type)} · ${t(DN.freq)}\n${t('amount')}: ${DN.amt?fmtAmt(DN.amt):'—'}\n${t('projects')}: ${pj}` + (man?`\n${man.app} · ${man.from}\n${t('man_trx')}: ${man.trx}`:`\n${t('co_method')}: ${meth.name||''}`);
      A.modal(`<h3>${man?t('man_done'):t('don_title')}</h3><p class="muted" style="white-space:pre-line;margin-block-end:12px">${esc(msg)}</p><p class="small muted">${man?t('man_done_don2'):t('co_demo_n')}</p>
        <div class="acts"><button class="btn ghost" data-close>${t('close')}</button><a class="btn" href="${A.waLink(msg)}" target="_blank" rel="noopener">${t('t_send')}</a></div>`);
    });
    const zc = e => {
      const v = k => numIn(m.querySelector('#'+k).value);
      const nf = m.querySelector('#zc_nisab'), ppg = v('zc_ppg'), g = v('zc_g');
      if(e && e.target && e.target.id==='zc_g' && g) ZN.grams[ZN.basis] = g;
      if(e && e.target && e.target.id==='zc_ppg') ZN.ppg[ZN.basis] = m.querySelector('#zc_ppg').value;
      if(e && e.target && e.target.id==='zc_nisab') nf.dataset.auto = nf.value.trim() ? '' : '1';
      if(ppg && g && nf.dataset.auto!==''){ nf.value = Math.round(ppg*g*100)/100; nf.dataset.auto='1'; }
      m.querySelector('#zc_nh').textContent = (ppg && g && nf.dataset.auto==='1') ? `${num(g)} ${t('zc_g_u')} × ${fmtAmt(ppg)}` : '';
      const assets = v('zc_cash')+v('zc_gold')+v('zc_inv')+v('zc_biz')+v('zc_recv'), debt = v('zc_debt');
      const net = Math.max(0, assets - debt), nis = v('zc_nisab');
      const out = m.querySelector('#zout');
      const rows = `<span>${t('zc_total')}: ${fmtAmt(Math.round(assets*100)/100)}${debt?` − ${fmtAmt(Math.round(debt*100)/100)} = <b>${fmtAmt(Math.round(net*100)/100)}</b>`:''}</span>`;
      if(!assets){ out.innerHTML = `<span>${t('zc_start')}</span>`; return; }
      if(!nis){ out.innerHTML = rows + `<span>${t('zc_need_n')}</span>`; return; }
      if(net < nis){ out.innerHTML = rows + `<b>${t('zc_due')}: ${fmtAmt(0)}</b><span>${t('zc_below')}</span>`; return; }
      const exact = net*0.025, z = bd ? Math.ceil(exact) : Math.ceil(exact*100)/100;
      out.innerHTML = rows + `<b style="font-size:22px;color:var(--brand-ink)">${t('zc_due')}: ${fmtAmt(z)}</b><span>${fmtAmt(Math.round(net*100)/100)} × ${num(2.5)}%</span><button type="button" class="btn sm" id="zpay" data-v="${bd?z:Math.ceil(exact)}" style="align-self:flex-start">${t('zc_pay')}</button>`;
    };
    m.querySelector('#zcalc').addEventListener('input', zc); zc(); upd();
  }};
};
P.project = id => {
  const p = D.PROJECTS.find(x=>x.id===id); if(!p) return null;
  const L = arr => esc(tx(arr));
  const pct = Math.min(100, Math.round(p.raised/p.goal*100));
  const dl = Math.max(0, Math.ceil((new Date(p.ends+'T23:59:59') - new Date())/864e5));
  const left = Math.max(0, p.goal - p.raised);
  const impact = (p.impact && p.impact.length) ? p.impact : (p.unit ? [p.unit] : []);
  const kinds = p.zakat===false ? [t('sadaqah'), t('general')] : [t('zakat'), t('sadaqah'), t('general')];
  const others = D.PROJECTS.filter(o=>o.id!==p.id);
  const sec = (h,body,cls='') => `<div class="pj-sec ${cls}"><h2>${h}</h2>${body}</div>`;
  const about = (p.about||[]).map(x=>`<p>${L(x)}</p>`).join('') || `<p>${L(p.s)}</p>`;
  const budget = (p.budget||[]).length ? sec(L(['টাকা কোথায় খরচ হয়','أين تُصرف التبرعات','Where the money goes']),
    `<ul class="pj-budget">${p.budget.map(([n,v])=>`<li><div class="pj-bl"><span>${L(n)}</span><b>${num(v)}%</b></div><div class="bar"><i style="width:${v}%"></i></div></li>`).join('')}</ul>`) : '';
  const who = (p.who||[]).length ? sec(L(['কারা উপকৃত হন','من يستفيد','Who it helps']),
    `<ul class="pj-who">${p.who.map(x=>`<li>${I.check||'✓'}<span>${L(x)}</span></li>`).join('')}</ul>`) : '';
  const ups = (p.updates||[]).length ? sec(L(['সাম্প্রতিক খবর','آخر الأخبار','Latest news']),
    `<ol class="pj-ups">${p.updates.map(([d,x])=>`<li><time datetime="${d}">${fmtDate(d)}</time><p>${L(x)}</p></li>`).join('')}</ol>`) : '';
  const faq = (p.faq||[]).length ? sec(L(['প্রশ্ন ও উত্তর','أسئلة وأجوبة','Questions']),
    `<div class="faq">${p.faq.map(([q,a])=>`<details><summary>${L(q)}</summary><p>${L(a)}</p></details>`).join('')}</div>`) : '';
  return { title:tx(p.t), nav:'donate', h: A.ph(tx(p.t), tx(p.s), p.w, [['donate',t('donate')],[null,tx(p.t)]], p.pc) + `
  <section class="band pj-top"><div class="wrap">
    <div class="pj-stats card">
      <div class="pj-pct"><b>${num(pct)}%</b><span class="muted">${L(['লক্ষ্যের','من الهدف','of the goal'])}</span></div>
      <div class="pj-prog"><div class="bar" style="height:12px"><i style="width:${pct}%"></i></div>
        <p><b>${t('raised',{x:projMoney(p.raised)})}</b> <span class="muted">${t('of_goal',{x:projMoney(p.goal)})}</span></p></div>
      <ul class="pj-nums">
        <li><b>${projMoney(left)}</b><span>${L(['আর বাকি','المتبقي','Still needed'])}</span></li>
        <li><b>${num(p.donors)}</b><span>${L(['জন দাতা','متبرعًا','donors'])}</span></li>
        <li><b>${num(dl)}</b><span>${L(['দিন বাকি','يومًا متبقيًا','days left'])}</span></li>
      </ul>
    </div>
  </div></section>
  <section class="band" style="padding-block-start:0"><div class="wrap pj-grid">
    <div class="pj-main">
      ${sec(L(['প্রকল্প সম্পর্কে','عن المشروع','About this project']), about)}
      ${impact.length ? sec(L(['আপনার দানে যা হয়','ماذا يصنع تبرعك','What your gift does']),
        `<div class="pj-imp">${impact.map(([v,x])=>`<button type="button" class="pj-impc" data-amt="${v}"><b>${projMoney(v)}</b><span>${L(x)}</span></button>`).join('')}</div>`) : ''}
      ${budget}${who}${ups}${faq}
    </div>
    <aside class="pj-side"><div class="card pj-give">
      <h3>${t('give_proj')}</h3>
      <div class="chips">${kinds.map(k=>`<span class="chip">${esc(k)}</span>`).join('')}</div>
      <p class="muted small">${t('ends',{x:fmtDate(p.ends)})}</p>
      ${impact.length?`<a class="btn gold block" href="#donate" data-amt="${impact[0][0]}">${t('give_x',{x:projMoney(impact[0][0])})}</a>`:''}
      <a class="btn ghost block" href="#donate" data-amt="0">${L(['অন্য পরিমাণ দিন','تبرّع بمبلغ آخر','Give another amount'])}</a>
      <a class="btn ghost block" href="${A.waLink(tx(['আসসালামু আলাইকুম, আমি এই প্রকল্প সম্পর্কে জানতে চাই: ','السلام عليكم، أودّ أن أسأل عن مشروع: ','Assalamu alaikum, I have a question about the project: '])+tx(p.t))}" target="_blank" rel="noopener">${I.wa}${L(['প্রশ্ন করুন','اسأل عنه','Ask about it'])}</a>
      <p class="small muted pj-trust">${L(['প্রতিটি দানের হিসাব রাখা হয় আর রসিদ ইমেইলে পাঠানো হয়।','نحفظ سجلّ كل تبرع ونرسل الإيصال بالبريد.','Every gift is recorded and a receipt is sent by email.'])}</p>
      ${A.sampleNote()}
    </div></aside>
  </div></section>
  ${others.length?`<section class="band paper"><div class="wrap"><h2 class="pj-oh">${L(['অন্যান্য প্রকল্প','مشاريع أخرى','Other projects'])}</h2>
    <div class="progs" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr))">${others.map(PROJ_CARD).join('')}</div></div></section>`:''}`,
  on(m){
    const go = v => { A.preset({proj:p.id, amt:+v||0}); };
    m.querySelectorAll('[data-amt]').forEach(el=>el.addEventListener('click',()=>{ go(el.dataset.amt); if(el.tagName==='BUTTON') location.hash='#donate'; }));
  } };
};

/* ---- Teacher profile page: #teacher-<id> ---- */
A.pickTutor = id => { TB.tid = id; TB.s = (TSUB[id]||['arabic'])[0]; TB.sis = false; TB.slotT = null; };
P.teacher = id => {
  const x = A.teacher(id); if(!x) return null;
  const L = arr => esc(tx(arr));
  const tutor = A.isTutor(x), courses = A.teachesCourses(x);
  const cs = courses ? D.COURSES.filter(c=>c.tch===x.id && !c.draft) : [], ks = courses ? D.KIDS.filter(k=>k.tch===x.id) : [];
  const lessons = [...cs,...ks].reduce((s,c)=>s+(c.les||0),0);
  const subj = (TSUB[x.id]||[]).map(s=>SUBJ.find(q=>q[0]===s)).filter(Boolean);
  const av = availOf(x.id);
  const order = A.lang()==='en' ? [0,1,2,3,4,5,6] : [6,0,1,2,3,4,5];
  const dname = d => new Intl.DateTimeFormat(A.LOCALE(),{weekday:'long',timeZone:'UTC'}).format(new Date(Date.UTC(2026,0,4+d,12)));
  const hh = h => new Intl.DateTimeFormat(A.LOCALE(),{hour:'numeric',minute:'2-digit',timeZone:'UTC'}).format(new Date(Date.UTC(2026,0,4,Math.floor(h),Math.round((h%1)*60))));
  const rows = order.map(d=>{ const r = av.week[d]||[]; return `<li class="${r.length?'':'off'}"><b>${esc(dname(d))}</b><span>${r.length ? r.map(([s,e])=>`<span dir="ltr">${hh(s)} – ${hh(e%24)}</span>`).join(', ') : `<span class="offtag">${L(['এই দিন ফাঁকা সময় নেই','لا وقت متاح','No free time'])}</span>`}</span></li>`; }).join('');
  const others = D.TEACHERS.filter(o=>o.id!==x.id).slice(0,4);
  const waText = tx(['আসসালামু আলাইকুম, আমি ','السلام عليكم، لديّ سؤال عن ','Assalamu alaikum, I have a question about ']) + tx(x.name) + tx(['-এর ক্লাস সম্পর্কে জানতে চাই।','.','\'s classes.']);
  return { title: tx(x.name), h: `
  <header class="tph" style="--pc:${x.pc}">${A.pattern('ph-pat',56).replace('class="pat"','class="pat lattice" style="position:absolute;inset:0;width:100%;height:100%;opacity:.08"')}
    <div class="wrap">
      <nav class="crumb" aria-label="breadcrumb"><a href="#home">${t('home')}</a><span aria-hidden="true">/</span><a href="#teachers">${t('teachers')}</a><span aria-hidden="true">/</span><span>${L(x.name)}</span></nav>
      <div class="tph-in">
        <span class="tava" aria-hidden="true">${esc(x.ini)}</span>
        <div class="tph-txt">
          <h1>${L(x.name)}</h1>
          <p class="trole">${L(x.role)}</p>
          <div class="tph-chips"><span class="tkind">${L(A.TEACH_KIND[x.teach||'both'])}</span><span>${t('speaks',{x:tx(x.langs)})}</span>${x.sisters?`<span>${t('sisters_t')}</span>`:''}${x.real?`<span>${L(['প্রতিষ্ঠাতা','المؤسّس','Founder'])}</span>`:''}</div>
          <div class="tph-act">${tutor?`<a class="btn gold" href="#tutors" id="tbook">${L(['প্রাইভেট ক্লাস বুক করুন','احجز درسًا خاصًا','Book a private class'])}</a>`:''}
            <a class="btn ghost on-dark" href="${A.waLink(waText)}" target="_blank" rel="noopener">${I.wa}${L(['হোয়াটসঅ্যাপে জিজ্ঞেস করুন','اسأل عبر واتساب','Ask on WhatsApp'])}</a></div>
        </div>
      </div>
    </div>
  </header>
  <section class="band"><div class="wrap tprof">
    <div class="tmain">
      <section class="tsec"><h2>${L(['পরিচিতি','نبذة','About'])}</h2><p class="tbio">${L(x.bio)}</p>
        ${subj.length?`<h3>${L(['যা পড়ান','ما يدرّسه','Teaches'])}</h3><div class="chips">${subj.map(([,l])=>`<span class="chip">${L(l)}</span>`).join('')}</div>`:''}</section>
      ${courses?`<section class="tsec"><h2>${L(['এই শিক্ষকের কোর্স','دورات هذا المعلّم','Courses with this teacher'])}</h2>
        ${cs.length?`<div class="grid">${cs.map(A.courseCard).join('')}</div>`:''}
        ${ks.length?`<h3 style="margin-block:22px 12px">${L(['কিডসল্যান্ডের ক্লাস','دروس Kidsland','Kidsland classes'])}</h3><div class="islands">${ks.map(kidCard).join('')}</div>`:''}
        ${!cs.length && !ks.length ? `<p class="muted">${L(['এখন এই শিক্ষকের কোনো কোর্স চলছে না।','لا توجد دورات لهذا المعلّم حاليًا.','This teacher has no courses running right now.'])}</p>`:''}</section>`:''}
      ${!tutor?`<p class="tnote">${L(['এই শিক্ষক প্রাইভেট ক্লাস নেন না, শুধু কোর্সে পড়ান।','هذا المعلّم لا يقدّم دروسًا خاصة، ويدرّس في الدورات فقط.','This teacher does not take private classes and teaches in courses only.'])} <a href="#tutors">${L(['প্রাইভেট টিউটর দেখুন','اعرض المعلّمين الخاصّين','See private tutors'])}</a></p>`:''}
      ${tutor?`<section class="tsec"><h2>${L(['প্রাইভেট ক্লাসের সময়','أوقات الدروس الخاصة','Private class hours'])}</h2>
        <p class="muted small">${L(['শিক্ষকের নিজের সময় অনুযায়ী:','بتوقيت المعلّم:','In the teacher\'s own time zone:'])} ${esc(zoneName(av.tz))}</p>
        <ul class="tweek">${rows}</ul>
        <p class="small" style="margin-block-start:12px"><a href="#tutors" class="tbook2">${L(['আপনার টাইম জোনে খালি সময় দেখে বুক করুন','اعرض الأوقات بتوقيتك واحجز','See free times in your time zone and book'])}</a></p></section>`:''}
    </div>
    <aside class="taside">
      <div class="tfacts">
        ${courses?`<div><b>${num(cs.length+ks.length)}</b><span>${L(['কোর্স','دورات','Courses'])}</span></div>
        <div><b>${num(lessons)}</b><span>${L(['মোট ক্লাস','حصة','Lessons'])}</span></div>`:''}
        ${tutor?`<div class="wide"><b>${money(Math.round(x.rate*120), x.rate)}</b><span>${L(['প্রাইভেট ক্লাস, প্রতি ঘণ্টা','الدرس الخاص، للساعة','Private class, per hour'])}</span></div>`:''}
      </div>
      <div class="tother"><h3>${L(['অন্য শিক্ষক','معلّمون آخرون','Other teachers'])}</h3>
        ${others.map(o=>`<a href="#teacher-${o.id}"><span class="ava" style="--pc:${o.pc}">${esc(o.ini)}</span><span><b>${L(o.name)}</b><small>${L(o.role)}</small></span></a>`).join('')}
        <a class="small" href="#teachers" style="justify-content:center">${L(['সব শিক্ষক','كل المعلّمين','All teachers'])}</a></div>
      ${A.sampleNote()}
    </aside>
  </div></section>`,
  on(m){ m.querySelectorAll('#tbook,.tbook2').forEach(b=>b.addEventListener('click',()=>A.pickTutor(x.id))); } };
};
})();
