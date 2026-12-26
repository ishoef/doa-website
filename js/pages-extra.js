/* v77: privacy, terms and refund pages; Arabic level test; student reviews; the "me" page asks signed-out visitors to log in first.
   The policy texts are a starting draft for DOA to check, not legal advice. */
(() => {
const A = APP, {D,I,t,tx,num,esc,money} = A;
const P = window.PAGE;
const AU = window.DOA_AUTH || { on:false, user:()=>null };
const T = a => esc(tx(a));
const DRAFT = ['এই নিয়মগুলো খসড়া। চূড়ান্ত করার আগে DOA এগুলো দেখে ঠিক করে নেবে।','هذه السياسة مسودة، وستراجعها الأكاديمية قبل اعتمادها.','This is a draft. DOA will review it before it becomes final.'];
const UPDATED = ['সর্বশেষ হালনাগাদ: ২৬ ডিসেম্বর ২০২৬','آخر تحديث: ٢٦ ديسمبر ٢٠٢٦','Last updated: 26 December 2026'];

/* ---------- policy pages ---------- */
function policy(key, glyph, lead, sections){
  return { title:t(key), nav:'faq', h: A.ph(t(key), tx(lead), glyph, [[null,t(key)]]) + `
  <section class="band"><div class="wrap policy" style="max-width:860px">
    <div class="notice">${I.info}<span>${T(DRAFT)} ${T(UPDATED)}</span></div>
    ${sections.map(([h,items])=>`<h2>${T(h)}</h2><ul>${items.map(x=>`<li>${T(x)}</li>`).join('')}</ul>`).join('')}
    <h2>${T(['যোগাযোগ','التواصل','Contact'])}</h2>
    <p>${T(['এ বিষয়ে কোনো প্রশ্ন থাকলে লিখুন:','لأي سؤال حول هذه السياسة راسلنا:','For any question about this policy, write to us:'])} <a href="mailto:${esc(D.EMAIL)}" dir="ltr">${esc(D.EMAIL)}</a> · <a href="${A.waLink()}" target="_blank" rel="noopener" dir="ltr">${esc(D.WHATSAPP)}</a></p>
    <p class="policy-links">${['privacy','terms','refund'].filter(k=>k!==key).map(k=>`<a class="btn ghost sm" href="#${k}">${t(k)}</a>`).join('')}</p>
  </div></section>` };
}

P.privacy = () => policy('privacy', 'الخصوصية',
  ['আপনার কোন তথ্য আমরা রাখি, কেন রাখি আর কীভাবে সুরক্ষিত রাখি।','ما المعلومات التي نحفظها، ولماذا، وكيف نحميها.','What we keep about you, why, and how we protect it.'], [
  [['যে তথ্য আমরা নিই','المعلومات التي نجمعها','What we collect'], [
    ['অ্যাকাউন্ট খুলতে: নাম, ইমেইল, পাসওয়ার্ড (গোপন সংকেতে রাখা, আমরা দেখতে পাই না), ভাই না বোন, আর জন্মতারিখ।','عند إنشاء الحساب: الاسم والبريد وكلمة المرور (محفوظة مشفّرة ولا نراها) والجنس وتاريخ الميلاد.','For an account: name, email, password (stored encrypted; we cannot see it), brother or sister, and date of birth.'],
    ['ভর্তির সময়: হোয়াটসঅ্যাপ নম্বর, দেশ, আর বই পাঠাতে হলে ঠিকানা।','عند التسجيل: رقم واتساب والبلد، والعنوان إن طلبت كتابًا مطبوعًا.','When you enrol: WhatsApp number, country, and your address if we post you a book.'],
    ['ফি দিলে: কোন পদ্ধতিতে দিলেন, কোন নম্বর থেকে, আর ট্রানজেকশন আইডি। কার্ডের নম্বর আমরা কখনো রাখি না।','عند الدفع: طريقة الدفع والرقم المرسل ورقم العملية. لا نحفظ أرقام البطاقات أبدًا.','When you pay: the method, the sending number and the transaction ID. We never keep card numbers.'],
    ['পড়াশোনার সময়: কোন ক্লাসে এলেন, বাড়ির কাজ, পরীক্ষার নম্বর আর সার্টিফিকেট।','أثناء الدراسة: الحضور والواجبات ونتائج الاختبارات والشهادات.','While you study: attendance, homework, quiz results and certificates.'] ]],
  [['কেন রাখি','لماذا نستخدمها','Why we use it'], [
    ['ক্লাসে যোগ দেওয়া, রুটিন, রেকর্ডিং আর সার্টিফিকেট দেওয়ার জন্য।','لإدخالك الدروس وإرسال الجدول والتسجيلات والشهادات.','To give you your classes, timetable, recordings and certificates.'],
    ['ভাইদের ও বোনদের আলাদা ক্লাসে রাখার জন্য, আর বয়স অনুযায়ী সঠিক কোর্স দেখানোর জন্য।','لوضع الإخوة والأخوات في دروس منفصلة ولعرض ما يناسب العمر.','To keep brothers\' and sisters\' classes separate, and to show courses that fit your age.'],
    ['ক্লাস বাদ গেলে বা ফি বাকি থাকলে আপনাকে মনে করিয়ে দেওয়ার জন্য।','لتذكيرك إذا فاتتك الدروس أو بقيت رسوم.','To remind you if you miss classes or a fee is still due.'] ]],
  [['কারা দেখতে পায়','من يطّلع عليها','Who can see it'], [
    ['শুধু আপনার শিক্ষক আর DOA-র দায়িত্বপ্রাপ্ত কর্মীরা, যতটুকু কাজের জন্য দরকার।','معلّمك وموظفو الأكاديمية المكلّفون فقط، وبقدر الحاجة.','Only your teacher and DOA staff who need it for their work.'],
    ['আমরা কারও কাছে আপনার তথ্য বিক্রি করি না, বিজ্ঞাপনের জন্যও দিই না।','لا نبيع بياناتك ولا نعطيها لأي جهة إعلانية.','We never sell your data or give it to advertisers.'],
    ['তথ্য সুরক্ষিত সার্ভারে (Supabase, সিঙ্গাপুর) রাখা হয়। ইমেইল পাঠাতে একটা ইমেইল সার্ভিস ব্যবহার হয়।','تُحفظ البيانات على خوادم آمنة (Supabase، سنغافورة)، ونستخدم خدمة بريد لإرسال الرسائل.','Data is kept on secure servers (Supabase, Singapore). An email service is used to send account emails.'] ]],
  [['শিশুদের তথ্য','بيانات الأطفال','Children'], [
    ['১৩ বছরের কম বয়সী শিশুর অ্যাকাউন্ট ও ভর্তি অভিভাবক নিজে করবেন। শিশুর তথ্য শুধু তার ক্লাসের কাজেই ব্যবহার হয়।','يسجّل وليّ الأمر للأطفال دون ١٣ سنة، ولا تُستخدم بياناتهم إلا لدروسهم.','A parent signs up and enrols children under 13. A child\'s data is used only for their classes.'] ]],
  [['এই ডিভাইসে যা থাকে','ما يُحفظ على جهازك','On your device'], [
    ['ভাষা, রং, কার্ট আর লগইন মনে রাখতে সাইট আপনার ফোন বা কম্পিউটারে কিছু তথ্য রাখে। বিজ্ঞাপনের কোনো ট্র্যাকার নেই।','يحفظ الموقع اللغة والمظهر والسلة وتسجيل الدخول على جهازك، ولا توجد أدوات تتبّع إعلانية.','The site keeps your language, theme, cart and login on your device. There are no advertising trackers.'] ]],
  [['আপনার অধিকার','حقوقك','Your rights'], [
    ['আপনি নিজের তথ্য দেখতে, ঠিক করতে বা পুরো অ্যাকাউন্ট মুছে ফেলতে বলতে পারেন। আমরা ৩০ দিনের মধ্যে কাজটা করব।','يمكنك طلب الاطلاع على بياناتك أو تصحيحها أو حذف حسابك، وننفّذ ذلك خلال ٣٠ يومًا.','You can ask to see or correct your data, or to delete your account. We will do it within 30 days.'],
    ['হিসাবের জন্য ফি দেওয়ার রেকর্ড আইন অনুযায়ী কিছুদিন রাখতে হতে পারে।','قد نحتاج إلى حفظ سجلات الدفع مدة يحددها القانون.','Payment records may need to be kept for a period the law requires.'] ]]
]);

P.terms = () => policy('terms', 'الشروط',
  ['DOA-র কোর্স আর সাইট ব্যবহারের নিয়ম।','شروط استخدام الموقع والدورات.','The rules for using the site and our courses.'], [
  [['অ্যাকাউন্ট','الحساب','Your account'], [
    ['নিজের সঠিক নাম আর তথ্য দিয়ে অ্যাকাউন্ট খুলুন। একজনের অ্যাকাউন্ট আরেকজন ব্যবহার করবেন না।','سجّل باسمك وبياناتك الصحيحة، ولا يستخدم حسابك غيرك.','Sign up with your real name and details. One account is for one person.'],
    ['পাসওয়ার্ড গোপন রাখুন। অ্যাকাউন্টে অচেনা কিছু দেখলে সাথে সাথে আমাদের জানান।','احفظ كلمة المرور سرًّا، وأخبرنا فورًا إن لاحظت شيئًا غريبًا.','Keep your password private and tell us at once if something looks wrong.'] ]],
  [['ক্লাস ও আদব','الدروس والآداب','Classes and conduct'], [
    ['ভাই ও বোনদের ক্লাস আলাদা। ক্লাসে ইসলামী আদব আর সম্মান বজায় রাখতে হবে।','دروس الإخوة منفصلة عن دروس الأخوات، ويُلتزم فيها بالآداب الإسلامية والاحترام.','Brothers\' and sisters\' classes are separate. Islamic manners and respect are expected in class.'],
    ['ক্লাসের লিংক, রেকর্ডিং, নোট আর বই শুধু নিজের পড়ার জন্য। অন্য কাউকে দেওয়া বা অনলাইনে ছড়ানো যাবে না।','روابط الدروس والتسجيلات والمذكرات والكتب لاستخدامك الشخصي فقط، ولا يجوز نشرها.','Class links, recordings, notes and books are for your own study only. Please do not share or post them.'],
    ['বারবার আদব ভাঙলে DOA ছাত্রকে ক্লাস থেকে সরিয়ে দিতে পারে।','يجوز للأكاديمية إيقاف من يخالف الآداب مرارًا.','DOA may remove a student who repeatedly breaks these rules.'] ]],
  [['সময়সূচি','الجدول','Timetable'], [
    ['দরকার হলে DOA ক্লাসের সময় বা শিক্ষক বদলাতে পারে। বদলের খবর আগেই হোয়াটসঅ্যাপ বা ইমেইলে জানানো হবে।','قد تغيّر الأكاديمية موعد الدرس أو المعلّم عند الحاجة، مع إبلاغك مسبقًا.','DOA may change a class time or teacher when needed, and will tell you in advance by WhatsApp or email.'],
    ['কোনো ক্লাস বাতিল হলে তার রেকর্ডিং বা বদলি ক্লাস দেওয়া হবে।','إذا أُلغي درس نعوّضه بتسجيل أو درس بديل.','If a class is cancelled, you get a recording or a make-up class.'] ]],
  [['ফি','الرسوم','Fees'], [
    ['কোর্সের পাতায় যে দাম দেখানো আছে, ভর্তির দিনে সেটাই প্রযোজ্য।','السعر المعروض في صفحة الدورة يوم التسجيل هو المعتمد.','The price on the course page on the day you enrol is the price you pay.'],
    ['দুই কিস্তিতে দিলে দ্বিতীয় কিস্তি সময়মতো না দিলে ক্লাস সাময়িক বন্ধ থাকতে পারে।','عند الدفع على قسطين قد يتوقف الحضور إذا تأخر القسط الثاني.','If you pay in two parts and the second part is late, your classes may pause until it is paid.'],
    ['টাকা ফেরতের নিয়ম আলাদা পাতায় দেওয়া আছে।','سياسة الاسترداد في صفحة مستقلة.','Refunds follow the refund policy page.'] ]],
  [['সার্টিফিকেট','الشهادات','Certificates'], [
    ['কোর্সের পরীক্ষায় পাস করলে আর উপস্থিতির শর্ত পূরণ করলে সার্টিফিকেট দেওয়া হয়। প্রতিটি সার্টিফিকেট সাইটে যাচাই করা যায়।','تُمنح الشهادة بعد النجاح في الاختبار واستيفاء شرط الحضور، ويمكن التحقق منها في الموقع.','A certificate is given after you pass the course exam and meet the attendance rule. Every certificate can be checked on this site.'] ]]
]);

P.refund = () => policy('refund', 'الاسترداد',
  ['কখন আর কীভাবে ফি ফেরত পাবেন।','متى وكيف تُسترد الرسوم.','When and how you can get your fee back.'], [
  [['লাইভ কোর্স','الدورات المباشرة','Live courses'], [
    ['প্রথম ক্লাসের আগে বাতিল করলে পুরো ফি ফেরত।','الإلغاء قبل الدرس الأول: استرداد كامل.','Cancel before the first class: full refund.'],
    ['প্রথম ২টা ক্লাসের মধ্যে বাতিল করলে ফি-র ৮০% ফেরত।','الإلغاء خلال أول درسين: استرداد ٨٠٪ من الرسوم.','Cancel within the first 2 classes: 80% of the fee back.'],
    ['এর পরে টাকা ফেরত হয় না, তবে একবার পরের ব্যাচে বিনা খরচে চলে যেতে পারবেন।','بعد ذلك لا يُسترد المبلغ، لكن يمكنك الانتقال إلى الدفعة التالية مرة واحدة مجانًا.','After that there is no refund, but you can move to the next batch once at no cost.'] ]],
  [['রেকর্ডেড কোর্স','الدورات المسجّلة','Recorded courses'], [
    ['কেনার ৩ দিনের মধ্যে আর ২০%-এর কম দেখা হলে পুরো ফি ফেরত।','خلال ٣ أيام من الشراء ومع مشاهدة أقل من ٢٠٪: استرداد كامل.','Within 3 days of buying, and with less than 20% watched: full refund.'] ]],
  [['বই','الكتب','Books'], [
    ['ইবুক ডাউনলোড হয়ে গেলে ফেরত হয় না, তবে ফাইল নষ্ট হলে নতুন ফাইল দেওয়া হবে।','لا يُسترد الكتاب الإلكتروني بعد تنزيله، ونرسل ملفًا جديدًا إن كان تالفًا.','E-books cannot be refunded once downloaded; we send a new file if yours is broken.'],
    ['ছাপা বই ছেঁড়া বা ভুল এলে ৭ দিনের মধ্যে জানালে বদলে দেওয়া হবে।','الكتاب المطبوع التالف أو الخاطئ يُستبدل إذا أبلغتنا خلال ٧ أيام.','A damaged or wrong printed book is replaced if you tell us within 7 days.'] ]],
  [['দান','التبرعات','Donations'], [
    ['দান সাধারণত ফেরত হয় না। ভুল করে বেশি বা দুবার দিলে ৭ দিনের মধ্যে জানালে ফেরত দেওয়া হবে।','التبرعات لا تُسترد عادة، إلا إذا دفعت خطأً أو مرتين وأبلغتنا خلال ٧ أيام.','Donations are not usually refunded, except a mistaken or double payment reported within 7 days.'] ]],
  [['কীভাবে চাইবেন','كيف تطلب الاسترداد','How to ask'], [
    ['হোয়াটসঅ্যাপ বা ইমেইলে আপনার রসিদ নম্বর আর ট্রানজেকশন আইডি দিয়ে লিখুন।','راسلنا عبر واتساب أو البريد مع رقم الإيصال ورقم العملية.','Write to us on WhatsApp or email with your receipt number and transaction ID.'],
    ['যে পদ্ধতিতে দিয়েছিলেন (বিকাশ, নগদ, কার্ড বা PayPal), সেভাবেই ৭ কর্মদিবসের মধ্যে টাকা ফেরত যাবে।','نعيد المبلغ بالطريقة نفسها (بكاش، نقد، بطاقة أو PayPal) خلال ٧ أيام عمل.','The money goes back the same way you paid (bKash, Nagad, card or PayPal) within 7 working days.'] ]]
]);

/* ---------- reviews ---------- */
function stars(n){ return `<span class="rv-stars" aria-label="${num(n)}/5">${[1,2,3,4,5].map(i=>`<svg viewBox="0 0 24 24" class="${i<=n?'on':''}"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9Z"/></svg>`).join('')}</span>`; }
function reviewCard(r){
  const c = A.course(r.c);
  return `<figure class="rv"><div class="rv-top">${stars(r.stars||5)}${r.sample?`<span class="rv-tag">${T(['নমুনা','مثال','Sample'])}</span>`:''}</div>
    <blockquote>${T(r.txt)}</blockquote>
    <figcaption><span class="ava" style="--pc:${esc(r.pc||'#94815F')}">${esc(r.ini||'')}</span><span><b>${T(r.name)}</b><small>${c?esc(tx(c.t)):''}${r.from?' · '+T(r.from):''}</small></span></figcaption></figure>`;
}
/* home section, and the reviews for one course */
A.reviewsSection = (courseId) => {
  const list = (D.REVIEWS||[]).filter(r => !r.hidden && (!courseId || r.c===courseId));
  if(!list.length) return '';
  const sample = list.some(r=>r.sample);
  return `<section class="band${courseId?' paper':''}"><div class="wrap">
    <div class="sec-head"><div><h2>${T(['শিক্ষার্থীরা যা বলছেন','ماذا يقول طلابنا','What our students say'])}</h2>${courseId?'':`<p class="lead">${T(['আগের ব্যাচের শিক্ষার্থীদের অভিজ্ঞতা।','تجارب طلاب الدفعات السابقة.','From students in earlier batches.'])}</p>`}</div></div>
    <div class="rv-grid">${list.slice(0, courseId?3:6).map(reviewCard).join('')}</div>
    ${sample?`<p class="sample">${T(['এগুলো নমুনা মতামত। শিক্ষার্থীদের আসল মতামত DOA Course Manager থেকে এখানে বসবে।','هذه آراء تجريبية، وستظهر آراء الطلاب الحقيقية من مدير الدورات.','These are sample reviews. Real student reviews will come here from DOA Course Manager.'])}</p>`:''}
  </div></section>`;
};

/* ---------- Arabic level test ---------- */
const QS = [
  {lv:1, q:['এই হরফটির নাম কী?','ما اسم هذا الحرف؟','What is this letter called?'], big:'ج', o:['جيم','حاء','خاء','دال'], a:0},
  {lv:1, q:['«كِتَابٌ» শব্দের অর্থ কী?','ما معنى «كِتَابٌ»؟','What does «كِتَابٌ» mean?'], o:[['বই','كتاب','book'],['কলম','قلم','pen'],['ঘর','بيت','house'],['দরজা','باب','door']], a:0},
  {lv:1, q:['কোন শব্দটি স্ত্রীলিঙ্গ?','أيّ الكلمات مؤنثة؟','Which word is feminine?'], o:['مَدْرَسَةٌ','قَلَمٌ','بَيْتٌ','بَابٌ'], a:0},
  {lv:2, q:['«كِتَابٌ»-এর বহুবচন কোনটি?','ما جمع «كِتَابٌ»؟','What is the plural of «كِتَابٌ»?'], o:['كُتُبٌ','كِتَابَانِ','كَاتِبُونَ','مَكْتَبٌ'], a:0},
  {lv:2, q:['খালি জায়গা পূরণ করুন:','أكمل الفراغ:','Fill the gap:'], big:'الطَّالِبُ ……', o:['مُجْتَهِدٌ','مُجْتَهِدًا','مُجْتَهِدٍ','مُجْتَهِدِينَ'], a:0},
  {lv:2, q:['«يَكْتُبُ»-এর অতীত কাল (সে লিখেছে) কোনটি?','ما الماضي من «يَكْتُبُ»؟','Which is the past tense of «يَكْتُبُ» (he wrote)?'], o:['كَتَبَ','اُكْتُبْ','كَاتِبٌ','مَكْتُوبٌ'], a:0},
  {lv:3, q:['নিচের বাক্যে «المسجدِ» কেন মাজরূর?','لماذا جُرّت «المسجدِ» في الجملة؟','Why is «المسجدِ» in the genitive in this sentence?'], big:'ذَهَبَ مُحَمَّدٌ إِلَى الْمَسْجِدِ', o:['بحرف الجر','بالإضافة','لأنه مفعول به','لأنه فاعل'], a:0},
  {lv:3, q:['কোন বাক্যটি সঠিক?','أيّ الجمل صحيحة؟','Which sentence is correct?'], o:['إِنَّ اللهَ غَفُورٌ رَحِيمٌ','إِنَّ اللهُ غَفُورٌ رَحِيمٌ','إِنَّ اللهِ غَفُورٌ رَحِيمٌ','إِنَّ اللهَ غَفُورًا رَحِيمًا'], a:0},
  {lv:3, q:['«قَرَأْتُ الْكِتَابَ» বাক্যে «الكتابَ»-এর ই\'রাব কী?','ما إعراب «الكتابَ» في «قَرَأْتُ الْكِتَابَ»؟','What is the i\'rab of «الكتابَ» in «قَرَأْتُ الْكِتَابَ»?'], o:['مفعول به منصوب','فاعل مرفوع','مبتدأ مرفوع','مضاف إليه مجرور'], a:0},
  {lv:4, q:['«رَأَيْتُ أَسَدًا يَخْطُبُ» বাক্যে কোন অলংকার আছে?','ما البلاغة في «رَأَيْتُ أَسَدًا يَخْطُبُ»؟','Which figure of speech is in «رَأَيْتُ أَسَدًا يَخْطُبُ»?'], o:['استعارة','تشبيه','كناية','طباق'], a:0},
  {lv:4, q:['কোনটি ইসমে তাফযীল?','أيّها اسم تفضيل؟','Which one is an ism al-tafdil (comparative)?'], o:['أَكْبَرُ','كَبِيرٌ','كَبُرَ','تَكْبِيرٌ'], a:0},
  {lv:4, q:['«لَمْ يَذْهَبْ» বাক্যে ক্রিয়াটি কেন সাকিন (মাজযূম)?','لماذا جُزم الفعل في «لَمْ يَذْهَبْ»؟','Why is the verb jussive in «لَمْ يَذْهَبْ»?'], o:['لأنه مسبوق بـ«لم»','لأنه فعل ماضٍ','لأنه فعل أمر','لأنه مبني للمجهول'], a:0}
];
/* each test opens with the answers in a new order, the same order for the whole test */
const shuffle = n => { const a=[...Array(n).keys()]; for(let i=n-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
let LT = null;   /* {i, ans:[], ord:[[...]]} */
const LEVEL_COURSE = n => 'arabic-level-'+n;
function levelResult(ans){
  /* move up one level for every block of three where at least two are right, stopping at the first block that is not */
  let lv = 1;
  for(const b of [1,2,3]){ const ok = QS.filter((q,i)=>q.lv===b && ans[i]===q.a).length; if(ok>=2) lv = b+1; else break; }
  return Math.min(lv,4);
}
P.placement = () => {
  const head = A.ph(t('placement'), tx(['১২টা ছোট প্রশ্ন, ৫ মিনিট। শেষে জানবেন কোন লেভেল থেকে শুরু করা ভালো।','١٢ سؤالًا قصيرًا في ٥ دقائق، وتعرف في النهاية المستوى المناسب لك.','12 short questions, about 5 minutes. At the end you will see which level to start from.']), 'المستوى', [['program-arabic',tx(A.prog('arabic').short)],[null,t('placement')]]);
  return { title:t('placement'), nav:'programs', h: head + `<section class="band"><div class="wrap" style="max-width:760px"><div class="card lt" id="lt"></div>
    <p class="small muted" style="margin-block-start:14px">${T(['এই পরীক্ষা শুধু পরামর্শের জন্য, নম্বর কোথাও জমা হয় না। নিশ্চিত না হলে শিক্ষকের সাথে কথা বলুন।','الاختبار للإرشاد فقط ولا تُحفظ نتيجته. إن لم تكن متأكدًا فتحدّث مع المعلّم.','The test is only a guide; your score is not saved anywhere. If you are unsure, talk to a teacher.'])}</p></div></section>`,
  on(m){
    const box = m.querySelector('#lt');
    const draw = () => {
      if(!LT){
        box.innerHTML = `<h2 style="margin:0">${T(['শুরু করার আগে','قبل أن تبدأ','Before you start'])}</h2>
          <ul class="lt-list"><li>${T(['প্রশ্ন সহজ থেকে কঠিনের দিকে যায়।','الأسئلة تبدأ سهلة ثم تصعب.','Questions go from easy to hard.'])}</li><li>${T(['উত্তর না জানলে "জানি না" চাপুন, আন্দাজ করবেন না।','إن لم تعرف الجواب فاختر «لا أعرف» ولا تخمّن.','If you do not know, tap "I don\'t know" instead of guessing.'])}</li></ul>
          <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn gold" type="button" data-lt="go">${T(['পরীক্ষা শুরু করুন','ابدأ الاختبار','Start the test'])}</button>
          <a class="btn ghost" href="#course-${LEVEL_COURSE(1)}">${T(['আমি একদম নতুন: লেভেল-১','أنا مبتدئ تمامًا: المستوى ١','I am a complete beginner: Level 1'])}</a></div>`;
        return;
      }
      if(LT.i >= QS.length){
        const lv = levelResult(LT.ans), c = A.course(LEVEL_COURSE(lv)), right = LT.ans.filter((x,i)=>x===QS[i].a).length;
        box.innerHTML = `<div class="lt-res"><span class="pill-soft">${T(['ফলাফল','النتيجة','Your result'])}</span>
          <h2>${T(['আপনার জন্য ভালো হবে','ننصحك بالبدء من','We suggest you start at'])} <span class="lt-lv">${esc(tx(['লেভেল-','المستوى ','Level ']))+num(lv)}</span></h2>
          <p class="muted">${T(['সঠিক উত্তর','إجابات صحيحة','Correct answers'])}: <b>${num(right)}/${num(QS.length)}</b></p>
          <div class="lt-bars">${[1,2,3,4].map(b=>{ const ok=QS.filter((q,i)=>q.lv===b&&LT.ans[i]===q.a).length; return `<div><span>${esc(tx(['লেভেল-','المستوى ','Level ']))+num(b)}</span><i style="--w:${ok/3*100}%"></i><b>${num(ok)}/${num(3)}</b></div>`; }).join('')}</div>
          ${c?`<div class="lt-course">${A.courseCard(c)}</div>`:''}
          <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center">${c?`<a class="btn gold" href="#checkout-${c.id}">${t('enroll')}</a>`:''}<a class="btn ghost" href="${A.waLink(tx(['আসসালামু আলাইকুম, লেভেল টেস্টে আমার ফল লেভেল-','السلام عليكم، نتيجتي في اختبار المستوى: المستوى ','Assalamu alaikum, my level test result is Level '])+num(lv))}" target="_blank" rel="noopener">${I.wa}${T(['শিক্ষকের সাথে কথা বলুন','تحدّث مع المعلّم','Talk to a teacher'])}</a><button class="btn ghost" type="button" data-lt="again">${T(['আবার দিন','أعد الاختبار','Take it again'])}</button></div></div>`;
        return;
      }
      const q = QS[LT.i], ord = LT.ord[LT.i];
      const opt = o => Array.isArray(o) ? `<span>${T(o)}</span>` : `<span class="ar" lang="ar" dir="rtl">${esc(o)}</span>`;
      box.innerHTML = `<div class="lt-top"><span>${T(['প্রশ্ন','السؤال','Question'])} ${num(LT.i+1)}/${num(QS.length)}</span><span class="lt-prog"><i style="--w:${LT.i/QS.length*100}%"></i></span></div>
        <h2 class="lt-q">${T(q.q)}</h2>${q.big?`<p class="lt-big" lang="ar" dir="rtl">${esc(q.big)}</p>`:''}
        <div class="lt-opts" role="group">${ord.map(k=>`<button type="button" class="lt-o" data-a="${k}">${opt(q.o[k])}</button>`).join('')}
          <button type="button" class="lt-o idk" data-a="-1"><span>${T(['জানি না','لا أعرف','I don\'t know'])}</span></button></div>
        ${LT.i?`<button type="button" class="link small" data-lt="back" style="margin-block-start:12px">${T(['আগের প্রশ্ন','السؤال السابق','Previous question'])}</button>`:''}`;
      box.querySelector('.lt-o').focus({preventScroll:true});
    };
    box.addEventListener('click', e => {
      const b = e.target.closest('[data-lt]'), o = e.target.closest('[data-a]');
      if(b){ const k=b.dataset.lt;
        if(k==='go'||k==='again'){ LT={i:0, ans:[], ord:QS.map(q=>shuffle(q.o.length))}; }
        if(k==='back' && LT){ LT.i=Math.max(0,LT.i-1); }
        draw(); return; }
      if(o && LT){ LT.ans[LT.i] = +o.dataset.a; LT.i++; draw(); }
    });
    draw();
  }};
};

/* ---------- the "me" page: signed-out visitors see log in first ---------- */
let showSample = false;
const profile0 = P.profile;
P.profile = arg => {
  if((AU.user && AU.user()) || showSample) return profile0(arg);
  return { title:t('profile'), nav:'profile', h:`<section class="auth"><div class="wrap"><div class="card pf-gate">
    <span class="pf-gi">${I.user}</span>
    <h1>${T(['আপনার DOA পাতা','صفحتك في الأكاديمية','Your DOA page'])}</h1>
    <p class="muted">${T(['লগইন করলে এখানে আপনার কোর্স, ক্লাসের রুটিন, রেকর্ডিং, জেমস আর সার্টিফিকেট দেখবেন।','بعد الدخول ترى هنا دوراتك وجدول الدروس والتسجيلات والنقاط والشهادات.','Log in to see your courses, class timetable, recordings, gems and certificates here.'])}</p>
    <div class="pf-ga"><a class="btn block" href="#login" data-tab-in>${t('login')}</a><a class="btn gold block" href="#login" data-tab-new>${t('l_new')}</a></div>
    <button type="button" class="link small" id="pfSample">${T(['নমুনা প্রোফাইল দেখুন','اعرض ملفًا تجريبيًا','See a sample profile'])}</button>
  </div></div></section>`,
  on(m){
    m.querySelector('#pfSample').addEventListener('click', () => { showSample = true; A.render(); });
    m.querySelector('[data-tab-new]').addEventListener('click', () => { try{ A.setLoginTab && A.setLoginTab('new'); }catch(_){} });
    m.querySelector('[data-tab-in]').addEventListener('click', () => { try{ A.setLoginTab && A.setLoginTab('in'); }catch(_){} });
  }};
};
/* the "see the sample" button on the login page opens the sample profile */
document.addEventListener('click', e => { if(e.target.closest('.auth a[href="#profile"]')) showSample = true; }, true);
})();
