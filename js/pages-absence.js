/* Missed-classes warning (#absence): a look-only sample of what happens after 3 live classes in a row are missed.
   The student sees a warning, gets an email, and teachers and the admin see who needs a reminder.
   Real data comes once teachers record attendance. Approved leave does not count. */
(() => {
const A = APP, {t,tx,num,esc} = A;
const P = window.PAGE;
const L = a => esc(tx(a));
const LIMIT = 3;

const UI = {
  title:['ক্লাসে অনুপস্থিতির সতর্কতা','تنبيه الغياب عن الحصص','Missed-classes warning'],
  lead:['টানা ৩টা লাইভ ক্লাসে না এলে শিক্ষার্থী, শিক্ষক আর অ্যাডমিন যা দেখবেন।','ما يراه الطالب والأستاذ والإدارة عند الغياب عن ٣ حصص مباشرة متتالية.','What the student, the teacher and the admin see after 3 live classes missed in a row.'],
  sample:['এটা নমুনা। শিক্ষকরা হাজিরা দেওয়া শুরু করলে সতর্কতা নিজে থেকেই আসবে। অনুমতি নিয়ে ছুটি অনুপস্থিতি হিসেবে গোনা হয় না।','هذه عينة. سيظهر التنبيه تلقائيًا حين يسجّل الأساتذة الحضور. الإجازة بإذن لا تُحسب غيابًا.','This is a sample. The warning will come by itself once teachers record attendance. Approved leave does not count as missed.'],
  tabs:[['student',['শিক্ষার্থী','الطالب','Student']],['email',['ইমেইল','البريد','Email']],['staff',['শিক্ষক ও অ্যাডমিন','الأستاذ والإدارة','Teacher and admin']]],
  /* student */
  wH:['তুমি টানা ৩টা ক্লাসে আসোনি','غبتَ عن ٣ حصص متتالية','You have missed 3 classes in a row'],
  wP:['আরবি লেভেল ২-এর শেষ তিনটা লাইভ ক্লাস বাদ গেছে। পরের ক্লাসে এলে আবার ছন্দে ফিরতে পারবে, আর রেকর্ডিং দেখে পিছিয়ে পড়া অংশ পূরণ করতে পারো।','فاتتك آخر ثلاث حصص مباشرة في العربية المستوى ٢. احضر الحصة القادمة لتعود إلى الإيقاع، وشاهد التسجيلات لتعويض ما فاتك.','You missed the last three live classes of Arabic Level 2. Come to the next one to get back on track, and watch the recordings to catch up.'],
  wNext:['পরের ক্লাস','الحصة القادمة','Next class'],
  wRec:['রেকর্ডিং দেখো','شاهد التسجيلات','Watch the recordings'],
  wLeave:['ছুটির জন্য জানাও','اطلب إجازة','Ask for leave'],
  wHelp:['কোনো সমস্যা হলে উস্তাযকে জানাও, আমরা সাহায্য করব।','إن كانت عندك مشكلة فأخبر أستاذك، وسنساعدك.','If something is getting in the way, tell your teacher and we will help.'],
  missed:['বাদ গেছে','غياب','Missed'], leave:['ছুটি (অনুমতি)','إجازة بإذن','Approved leave'], came:['উপস্থিত','حضر','Attended'],
  /* email */
  eFrom:['প্রেরক','من','From'], eTo:['প্রাপক','إلى','To'], eSub:['বিষয়','الموضوع','Subject'],
  eSubject:['আমরা তোমাকে ক্লাসে মিস করছি, আরবি লেভেল ২','افتقدناك في الحصص، العربية المستوى ٢','We miss you in class, Arabic Level 2'],
  eBody:[
    ['আসসালামু আলাইকুম আব্দুল্লাহ,','السلام عليكم يا عبد الله،','Assalamu alaikum Abdullah,'],
    ['গত তিনটা লাইভ ক্লাসে (২০, ২২ ও ২৪ ডিসেম্বর) তোমাকে পাইনি। আশা করি তুমি ভালো আছ।','لم نرك في الحصص المباشرة الثلاث الماضية (٢٠ و٢٢ و٢٤ ديسمبر). نرجو أن تكون بخير.','We haven\'t seen you in the last three live classes (20, 22 and 24 December). We hope you are well.'],
    ['পরের ক্লাস শনিবার রাত ৯টায়। ক্লাসের রেকর্ডিং তোমার পাতায় আছে, দেখে নিলে সহজেই আবার সাথে চলতে পারবে।','الحصة القادمة يوم السبت الساعة ٩ مساءً. التسجيلات في صفحتك لتلحق بنا بسهولة.','The next class is on Saturday at 9 pm. The recordings are on your page, so you can catch up easily.'],
    ['কোনো সমস্যা হলে এই ইমেইলের উত্তর দাও বা হোয়াটসঅ্যাপে লেখো।','إن كانت عندك مشكلة فردّ على هذه الرسالة أو راسلنا عبر واتساب.','If something is wrong, reply to this email or message us on WhatsApp.'],
    ['উস্তাদ ইসমাইল নায়েফ, আদ-দিরাসাহ অনলাইন একাডেমি','الأستاذ إسماعيل نائف، أكاديمية الدراسة أونلاين','Ustadh Ismail Nayef, Ad-Dirasah Online Academy']
  ],
  eNote:['ইমেইল শিক্ষার্থীর নিজের ভাষায় যাবে। লেখাটা DOA Course Manager থেকে বদলানো যাবে।','تُرسل الرسالة بلغة الطالب، ويمكن تعديل نصها من DOA Course Manager.','The email goes in the student\'s own language, and its wording can be changed in DOA Course Manager.'],
  /* staff */
  sH:['মনে করিয়ে দিতে হবে','يحتاجون إلى تذكير','Need a reminder'],
  sP:['টানা ৩ বা তার বেশি লাইভ ক্লাসে আসেননি এমন শিক্ষার্থী। শিক্ষক নিজের ব্যাচের জন, অ্যাডমিন সবাইকে দেখেন।','طلاب غابوا عن ٣ حصص مباشرة متتالية أو أكثر. يرى الأستاذ طلاب دفعته، وترى الإدارة الجميع.','Students who missed 3 or more live classes in a row. Teachers see their own batch; the admin sees everyone.'],
  col:[['শিক্ষার্থী','الطالب','Student'],['ব্যাচ','الدفعة','Batch'],['টানা বাদ','غياب متتالٍ','Missed in a row'],['শেষ এসেছিল','آخر حضور','Last attended'],['অবস্থা','الحالة','Status']],
  mark:['যোগাযোগ করা হয়েছে','تمّ التواصل','Mark as contacted'], marked:['যোগাযোগ হয়েছে','تمّ التواصل','Contacted'],
  wa:['হোয়াটসঅ্যাপ','واتساب','WhatsApp'], by:['{x} করেছেন','بواسطة {x}','by {x}'],
  you:['আপনি','أنت','you'], toastM:['নমুনা: "{x}" যোগাযোগ করা হয়েছে হিসেবে চিহ্নিত','تجريبي: تمّ تعليم «{x}» بالتواصل','Sample: {x} marked as contacted'],
  back:['আমার প্রোফাইল','ملفي','My profile']
};
const ROWS = [
  [['আব্দুল্লাহ আল-হাসান','عبد الله الحسن','Abdullah Al-Hasan'],['আরবি লেভেল ২, ব্যাচ ৩','العربية ٢، الدفعة ٣','Arabic Level 2, batch 3'],3,'2026-12-18',null],
  [['সুমাইয়া রহমান','سمية رحمن','Sumaiya Rahman'],['তাজবীদ ও তিলাওয়াত','التجويد والتلاوة','Tajwid and recitation'],4,'2026-12-14',null],
  [['মুহাম্মাদ ইয়াসিন','محمد ياسين','Muhammad Yasin'],['আরবি লেভেল ১, ব্যাচ ৫','العربية ١، الدفعة ٥','Arabic Level 1, batch 5'],3,'2026-12-17',['উস্তাযা ফাতিমা','الأستاذة فاطمة','Ustadha Fatima']]
];
const fmtD = d => new Intl.DateTimeFormat(A.LOCALE(),{day:'numeric',month:'short'}).format(new Date(d+'T12:00:00Z'));
const rep = (s,o) => s.replace(/\{(\w)\}/g,(_,k)=>o[k]);
let tab = 'student', rr = false;
const done = new Set();

const studentView = () => `
  <div class="ab-warn" role="alert">
    <span class="ab-ic" aria-hidden="true">⚠️</span>
    <div><h2>${L(UI.wH)}</h2><p>${L(UI.wP)}</p>
      <ol class="ab-dots">${[['2026-12-15','came'],['2026-12-17','leave'],['2026-12-18','came'],['2026-12-20','missed'],['2026-12-22','missed'],['2026-12-24','missed']].map(([d,s])=>`<li class="${s}"><b aria-hidden="true">${s==='came'?'✓':s==='leave'?'☂':'✕'}</b><span>${esc(fmtD(d))}</span><small>${L(UI[s])}</small></li>`).join('')}</ol>
      <p class="ab-next"><b>${L(UI.wNext)}:</b> ${esc(tx(['শনিবার, রাত ৯:০০','السبت، ٩:٠٠ مساءً','Saturday, 9:00 pm']))}</p>
      <div class="ab-act"><a class="btn gold" href="#learn-arabic-level-2">${L(UI.wRec)}</a><a class="btn ghost" href="${A.waLink(tx(['আসসালামু আলাইকুম, আমি ক্লাস থেকে ছুটি চাই।','السلام عليكم، أريد إجازة من الحصص.','Assalamu alaikum, I would like to ask for leave from class.']))}" target="_blank" rel="noopener">${L(UI.wLeave)}</a></div>
      <p class="small muted" style="margin:12px 0 0">${L(UI.wHelp)}</p></div>
  </div>`;
const emailView = () => `
  <div class="ab-mail">
    <dl><dt>${L(UI.eFrom)}</dt><dd dir="ltr">Ad-Dirasah Online Academy &lt;${esc(A.D.EMAIL)}&gt;</dd><dt>${L(UI.eTo)}</dt><dd dir="ltr">abdullah@example.com</dd><dt>${L(UI.eSub)}</dt><dd><b>${L(UI.eSubject)}</b></dd></dl>
    <div class="ab-mail-body">${UI.eBody.map(p=>`<p>${L(p)}</p>`).join('')}</div>
  </div>
  <p class="small muted">${L(UI.eNote)}</p>`;
const staffView = () => `
  <div class="ab-staff"><h2>${L(UI.sH)} <span class="ab-count">${num(ROWS.filter((r,i)=>!r[4]&&!done.has(i)).length)}</span></h2><p class="muted">${L(UI.sP)}</p>
    <div class="ab-table" role="table">
      <div class="ab-row head" role="row">${UI.col.map(c=>`<span role="columnheader">${L(c)}</span>`).join('')}</div>
      ${ROWS.map(([n,b,k,d,by],i)=>{ const ok = by || done.has(i); return `<div class="ab-row${ok?' ok':''}" role="row">
        <span role="cell"><b>${L(n)}</b></span><span role="cell">${L(b)}</span><span role="cell"><em class="ab-k">${num(k)}</em></span><span role="cell">${esc(fmtD(d))}</span>
        <span role="cell" class="ab-st">${ok?`<span class="ab-done">✓ ${L(UI.marked)}</span><small>${esc(rep(tx(UI.by),{x:by?tx(by):tx(UI.you)}))}</small>`
          :`<a class="btn sm ghost" href="${A.waLink()}" target="_blank" rel="noopener">${L(UI.wa)}</a><button type="button" class="btn sm" data-abmark="${i}">${L(UI.mark)}</button>`}</span></div>`; }).join('')}
    </div></div>`;

P.absence = () => {
  const keep = rr; rr = false;
  return { title:tx(UI.title), nav:'profile', keepScroll:keep, h: A.ph(tx(UI.title), tx(UI.lead), 'تنبيه', [['profile',tx(UI.back)],[null,tx(UI.title)]]) + `
  <section class="band ab-s"><div class="wrap">
    <div class="notice" style="margin-block-end:20px">${A.I.info}<span>${L(UI.sample)}</span></div>
    <div class="seg ab-tabs" role="tablist">${UI.tabs.map(([k,n])=>`<button type="button" role="tab" data-abtab="${k}" aria-selected="${k===tab}" aria-pressed="${k===tab}">${L(n)}</button>`).join('')}</div>
    <div class="ab-pane">${tab==='student'?studentView():tab==='email'?emailView():staffView()}</div>
  </div></section>`,
  on(m){
    m.addEventListener('click', e => {
      const tb = e.target.closest('[data-abtab]'); if(tb){ tab = tb.dataset.abtab; rr = true; A.render(); return; }
      const mk = e.target.closest('[data-abmark]'); if(mk){ const i = +mk.dataset.abmark; done.add(i); A.toast(rep(tx(UI.toastM),{x:tx(ROWS[i][0])})); rr = true; A.render(); }
    });
  }};
};
A.ABSENCE = { limit:LIMIT };
})();
