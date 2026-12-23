/* Department plan pages: Publishing, Writing, Media (#dept-publishing, #dept-writing, #dept-media).
   These departments are planned, not running yet. The plan text is a draft for Ismail to review. */
(() => {
const A = APP, {I,t,tx,esc} = A;
const P = window.PAGE;
const L = a => esc(tx(a));

const UI = {
  planned:['পরিকল্পনা পর্যায়ে, খুব শিগগিরই শুরু হবে ইন শা আল্লাহ','قيد التخطيط، ويبدأ قريبًا إن شاء الله','In planning, starting soon in sha Allah'],
  aim:['লক্ষ্য','الهدف','Our aim'],
  areas:['কাজের ক্ষেত্র','مجالات العمل','What the department will do'],
  process:['কাজ যেভাবে এগোবে','مراحل العمل','How the work moves'],
  phases:['ধাপে ধাপে পরিকল্পনা','الخطة على مراحل','The plan, step by step'],
  ph:[['প্রথম ধাপ','المرحلة الأولى','Stage 1'],['দ্বিতীয় ধাপ','المرحلة الثانية','Stage 2'],['তৃতীয় ধাপ','المرحلة الثالثة','Stage 3']],
  stds:['আমাদের মানদণ্ড','معاييرنا','Our standards'],
  join:['এই বিভাগে কাজ করতে চান?','هل تريد العمل في هذا القسم؟','Want to work with this department?'],
  joinp:['আমরা এমন মানুষ খুঁজছি যারা এই কাজগুলো আল্লাহর সন্তুষ্টির জন্য যত্ন নিয়ে করতে চান:','نبحث عمّن يريد أداء هذه الأعمال بإتقانٍ ابتغاءَ مرضاة الله:','We are looking for people who want to do this work with care, for the sake of Allah:'],
  joinbtn:['হোয়াটসঅ্যাপে জানান','أخبرنا عبر واتساب','Tell us on WhatsApp'],
  others:['অন্য বিভাগগুলো','الأقسام الأخرى','The other departments'],
  depts:['বিভাগসমূহ','الأقسام','Departments']
};

const DEPTS = [
 { id:'publishing', pc:'#6E5431', glyph:'النشر',
   name:['প্রকাশনা বিভাগ','قسم النشر','Publishing Department'],
   lead:['পাঠ্যবই, শিশুদের বই আর মূল্যবান গ্রন্থ, ছাপা ও ডিজিটাল রূপে','كتب المقررات وكتب الأطفال والكتب النافعة، مطبوعةً ورقميةً','Course books, children\'s books and works of lasting value, in print and digital form'],
   aim:['আদ-দিরাসাহর পাঠ্যক্রমের বই, শিশুদের বই আর নির্বাচিত মূল্যবান গ্রন্থ যত্ন করে সম্পাদনা ও প্রকাশ করা, এবং ছাপা ও ডিজিটাল দুই রূপেই শিক্ষার্থী ও পাঠকের হাতে পৌঁছে দেওয়া।',
        'إصدار كتب مناهج الدراسة وكتب الأطفال ومختاراتٍ من الكتب النافعة بتحريرٍ متقن، وإيصالها إلى الطلاب والقرّاء مطبوعةً ورقميةً.',
        'To edit and publish Ad-Dirasah\'s course books, children\'s books and selected works of lasting value with care, and to put them in the hands of students and readers, in print and in digital form.'],
   areas:[
     [['পাঠ্যবই ও ওয়ার্কবুক','كتب المقرّرات وكراسات التدريب','Textbooks and workbooks'],['প্রতিটি কোর্স ও লেভেলের জন্য নিজস্ব পাঠ্যবই, অনুশীলন খাতা আর শিক্ষক-নির্দেশিকা।','كتابٌ وكراسة تدريبٍ ودليلٌ للمعلّم لكل دورةٍ ومستوى.','A textbook, a practice workbook and a teacher\'s guide for every course and level.']],
     [['শিশুদের বই','كتب الأطفال','Children\'s books'],['কিডসল্যান্ডের জন্য ছবিসহ আলিফ-বা, দোয়া, আদব আর নবীদের গল্পের বই।','كتبٌ مصوّرة لكيدزلاند في الحروف والأدعية والآداب وقصص الأنبياء.','Illustrated Kidsland books on the alphabet, duas, manners and the stories of the prophets.']],
     [['ই-বুক ও PDF','الكتب الإلكترونية','E-books and PDFs'],['প্রতিটি বইয়ের ডিজিটাল সংস্করণ, ওয়েবসাইট আর অ্যাপে পড়ার মতো করে।','نسخةٌ رقمية من كل كتاب تُقرأ في الموقع والتطبيق.','A digital edition of every book, ready to read on the website and the app.']],
     [['অনুবাদ','الترجمة','Translation'],['নির্ভরযোগ্য আরবি গ্রন্থের প্রাঞ্জল বাংলা অনুবাদ, প্রয়োজনে ইংরেজিতেও।','ترجمةٌ بنغالية واضحة لكتبٍ عربية موثوقة، وبالإنجليزية عند الحاجة.','Clear Bangla translations of trusted Arabic works, and English ones where needed.']],
     [['মূলগ্রন্থের শিক্ষার্থী সংস্করণ','طبعات المتون للطلاب','Student editions of classic texts'],['ছোট মতন ও প্রাথমিক গ্রন্থ, হরকত আর টীকাসহ সহজ করে।','متونٌ قصيرة وكتبٌ تمهيدية مشكولة ومعلّقٌ عليها بيسر.','Short classical texts and first books, with vowel marks and notes, made easy to study.']],
     [['বিতরণ','التوزيع','Distribution'],['ওয়েবসাইটের বইঘর থেকে দেশে ও প্রবাসে পাঠকের কাছে বই পৌঁছানো।','إيصال الكتب إلى القرّاء داخل البلاد وخارجها عبر متجر الموقع.','Getting books to readers at home and abroad through the website\'s bookshop.']]
   ],
   process:[['পাণ্ডুলিপি গ্রহণ','استلام المخطوطة','Manuscript'],['আলেমদের যাচাই','المراجعة العلمية','Scholarly review'],['সম্পাদনা ও প্রুফ','التحرير والتدقيق','Editing and proofs'],['ডিজাইন ও অঙ্গসজ্জা','التصميم والإخراج','Design and layout'],['ছাপা ও ই-বুক','الطباعة والنسخة الرقمية','Print and e-book'],['পাঠকের হাতে','إلى القارئ','To the reader']],
   phases:[
     ['চালু কোর্সগুলোর পাঠ্যবই ও ওয়ার্কবুক, PDF ও ই-বুক আকারে।','كتب الدورات القائمة وكراساتها بصيغة PDF وكتبٍ إلكترونية.','Textbooks and workbooks for the running courses, as PDFs and e-books.'],
     ['ছাপা বই, শিশুদের বইয়ের সিরিজ, আর ওয়েবসাইটের বইঘর থেকে অর্ডার।','الكتب المطبوعة، وسلسلة كتب الأطفال، والطلب من متجر الموقع.','Printed books, a children\'s book series, and ordering from the website\'s bookshop.'],
     ['অনুবাদ আর মূলগ্রন্থের শিক্ষার্থী সংস্করণ, অন্য প্রকাশকের সাথে যৌথ প্রকাশনা।','الترجمات وطبعات المتون للطلاب، والنشر المشترك مع دورٍ أخرى.','Translations and student editions of classic texts, and joint publishing with other publishers.']
   ],
   stds:[
     ['প্রতিটি বই অন্তত একজন আলেম যাচাই করবেন।','يراجع كلَّ كتابٍ عالمٌ واحدٌ على الأقل.','At least one scholar reviews every book.'],
     ['প্রতিটি আয়াত, হাদীস ও উদ্ধৃতির সূত্র দেওয়া থাকবে।','يُذكر مصدر كل آيةٍ وحديثٍ ونقل.','Every ayah, hadith and quotation carries its source.'],
     ['ভাষা হবে সহজ, শুদ্ধ আর বয়স অনুযায়ী।','لغةٌ سهلةٌ صحيحة تناسب عمر القارئ.','The language is simple, correct and right for the reader\'s age.'],
     ['দাম থাকবে শিক্ষার্থীর সাধ্যের মধ্যে।','سعرٌ في متناول الطالب.','Prices stay within a student\'s reach.']
   ],
   roles:[['সম্পাদক ও প্রুফরিডার','المحرّرون والمدقّقون','Editors and proofreaders'],['অনুবাদক','المترجمون','Translators'],['বইয়ের ডিজাইনার','مصمّمو الكتب','Book designers'],['ইলাস্ট্রেটর','الرسّامون','Illustrators']]
 },
 { id:'writing', pc:'#1F4470', glyph:'التأليف',
   name:['রচনা বিভাগ','قسم التأليف','Writing Department'],
   lead:['দলিলভিত্তিক গবেষণা আর যত্নের লেখা, সব কোর্স, বই ও মিডিয়ার জন্য','بحثٌ موثّق وكتابةٌ متقنة لجميع الدورات والكتب والإعلام','Well-sourced research and careful writing for every course, book and video'],
   aim:['দলিলভিত্তিক গবেষণা আর যত্নশীল লেখার মাধ্যমে আদ-দিরাসাহর সব কোর্স, বই আর মিডিয়ার জন্য বিশুদ্ধ ও যুগোপযোগী লেখা তৈরি করা, এবং নতুন প্রজন্মের লেখক গড়ে তোলা।',
        'إعداد محتوى علميٍّ أصيلٍ ومعاصر لجميع دورات الدراسة وكتبها وإعلامها من خلال البحث الموثّق والكتابة المتقنة، وإعداد جيلٍ جديدٍ من الكُتّاب.',
        'To produce sound, timely writing for all of Ad-Dirasah\'s courses, books and media through well-sourced research and careful writing, and to raise a new generation of writers.'],
   areas:[
     [['পাঠ্যক্রম ও পাঠ পরিকল্পনা','المناهج وخطط الدروس','Curriculum and lesson plans'],['প্রতিটি কোর্সের সিলেবাস, পাঠ-নোট, কুইজ আর অ্যাসাইনমেন্ট।','منهج كل دورةٍ ومذكّرات دروسها واختباراتها وواجباتها.','The syllabus, lesson notes, quizzes and assignments for every course.']],
     [['বইয়ের পাণ্ডুলিপি','تأليف الكتب','Book manuscripts'],['প্রকাশনা বিভাগের জন্য নতুন বই লেখা।','كتابة كتبٍ جديدة لقسم النشر.','Writing new books for the Publishing Department.']],
     [['প্রবন্ধ ও গবেষণা','المقالات والبحوث','Articles and research'],['আরবি ভাষা, কুরআন, হাদীস আর ইসলামী চিন্তা নিয়ে দলিলভিত্তিক লেখা।','كتاباتٌ موثّقة في العربية والقرآن والحديث والفكر الإسلامي.','Well-sourced writing on Arabic, the Qur\'an, hadith and Islamic thought.']],
     [['সমকালীন প্রশ্ন','قضايا معاصرة','Questions of our time'],['তরুণদের মনে আসা প্রশ্ন আর আধুনিক চিন্তার চ্যালেঞ্জ নিয়ে সহজ ভাষায় লেখা।','كتابةٌ ميسّرة عن أسئلة الشباب وتحدّيات الأفكار الحديثة.','Plain writing on young people\'s questions and the challenges of modern ideas.']],
     [['মিডিয়ার স্ক্রিপ্ট','النصوص الإعلامية','Media scripts'],['মিডিয়া বিভাগের ভিডিও, পডকাস্ট আর পোস্টের লেখা।','نصوص المرئيات والبودكاست والمنشورات لقسم الإعلام.','The words for the Media Department\'s videos, podcasts and posts.']],
     [['লেখক তৈরি','إعداد الكُتّاب','Training writers'],['শিক্ষার্থীদের জন্য লেখালেখির কর্মশালা আর তত্ত্বাবধান।','ورش كتابةٍ وإشرافٌ للطلاب.','Writing workshops and mentoring for students.']]
   ],
   process:[['বিষয় নির্বাচন','اختيار الموضوع','Choose the topic'],['সূত্রসহ গবেষণা','البحث بالمصادر','Research with sources'],['খসড়া','المسوّدة','Draft'],['আলেমদের নিরীক্ষা','المراجعة العلمية','Scholarly review'],['সম্পাদনা','التحرير','Edit'],['প্রকাশনা বা মিডিয়ায়','إلى النشر أو الإعلام','To Publishing or Media']],
   phases:[
     ['চালু কোর্সগুলোর সিলেবাস, পাঠ-নোট আর কুইজ গুছিয়ে লেখা।','إعداد مناهج الدورات القائمة ومذكّراتها واختباراتها.','Writing up the syllabus, lesson notes and quizzes for the running courses.'],
     ['ওয়েবসাইটে নিয়মিত প্রবন্ধ, আর প্রকাশনার জন্য প্রথম বইগুলোর পাণ্ডুলিপি।','مقالاتٌ منتظمة في الموقع، ومخطوطات الكتب الأولى للنشر.','Regular articles on the website, and manuscripts of the first books for publishing.'],
     ['শিক্ষার্থীদের লেখালেখি প্রোগ্রাম, গবেষণাপত্র আর লেখা প্রতিযোগিতা।','برنامجٌ للكتابة للطلاب، وأوراقٌ بحثية، ومسابقاتٌ في الكتابة.','A writing program for students, research papers and writing competitions.']
   ],
   stds:[
     ['কুরআন, সুন্নাহ আর সাহাবায়ে কেরামের আসারের আলোকে লেখা।','الكتابة في ضوء القرآن والسنة وآثار الصحابة.','Writing in the light of the Qur\'an, the Sunnah and the reports of the Companions.'],
     ['প্রতিটি দাবির পক্ষে দলিল ও সূত্র।','دليلٌ ومصدرٌ لكل دعوى.','Evidence and a source for every claim.'],
     ['ভিন্নমতের প্রতি ন্যায্যতা ও শ্রদ্ধা।','الإنصاف والأدب مع المخالف.','Fairness and respect toward other views.'],
     ['সহজ, প্রাঞ্জল আর পাঠকের উপযোগী ভাষা।','لغةٌ سهلةٌ واضحة تناسب القارئ.','Simple, clear language that suits the reader.']
   ],
   roles:[['গবেষক','الباحثون','Researchers'],['লেখক','الكُتّاب','Writers'],['অনুবাদক','المترجمون','Translators'],['সম্পাদক','المحرّرون','Editors']]
 },
 { id:'media', pc:'#13524F', glyph:'الإعلام',
   name:['মিডিয়া বিভাগ','قسم الإعلام','Media Department'],
   lead:['ভিডিও, অডিও আর সোশ্যাল মিডিয়ায় জ্ঞান ঘরে ঘরে','العلم في كل بيتٍ عبر المرئيات والصوتيات ووسائل التواصل','Knowledge in every home through video, audio and social media'],
   aim:['ভিডিও, অডিও আর সোশ্যাল মিডিয়ার মাধ্যমে জ্ঞানের আলো ঘরে ঘরে পৌঁছে দেওয়া, আর আদ-দিরাসাহর কাজ মানুষের সামনে সুন্দর ও বিশ্বস্তভাবে তুলে ধরা।',
        'إيصال نور العلم إلى كل بيتٍ عبر المرئيات والصوتيات ووسائل التواصل، وعرض أعمال الدراسة على الناس بصورةٍ جميلةٍ أمينة.',
        'To carry the light of knowledge into every home through video, audio and social media, and to show Ad-Dirasah\'s work to people beautifully and truthfully.'],
   areas:[
     [['ছোট পাঠের ভিডিও','دروسٌ مرئية قصيرة','Short lesson videos'],['এক বিষয়ে কয়েক মিনিটের শিক্ষামূলক ভিডিও।','مقاطع تعليمية لدقائق في موضوعٍ واحد.','A few minutes of teaching on one topic.']],
     [['দারস ও মাজলিস','الدروس والمجالس','Lessons and majlis'],['সাপ্তাহিক ও মাসিক মাজলিসের রেকর্ডিং আর সরাসরি সম্প্রচার।','تسجيل المجالس الأسبوعية والشهرية وبثّها مباشرة.','Recordings and live streams of the weekly and monthly majlis.']],
     [['পডকাস্ট ও অডিও','البودكاست والصوتيات','Podcasts and audio'],['চলার পথে শোনার মতো অডিও পাঠ আর আলোচনা।','دروسٌ وحواراتٌ صوتية تُسمع في الطريق.','Lessons and talks to listen to on the go.']],
     [['দৈনিক পোস্ট ও ডিজাইন','المنشورات اليومية والتصميم','Daily posts and design'],['প্রতিদিনের শিক্ষামূলক পোস্ট: আরবি শব্দ, আয়াত আর হাদীস।','منشوراتٌ تعليمية يومية: كلماتٌ عربية وآياتٌ وأحاديث.','Daily teaching posts: Arabic words, ayat and hadith.']],
     [['শিশুদের ভিডিও','مرئيات الأطفال','Videos for children'],['কিডসল্যান্ডের জন্য আলিফ-বা আর দোয়ার ছোট ভিডিও।','مقاطع قصيرة في الحروف والأدعية لكيدزلاند.','Short alphabet and dua videos for Kidsland.']],
     [['খবর ও ঘোষণা','الأخبار والإعلانات','News and announcements'],['নতুন ব্যাচ, কোর্স আর অনুষ্ঠানের খবর সময়মতো জানানো।','الإعلان في وقته عن الدفعات والدورات والفعاليات الجديدة.','Timely word of new batches, courses and events.']]
   ],
   process:[['রচনা বিভাগের স্ক্রিপ্ট','نصٌّ من قسم التأليف','Script from Writing'],['রেকর্ডিং','التسجيل','Record'],['সম্পাদনা ও ডিজাইন','المونتاج والتصميم','Edit and design'],['আলেমদের নিরীক্ষা','المراجعة العلمية','Scholarly review'],['প্রকাশ','النشر','Publish'],['প্রশ্ন ও মন্তব্যের উত্তর','الرد على الأسئلة والتعليقات','Answer questions and comments']],
   phases:[
     ['নিয়মিত দৈনিক পোস্ট, ছোট পাঠের ভিডিও আর ইউটিউব চ্যানেল গোছানো।','منشوراتٌ يومية منتظمة، ودروسٌ مرئية قصيرة، وتنظيم قناة يوتيوب.','Regular daily posts, short lesson videos and an organised YouTube channel.'],
     ['মাজলিসের সরাসরি সম্প্রচার আর নিয়মিত পডকাস্ট।','البثّ المباشر للمجالس وبودكاست منتظم.','Live streams of the majlis and a regular podcast.'],
     ['শিশুদের ভিডিও সিরিজ, নিজস্ব রেকর্ডিং স্টুডিও আর কয়েক ভাষায় সাবটাইটেল।','سلسلةٌ مرئية للأطفال، واستوديو تسجيلٍ خاص، وترجمةٌ مكتوبة بعدة لغات.','A video series for children, our own recording studio and subtitles in several languages.']
   ],
   stds:[
     ['সব কনটেন্ট ইসলামী শরীয়তের সীমার মধ্যে।','كل المحتوى في حدود الشريعة.','All content stays within the limits of the Shariah.'],
     ['শুধু যাচাই করা, সত্য তথ্য।','معلوماتٌ صحيحةٌ موثّقة فقط.','Only true, checked information.'],
     ['চটকদার বা বাড়িয়ে বলা শিরোনাম নয়।','لا عناوين مثيرة ولا مبالغة.','No clickbait and no exaggeration.'],
     ['প্রত্যেক মানুষের সম্মান রক্ষা।','حفظ كرامة كل إنسان.','Respect for every person\'s dignity.']
   ],
   roles:[['ভিডিও এডিটর','محرّرو الفيديو','Video editors'],['গ্রাফিক ডিজাইনার','المصمّمون','Graphic designers'],['উপস্থাপক ও কণ্ঠশিল্পী','المقدّمون وأصحاب الأصوات','Presenters and voice artists'],['সোশ্যাল মিডিয়া পরিচালনা','إدارة وسائل التواصل','Social media managers']]
 }
];
A.DEPTS = DEPTS;

P.dept = id => {
  const d = DEPTS.find(x=>x.id===id); if(!d) return null;
  const others = DEPTS.filter(x=>x.id!==id);
  const waText = tx(['আসসালামু আলাইকুম, আমি ','السلام عليكم، أريد العمل في ','Assalamu alaikum, I would like to work with the ']) + tx(d.name) + tx(['-এ কাজ করতে চাই।','.','.']);
  return { title: tx(d.name), nav:'about', h: A.ph(tx(d.name), tx(d.lead), d.glyph, [['about',t('about')],[null,tx(d.name)]], d.pc) + `
  <section class="band dp" style="--pc:${d.pc}"><div class="wrap">
    <p class="dp-status"><span class="dp-dot" aria-hidden="true"></span>${L(UI.planned)}</p>
    <div class="dp-aim"><h2>${L(UI.aim)}</h2><p>${L(d.aim)}</p></div>

    <h2 class="dp-h">${L(UI.areas)}</h2>
    <div class="dp-areas">${d.areas.map(([n,x])=>`<article><h3>${L(n)}</h3><p>${L(x)}</p></article>`).join('')}</div>

    <h2 class="dp-h">${L(UI.process)}</h2>
    <ol class="dp-flow">${d.process.map(s=>`<li>${L(s)}</li>`).join('')}</ol>

    <h2 class="dp-h">${L(UI.phases)}</h2>
    <ol class="dp-phases">${d.phases.map((p,i)=>`<li><b>${L(UI.ph[i])}</b><p>${L(p)}</p></li>`).join('')}</ol>

    <div class="dp-two">
      <div><h2 class="dp-h">${L(UI.stds)}</h2><ul class="ticks">${d.stds.map(s=>`<li>${L(s)}</li>`).join('')}</ul></div>
      <div class="dp-join"><h2>${L(UI.join)}</h2><p>${L(UI.joinp)}</p>
        <ul>${d.roles.map(r=>`<li>${L(r)}</li>`).join('')}</ul>
        <div class="dp-act"><a class="btn gold" href="${A.waLink(waText)}" target="_blank" rel="noopener">${I.wa}${L(UI.joinbtn)}</a><a class="btn ghost on-dark" href="#contact">${t('contact')}</a></div></div>
    </div>

    <div class="dp-others"><h2 class="dp-h">${L(UI.others)}</h2>
      <div>${others.map(o=>`<a href="#dept-${o.id}" style="--pc:${o.pc}"><span lang="ar" dir="rtl">${esc(o.glyph)}</span><b>${L(o.name)}</b><small>${L(o.lead)}</small></a>`).join('')}</div></div>
  </div></section>` };
};
})();
