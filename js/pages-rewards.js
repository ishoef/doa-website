/* Student rewards: gems and streak (#rewards). A look-only sample: real numbers come once logins,
   attendance and homework are recorded. Every value here is meant to be set from DOA Course Manager. */
(() => {
const A = APP, {D,t,tx,num,esc} = A;
const P = window.PAGE;
const L = a => esc(tx(a));

/* Rules (sample values; the admin changes them in DOA Course Manager) */
const R = {
  earn:[
    ['📅',['লাইভ ক্লাসে উপস্থিত','حضور الحصة المباشرة','Attend a live class'],5],
    ['📝',['সময়মতো হোমওয়ার্ক জমা','تسليم الواجب في وقته','Hand in homework on time'],10],
    ['💯',['হোমওয়ার্কে পূর্ণ নম্বর','الدرجة الكاملة في الواجب','Full marks on homework'],5],
    ['🎧',['রেকর্ডেড পাঠ দেখে কুইজ','مشاهدة درس مسجّل مع اختبار','Watch a recorded lesson and do its quiz'],5],
    ['🔥',['পুরো সপ্তাহ নিয়মিত','أسبوع كامل بلا انقطاع','A full regular week'],20,'streak']
  ],
  tiers:[[500,5],[1000,10]], maxPct:10, expiryMonths:12
};
/* Sample student */
const S = { gems:640, streakGems:80, weeks:4, expiring:[120,'2027-03-31'],
  week:[['sat','class'],['sun','hw'],['mon','leave'],['tue','class'],['wed','hw'],['thu','today'],['fri','']],
  history:[
    ['+',5,['ক্লাসে উপস্থিত: আরবি লেভেল ২','حضور: العربية المستوى ٢','Attended: Arabic Level 2'],'2026-12-24'],
    ['+',15,['হোমওয়ার্ক সময়মতো, পূর্ণ নম্বর','واجب في وقته بالدرجة الكاملة','Homework on time, full marks'],'2026-12-23'],
    ['=',0,['অনুমতি নিয়ে ছুটি: ধারাবাহিকতা থাকল','إجازة بإذن: بقيت السلسلة','Approved leave: streak kept'],'2026-12-22'],
    ['+',30,['উস্তাযের দেওয়া বোনাস: ভালো উচ্চারণ','مكافأة من الأستاذ: نطق ممتاز','Bonus from your teacher: great pronunciation'],'2026-12-21'],
    ['+',20,['পুরো সপ্তাহ নিয়মিত','أسبوع كامل بلا انقطاع','A full regular week'],'2026-12-20'],
    ['-',150,['ই-বুক নেওয়া: মাসনূন দোয়া','كتاب إلكتروني: الأدعية المسنونة','E-book: Masnun duas'],'2026-12-15']
  ]};
const UI = {
  title:['আমার জেম','جواهري','My gems'],
  lead:['নিয়মিত ক্লাস আর হোমওয়ার্কে জেম জমাও, ফ্রি ই-বুক আর কোর্সে ছাড় নাও।','اجمع الجواهر بالحضور والواجبات، واحصل على كتب مجانية وخصم على الدورات.','Collect gems for regular classes and homework, then get free e-books and course discounts.'],
  sample:['এটা নমুনা পাতা। লগইন আর হাজিরা চালু হলে প্রতিটি শিক্ষার্থী নিজের আসল জেম দেখবে।','هذه صفحة تجريبية. عند تفعيل الدخول والحضور سيرى كل طالب جواهره الحقيقية.','This is a sample page. Once logins and attendance are on, each student sees their own gems.'],
  gems:['জেম','جوهرة','gems'], keep:['থেকে যায়','دائمة','yours to keep'],
  streakG:['ধারাবাহিকতার জেম','جواهر السلسلة','Streak gems'],
  weeks:['টানা {n} সপ্তাহ নিয়মিত','{n} أسابيع متتالية','{n} weeks in a row'],
  risk:['একটা ক্লাস বা হোমওয়ার্ক বাদ দিলে এই জেমগুলো চলে যাবে। অনুমতি নিয়ে ছুটি নিলে যাবে না।','إذا فاتتك حصة أو واجب تذهب هذه الجواهر، إلا إذا أخذت إجازة بإذن.','Miss a class or homework and these go. An approved leave keeps them.'],
  exp:['{n} জেমের মেয়াদ শেষ হবে {d}','تنتهي صلاحية {n} جوهرة في {d}','{n} gems expire on {d}'],
  wk:['এই সপ্তাহ','هذا الأسبوع','This week'],
  st:{class:['ক্লাস','حصة','Class'],hw:['হোমওয়ার্ক','واجب','Homework'],leave:['ছুটি (অনুমতি)','إجازة بإذن','Approved leave'],today:['আজ','اليوم','Today'],'':['','','']},
  earnH:['কীভাবে জেম পাবে','كيف تكسب الجواهر','How to earn gems'],
  earnN:['শিক্ষক বা অ্যাডমিন চাইলে হাতে জেম দিতে বা কমাতে পারেন। সব সংখ্যা DOA Course Manager থেকে বদলানো যায়।','يمكن للأستاذ أو الإدارة إضافة الجواهر أو خصمها يدويًا، وكل الأرقام قابلة للتعديل.','Your teacher or the admin can add or take away gems by hand. Every number can be changed in DOA Course Manager.'],
  shopH:['জেম দিয়ে ফ্রি ই-বুক','كتب إلكترونية مجانية بالجواهر','Free e-books with gems'],
  get:['জেম দিয়ে নাও','احصل عليه بالجواهر','Get with gems'], short:['আরও {n} জেম লাগবে','تحتاج {n} جوهرة أخرى','{n} more gems needed'],
  got:['নমুনা: "{x}" তোমার বইয়ের তাকে যোগ হলো','تجريبي: أضيف «{x}» إلى مكتبتك','Sample: "{x}" is now on your shelf'], owned:['নেওয়া হয়েছে','تمّ','On your shelf'],
  discH:['পরের কোর্সে ছাড়','خصم على الدورة القادمة','Discount on your next course'],
  disc:['{g} জেমে {p}% ছাড়','{p}٪ خصم مقابل {g} جوهرة','{p}% off for {g} gems'],
  discN:['এক কোর্সে সর্বোচ্চ ১০% ছাড়।','الحد الأقصى للخصم ١٠٪ لكل دورة.','The most you can take off one course is 10%.'],
  use:['ছাড় নাও','استخدم الخصم','Use the discount'], used:['নমুনা: পরের কোর্সে {p}% ছাড় রাখা হলো','تجريبي: حُجز خصم {p}٪ لدورتك القادمة','Sample: {p}% off is saved for your next course'],
  free:['ফ্রি','مجانًا','Free'], ebook:['ই-বুক','كتاب إلكتروني','E-book'], pages:['{n} পৃষ্ঠা','{n} صفحة','{n} pages'],
  hist:['জেমের হিসাব','سجل الجواهر','Gem history'], back:['আমার প্রোফাইল','ملفي','My profile']
};
const fmtD = d => new Intl.DateTimeFormat(A.LOCALE(),{day:'numeric',month:'long',year:'numeric'}).format(new Date(d+'T12:00:00Z'));
const dayN = k => { const i={sun:0,mon:1,tue:2,wed:3,thu:4,fri:5,sat:6}[k]; return new Intl.DateTimeFormat(A.LOCALE(),{weekday:'short',timeZone:'UTC'}).format(new Date(Date.UTC(2026,0,4+i,12))); };
const rep = (s,o) => s.replace(/\{(\w)\}/g,(_,k)=>o[k]);
const ebooks = () => D.BOOKS.filter(b=>b.fmt!=='print').slice(0,4).map((b,i)=>({b, cost:[150,200,250,150][i]}));
let owned = new Set(), bal = null, discP = 0, rr = false;

P.rewards = () => {
  if(bal===null) bal = S.gems;
  const top = R.tiers.filter(([g])=>bal>=g).pop();
  const next = R.tiers.find(([g])=>bal<g);
  const goal = (next||R.tiers[R.tiers.length-1])[0];
  const keep = rr; rr = false;
  return { title:tx(UI.title), nav:'profile', keepScroll:keep, h: A.ph(tx(UI.title), tx(UI.lead), 'جوهرة', [['profile',tx(UI.back)],[null,tx(UI.title)]]) + `
  <section class="band rw"><div class="wrap">
    <div class="notice" style="margin-block-end:22px">${A.I.info}<span>${L(UI.sample)}</span></div>
    <div class="rw-top">
      <div class="rw-bal"><span class="rw-ic" aria-hidden="true">💎</span><div><b id="rwBal">${num(bal)}</b><span>${L(UI.gems)} · ${L(UI.keep)}</span></div>
        <p class="rw-exp">${esc(rep(tx(UI.exp),{n:num(S.expiring[0]),d:fmtD(S.expiring[1])}))}</p></div>
      <div class="rw-streak"><span class="rw-ic" aria-hidden="true">🔥</span><div><b>${num(S.streakGems)}</b><span>${L(UI.streakG)} · ${esc(rep(tx(UI.weeks),{n:num(S.weeks)}))}</span></div>
        <p>${L(UI.risk)}</p></div>
    </div>

    <h2 class="rw-h">${L(UI.wk)}</h2>
    <ol class="rw-week">${S.week.map(([d,s])=>`<li class="${s||'empty'}"><span>${esc(dayN(d))}</span><b aria-hidden="true">${s==='class'?'✓':s==='hw'?'✓':s==='leave'?'☂':s==='today'?'•':''}</b><small>${L(UI.st[s])}</small></li>`).join('')}</ol>
    <ul class="rw-legend">${[['#1E7A4F',UI.st.class],['#1E7A4F',UI.st.hw],['#2E5A8A',UI.st.leave],['#D4AF5A',UI.st.today]].filter((x,i)=>i!==1).map(([c,n],i)=>`<li><i style="background:${c}"></i>${i===0?L(UI.st.class)+' / '+L(UI.st.hw):L(n)}</li>`).join('')}</ul>

    <div class="rw-cols">
      <div><h2 class="rw-h">${L(UI.earnH)}</h2>
        <ul class="rw-earn">${R.earn.map(([ic,n,g,k])=>`<li class="${k||''}"><span aria-hidden="true">${ic}</span><b>${L(n)}</b><em>+${num(g)}</em></li>`).join('')}</ul>
        <p class="small muted">${L(UI.earnN)}</p></div>
      <div><h2 class="rw-h">${L(UI.discH)}</h2>
        <div class="rw-disc">
          <div class="rw-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${goal}" aria-valuenow="${Math.min(bal,goal)}"><i style="width:${Math.min(100,bal/goal*100)}%"></i>${R.tiers.map(([g])=>`<span style="inset-inline-start:${g/goal*100}%"></span>`).join('')}</div>
          <ul>${R.tiers.map(([g,p])=>`<li class="${bal>=g?'on':''}">${esc(rep(tx(UI.disc),{g:num(g),p:num(p)}))}</li>`).join('')}</ul>
          <p class="small muted">${L(UI.discN)}</p>
          <button type="button" class="btn gold" id="rwUse" ${top&&!discP?'':'disabled'}>${top?esc(tx(UI.use))+` · ${num(top[1])}%`:esc(rep(tx(UI.short),{n:num(R.tiers[0][0]-bal)}))}</button>
        </div></div>
    </div>

    <h2 class="rw-h">${L(UI.shopH)}</h2>
    <div class="rw-shop">${ebooks().map(({b,cost})=>{ const has=owned.has(b.id), ok=bal>=cost, pct=Math.min(100,Math.round(bal/cost*100));
      return `<article class="rw-book${has?' own':''}" style="--bc:${b.bc};--bk:${b.bk}">
        <div class="rw-bk-art">${A.bookCover(b)}<span class="rw-free">${L(UI.free)}</span></div>
        <div class="rw-bk-body"><h3>${L(b.t)}</h3>
          <p class="rw-bk-meta">${L(UI.ebook)} · ${esc(rep(tx(UI.pages),{n:num(b.pages||0)}))} · <s>${A.money(b.ebdt,b.eusd)}</s></p>
          <div class="rw-bk-cost"><span aria-hidden="true">💎</span><b>${num(cost)}</b><small>${L(UI.gems)}</small></div>
          ${has?`<span class="rw-own">✓ ${L(UI.owned)}</span>`:ok?`<button type="button" class="btn gold rw-get" data-rwbuy="${b.id}" data-cost="${cost}">${L(UI.get)}</button>`
            :`<div class="rw-need"><div class="rw-minibar"><i style="width:${pct}%"></i></div><span>${esc(rep(tx(UI.short),{n:num(cost-bal)}))}</span></div>`}
        </div></article>`; }).join('')}</div>

    <h2 class="rw-h">${L(UI.hist)}</h2>
    <ul class="rw-hist">${S.history.map(([s,n,x,d])=>`<li class="${s==='-'?'neg':s==='='?'zero':''}"><b>${s==='='?'🔥':s+num(n)}</b><span>${L(x)}</span><time>${esc(fmtD(d))}</time></li>`).join('')}</ul>
  </div></section>`,
  on(m){
    m.addEventListener('click', e => {
      const b = e.target.closest('[data-rwbuy]');
      if(b){ const bk = A.book(b.dataset.rwbuy); bal -= +b.dataset.cost; owned.add(bk.id); A.toast(rep(tx(UI.got),{x:tx(bk.t)})); rr=true; A.render(); }
      if(e.target.closest('#rwUse')){ const tp = R.tiers.filter(([g])=>bal>=g).pop(); if(tp){ discP = tp[1]; bal -= tp[0]; A.toast(rep(tx(UI.used),{p:num(tp[1])})); rr=true; A.render(); } }
    });
  }};
};
A.REWARDS = { gems:()=> bal===null ? S.gems : bal, UI };
})();
