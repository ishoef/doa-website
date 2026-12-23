/* Free help assistant: answers common questions from the site's own data, in bn / ar / en.
   Not AI. When it has no answer it hands the question to WhatsApp. */
(() => {
const A = APP, {D, esc, money, num} = A;
const LI = () => ({bn:0, ar:1, en:2})[A.lang()] ?? 0;
const T = (arr) => arr[LI()];
const link = (href, label) => `<a href="${href}" data-asst-go>${esc(label)}</a>`;

const S = {
  title:['DOA সহায়ক','مساعد DOA','DOA helper'],
  sub:['সাধারণ প্রশ্নের দ্রুত উত্তর','إجابات سريعة للأسئلة الشائعة','Quick answers to common questions'],
  btn:['সহায়তা','مساعدة','Help'],
  hello:['আসসালামু আলাইকুম! আমি DOA সহায়ক। ভর্তি, ফি, ক্লাসের সময়, পেমেন্ট বা অন্য কিছু জানতে নিচের বিষয় চাপুন, অথবা প্রশ্ন লিখুন।','السلام عليكم! أنا مساعد DOA. اختر موضوعًا أو اكتب سؤالك عن التسجيل أو الرسوم أو المواعيد أو الدفع.','Assalamu alaikum! I am the DOA helper. Pick a topic below or type your question about admission, fees, class times, payment or anything else.'],
  ph:['আপনার প্রশ্ন লিখুন…','اكتب سؤالك…','Type your question…'],
  send:['পাঠান','إرسال','Send'], close:['বন্ধ করুন','إغلاق','Close'],
  note:['এটি স্বয়ংক্রিয় সহায়ক, AI নয়। জটিল প্রশ্নে হোয়াটসঅ্যাপে লিখুন।','هذا مساعد آلي وليس ذكاءً اصطناعيًا. للأسئلة المعقّدة راسلنا على واتساب.','This is an automatic helper, not AI. For anything detailed, message us on WhatsApp.'],
  unknown:['দুঃখিত, এই প্রশ্নের উত্তর আমার কাছে নেই। আপনার প্রশ্নটা হোয়াটসঅ্যাপে পাঠিয়ে দিন, আমাদের টিম উত্তর দেবে।','عذرًا، ليس لديّ جواب لهذا السؤال. أرسله عبر واتساب وسيجيبك فريقنا.','Sorry, I do not have an answer for that. Send your question on WhatsApp and our team will reply.'],
  wa:['প্রশ্নটা হোয়াটসঅ্যাপে পাঠান','أرسل السؤال عبر واتساب','Send it on WhatsApp'],
  more:['আরও কিছু জানতে চাইলে নিচের বিষয় চাপুন।','لمزيد من المعلومات اختر موضوعًا أدناه.','Pick another topic below if you need more.']
};
const CHIPS = [
  ['adm',['ভর্তি কীভাবে?','كيف أسجّل؟','How do I enrol?']],
  ['fee',['ফি কত?','كم الرسوم؟','What are the fees?']],
  ['time',['ক্লাস কবে শুরু?','متى تبدأ الدروس؟','When do classes start?']],
  ['pay',['পেমেন্ট','الدفع','Payment']],
  ['prog',['প্রোগ্রাম','البرامج','Programs']],
  ['tutor',['প্রাইভেট টিউটর','معلّم خاص','Private tutor']],
  ['cert',['সার্টিফিকেট','الشهادة','Certificate']],
  ['contact',['যোগাযোগ','التواصل','Contact']]
];
const L2 = () => D.COURSES.find(c=>c.id==='arabic-level-2');
const plan = (id) => (L2().plans||[]).find(p=>p[0]===id)?.[1];
const startDate = () => A.tx(L2().starts);
const cname = () => esc(A.tx(L2().t));

const ANS = {
  adm: () => T([
    `ভর্তি হতে তিনটা ধাপ:<br>১. ${link('#courses','কোর্স')} বা ${link('#programs','প্রোগ্রাম')} বেছে নিন।<br>২. "ভর্তি হোন" চাপুন, নাম আর হোয়াটসঅ্যাপ নম্বর দিন।<br>৩. বিকাশ, নগদ, কার্ড বা সরাসরি বিকাশ/নগদে পাঠিয়ে ট্রানজেকশন আইডি দিয়ে পেমেন্ট করুন।<br>সরাসরি শুরু করতে: ${link('#admission','ভর্তি পাতা')}`,
    `التسجيل في ثلاث خطوات:<br>١. اختر ${link('#courses','دورة')} أو ${link('#programs','برنامجًا')}.<br>٢. اضغط "سجّل" وأدخل اسمك ورقم واتساب.<br>٣. ادفع عبر bKash أو Nagad أو البطاقة، أو أرسل المبلغ مباشرة وأدخل رقم العملية.<br>ابدأ من ${link('#admission','صفحة التسجيل')}`,
    `Enrolling takes three steps:<br>1. Choose a ${link('#courses','course')} or a ${link('#programs','program')}.<br>2. Press "Enrol" and give your name and WhatsApp number.<br>3. Pay by bKash, Nagad or card, or send money directly and enter the transaction ID.<br>Start on the ${link('#admission','admission page')}`]),
  fee: () => { const c=L2(), r=c.usd/c.bdt, m=v=>money(v, Math.round(v*r)); return T([
    `${cname()}:<br>• সাধারণ ফি ${m(c.bdt)}<br>• এককালীন পরিশোধে ${m(plan('once'))}<br>• প্রথম ২০ জনের জন্য ${m(plan('first20'))}<br>• দুই কিস্তিতে ${m(plan('two'))} করে<br>অন্য কোর্সের ফি প্রতিটি ${link('#courses','কোর্সের পাতায়')} দেওয়া আছে।`,
    `${cname()}:<br>• الرسوم الكاملة ${m(c.bdt)}<br>• عند الدفع مرة واحدة ${m(plan('once'))}<br>• لأول ٢٠ طالبًا ${m(plan('first20'))}<br>• على قسطين ${m(plan('two'))} لكل قسط<br>رسوم الدورات الأخرى في ${link('#courses','صفحة كل دورة')}.`,
    `${cname()}:<br>• Standard fee ${m(c.bdt)}<br>• Paid at once ${m(plan('once'))}<br>• First 20 students ${m(plan('first20'))}<br>• Two instalments of ${m(plan('two'))}<br>Other fees are on each ${link('#courses','course page')}.`]); },
  time: () => T([
    `${cname()} শুরু ${startDate()}। ক্লাস রবি, মঙ্গল আর বৃহস্পতিবার রাত ৯টা থেকে ১০টা (বাংলাদেশ সময়)।<br>সব লাইভ ক্লাসের সময় আপনার টাইম জোনে দেখতে: ${link('#live','লাইভ ক্লাসের সময়সূচি')}`,
    `تبدأ ${cname()} في ${startDate()}، أيام الأحد والثلاثاء والخميس من ٩ إلى ١٠ مساءً بتوقيت بنغلاديش.<br>لرؤية كل المواعيد بتوقيتك: ${link('#live','جدول الدروس المباشرة')}`,
    `${cname()} starts on ${startDate()}. Classes are on Sunday, Tuesday and Thursday, 9 to 10 pm Bangladesh time.<br>See every live class in your own time zone: ${link('#live','live class timetable')}`]),
  pay: () => T([
    `পেমেন্টের উপায়: বিকাশ, নগদ, রকেট, কার্ড আর PayPal।<br>সরাসরি পাঠাতে চাইলে বিকাশ / নগদ নম্বর <b dir="ltr">${esc(D.PAY_NUMBER)}</b> এ টাকা পাঠিয়ে ভর্তি পাতায় ট্রানজেকশন আইডি দিন।`,
    `طرق الدفع: bKash وNagad وRocket والبطاقة وPayPal.<br>للدفع المباشر أرسل المبلغ إلى <b dir="ltr">${esc(D.PAY_NUMBER)}</b> ثم أدخل رقم العملية في صفحة الدفع.`,
    `You can pay by bKash, Nagad, Rocket, card or PayPal.<br>To pay directly, send the money to <b dir="ltr">${esc(D.PAY_NUMBER)}</b> (bKash / Nagad) and enter the transaction ID at checkout.`]),
  prog: () => T([`আমাদের চারটি প্রোগ্রাম:`,`برامجنا الأربعة:`,`Our four programs:`]) + '<br>' + D.PROGRAMS.map(p=>`• ${link('#program-'+p.id, A.tx(p.name))}`).join('<br>') + '<br>' +
    T(['প্রোগ্রামে ভর্তি হলে মূল কোর্সগুলো একসাথে পাবেন, চাইলে আলাদা কোর্সও কেনা যায়।','عند التسجيل في برنامج تحصل على دوراته الأساسية معًا، ويمكن شراء دورة منفردة.','Joining a program gives you its core courses together; single courses can be bought too.']),
  tutor: () => T([
    `একজন শিক্ষকের কাছে আলাদা পড়তে ${link('#tutors','প্রাইভেট টিউটর')} পাতায় বিষয় আর শিক্ষক বাছুন। একটি সেশন বা সপ্তাহে নির্দিষ্ট দিনে নিয়মিত ক্লাস, দুইভাবেই বুক করা যায়, সময় দেখাবে আপনার টাইম জোনে।`,
    `للدروس الخاصة اختر المادة والمعلّم في صفحة ${link('#tutors','المعلّم الخاص')}. يمكنك حجز جلسة واحدة أو دروس منتظمة أسبوعية، وتظهر الأوقات بتوقيتك.`,
    `For one-to-one lessons, pick a subject and teacher on the ${link('#tutors','private tutor')} page. Book one session or regular weekly classes; times show in your own time zone.`]),
  cert: () => T([
    `কোর্স শেষে সার্টিফিকেট দেওয়া হয়। কোনো সার্টিফিকেট আসল কিনা দেখতে ${link('#verify','সার্টিফিকেট যাচাই')} পাতায় সার্টিফিকেট নম্বর দিন।`,
    `تُمنح شهادة بعد إتمام الدورة. للتحقق من شهادة أدخل رقمها في صفحة ${link('#verify','التحقق من الشهادة')}.`,
    `You get a certificate when you finish a course. To check one, enter its number on the ${link('#verify','certificate check')} page.`]),
  kids: () => T([
    `বাচ্চাদের জন্য আলাদা জায়গা ${link('#kidsland','কিডসল্যান্ড')}: কায়দা, কুরআন, দু'আ আর আদবের মজার কোর্স।`,
    `للأطفال قسم خاص ${link('#kidsland','Kidsland')}: القاعدة والقرآن والأدعية والآداب بطريقة ممتعة.`,
    `Children have their own space, ${link('#kidsland','Kidsland')}: qaida, Qur'an, duas and manners, made fun.`]),
  books: () => T([`DOA-র বই আর ইবুক পাবেন ${link('#store','বই')} পাতায়।`,`تجد كتب DOA وكتبها الإلكترونية في ${link('#store','الكتب')}.`,`DOA's printed books and ebooks are on the ${link('#store','Books')} page.`]),
  donate: () => T([
    `যাকাত, সাদাকাহ বা কোনো প্রকল্পে দান করতে ${link('#donate','দান')} পাতায় যান। সেখানে যাকাত হিসাবের ক্যালকুলেটরও আছে।`,
    `للزكاة أو الصدقة أو التبرّع لمشروع اذهب إلى ${link('#donate','صفحة التبرّع')}، وفيها حاسبة للزكاة.`,
    `To give zakat, sadaqah or support a project, go to ${link('#donate','Donate')}. It also has a zakat calculator.`]),
  format: () => T([
    `দুই ধরনের কোর্স আছে: লাইভ (নির্দিষ্ট সময়ে শিক্ষকের সাথে ক্লাস) আর রেকর্ডেড (নিজের সময়ে দেখা যায়)। প্রতিটি ক্লাসের সাথে কুইজ থাকে। ${link('#courses','সব কোর্স')}`,
    `لدينا دورات مباشرة (في موعد محدد مع المعلّم) ومسجّلة (تشاهدها في وقتك)، ومع كل درس اختبار قصير. ${link('#courses','كل الدورات')}`,
    `There are live courses (with a teacher at a set time) and recorded ones (watch any time). Every class has a short quiz. ${link('#courses','All courses')}`]),
  contact: () => T([
    `হোয়াটসঅ্যাপ: <b dir="ltr">${esc(D.WHATSAPP)}</b><br>ইমেইল: <span dir="ltr">${esc(D.EMAIL)}</span><br>বিস্তারিত: ${link('#contact','যোগাযোগ পাতা')}`,
    `واتساب: <b dir="ltr">${esc(D.WHATSAPP)}</b><br>البريد: <span dir="ltr">${esc(D.EMAIL)}</span><br>التفاصيل: ${link('#contact','صفحة التواصل')}`,
    `WhatsApp: <b dir="ltr">${esc(D.WHATSAPP)}</b><br>Email: <span dir="ltr">${esc(D.EMAIL)}</span><br>More: ${link('#contact','contact page')}`]),
  hi: () => T(['ওয়া আলাইকুমুস সালাম! কী জানতে চান?','وعليكم السلام! كيف أساعدك؟','Wa alaikum assalam! What would you like to know?'])
};
const KEYS = {
  hi:['সালাম','assalam','salam','hello','hi ','السلام','مرحبا'],
  adm:['ভর্তি','ভর্তী','ভর্তি হ','রেজিস্ট','admission','enrol','enroll','join','register','sign up','تسجيل','سجل','التحاق','انضم'],
  fee:['ফি','দাম','টাকা','খরচ','কত','fee','price','cost','how much','taka','رسوم','سعر','كم','تكلفة'],
  time:['কবে','শুরু','সময়','সময়','টাইম','রাত','start','when','time','schedule','date','متى','موعد','وقت','يبدأ','جدول'],
  pay:['পেমেন্ট','বিকাশ','নগদ','রকেট','পরিশোধ','ট্রানজেকশন','pay','bkash','nagad','rocket','card','paypal','trx','transaction','دفع','بطاقة','تحويل'],
  prog:['প্রোগ্রাম','ডিপ্লোমা','program','diploma','برنامج','برامج','دبلوم'],
  tutor:['টিউটর','প্রাইভেট','একা','tutor','private','one to one','معلم خاص','خصوصي','دروس خاصة'],
  cert:['সার্টিফিকেট','সনদ','certificate','verify','شهادة','تحقق'],
  kids:['বাচ্চা','শিশু','ছেলে','মেয়ে','কিডস','kid','child','children','أطفال','طفل'],
  books:['বই','ইবুক','book','ebook','كتاب','كتب'],
  donate:['দান','যাকাত','সাদাকা','donat','zakat','sadaq','تبرع','زكاة','صدقة'],
  format:['রেকর্ড','লাইভ','ভিডিও','কুইজ','record','live','video','quiz','مسجل','مباشر','فيديو','اختبار'],
  contact:['যোগাযোগ','নম্বর','হোয়াটসঅ্যাপ','ইমেইল','contact','whatsapp','email','phone','number','تواصل','واتساب','رقم','بريد']
};
function answer(q){
  const s = ' ' + q.toLowerCase() + ' ';
  let best = null, score = 0;
  for(const [k, list] of Object.entries(KEYS)){ const n = list.filter(w => s.includes(w.toLowerCase())).length; if(n > score){ score = n; best = k; } }
  return best ? ANS[best]() : null;
}

let root, langNow = null;
function bubble(html, who){ const b = document.createElement('div'); b.className = 'am ' + who; b.innerHTML = html; const box = root.querySelector('.amsgs'); box.appendChild(b); box.scrollTop = box.scrollHeight; return b; }
function chips(){ return `<div class="achips">${CHIPS.map(([k,l])=>`<button type="button" data-ak="${k}">${esc(T(l))}</button>`).join('')}</div>`; }
function build(){
  langNow = A.lang();
  root.querySelector('.apanel').innerHTML = `
    <div class="ahead"><span class="medal"><img src="img/mark.png" alt=""></span><div><b>${T(S.title)}</b><small>${T(S.sub)}</small></div>
      <button type="button" class="icon-btn" data-aclose aria-label="${T(S.close)}">${A.I.x}</button></div>
    <div class="amsgs" aria-live="polite"></div>
    <form class="aform"><input type="text" aria-label="${T(S.ph)}" placeholder="${T(S.ph)}" maxlength="300"><button class="btn sm" type="submit">${T(S.send)}</button></form>
    <p class="anote">${T(S.note)}</p>`;
  bubble(T(S.hello) + chips(), 'bot');
  root.querySelector('.atoggle').setAttribute('aria-label', T(S.btn));
}
function ask(q, key){
  bubble(esc(q), 'me');
  const a = key ? ANS[key]() : answer(q);
  if(a) bubble(a + `<div class="amore">${T(S.more)}</div>` + chips(), 'bot');
  else bubble(T(S.unknown) + `<div style="margin-block-start:8px"><a class="btn sm" href="${A.waLink(q)}" target="_blank" rel="noopener">${A.I.wa}${T(S.wa)}</a></div>`, 'bot');
}
function open(on){
  if(on && langNow !== A.lang()) build();
  root.classList.toggle('open', on);
  root.querySelector('.atoggle').setAttribute('aria-expanded', on);
  if(on) setTimeout(()=>root.querySelector('.aform input')?.focus(), 60);
}
function mount(){
  root = document.createElement('div'); root.className = 'asst'; root.id = 'asst';
  root.innerHTML = `<div class="apanel" role="dialog" aria-label="DOA"></div>
    <button type="button" class="atoggle" aria-expanded="false" aria-controls="asst"><span class="aico aic-chat"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 4C9 4 3.5 8.9 3.5 15c0 3.3 1.6 6.2 4.2 8.2L6.6 28l5.3-2.7c1.3.4 2.7.6 4.1.6 7 0 12.5-4.9 12.5-11S23 4 16 4z" fill="currentColor"/><circle cx="10.5" cy="15" r="1.7" fill="var(--navy)"/><circle cx="16" cy="15" r="1.7" fill="var(--navy)"/><circle cx="21.5" cy="15" r="1.7" fill="var(--navy)"/></svg></span><span class="aico aic-x">${A.I.x.replace('<svg','<svg aria-hidden="true"')}</span><i class="adot" aria-hidden="true"></i></button>`;
  document.body.appendChild(root);
  build();
  root.addEventListener('click', e => {
    if(e.target.closest('.atoggle')){ open(!root.classList.contains('open')); return; }
    if(e.target.closest('[data-aclose]')){ open(false); return; }
    const c = e.target.closest('[data-ak]'); if(c){ ask(c.textContent, c.dataset.ak); return; }
    if(e.target.closest('[data-asst-go]')) open(false);
  });
  root.addEventListener('submit', e => { e.preventDefault(); const i = root.querySelector('.aform input'); const q = i.value.trim(); if(!q) return; i.value=''; ask(q); });
  // close when the person clicks or taps anywhere outside the helper, or presses Escape
  document.addEventListener('pointerdown', e => { if(root.classList.contains('open') && !root.contains(e.target)) open(false); });
  window.addEventListener('hashchange', () => { if(root.classList.contains('open')) open(false); });
  document.addEventListener('keydown', e => { if(e.key === 'Escape' && root.classList.contains('open')){ open(false); root.querySelector('.atoggle').focus(); } });
  document.addEventListener('click', e => { if(e.target.closest('[data-lang]')) setTimeout(()=>{ root.querySelector('.atoggle').setAttribute('aria-label', T(S.btn)); if(root.classList.contains('open')) build(); }, 30); });
}
if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
