/* Site content. Every text is [Bangla, Arabic, English].
   Teachers, prices, book titles and the sample student are placeholders until DOA sends the real ones. */
window.DOA = (() => {

const PROGRAMS = [
  { id:'arabic', core:['arabic-level-1','arabic-level-2','arabic-level-3','arabic-level-4'], bonus:[], /* core = what joining the program includes; bonus = supporting courses given free with it (sample) */ pc:'#1F4470', word:'العربية', icon:'quill',
    name:['আরবি ভাষা অধ্যয়ন প্রোগ্রাম','برنامج الدراسات العربية','Arabic Studies Program'],
    short:['আরবি','العربية','Arabic'],
    tag:['ডিপ্লোমা','دبلوم','Diploma'],
    blurb:['শূন্য থেকে শুরু করে চার লেভেলে কুরআন ও কিতাব বোঝার মতো আরবি। শেষে ডিপ্লোমা সার্টিফিকেট।','عربيةٌ من الصفر إلى فهم القرآن والكتب، في أربعة مستويات، وتُختم بشهادة دبلوم.','Arabic from zero to reading the Qur\'an and classical books, in four levels that end with a diploma.'],
    subjects:[['নাহু','النحو','Nahw'],['সরফ','الصرف','Sarf'],['শব্দভান্ডার','المفردات','Vocabulary'],['কথোপকথন','المحادثة','Conversation'],['বালাগাহ','البلاغة','Balagha']],
    credential:['ডিপ্লোমা ইন অ্যারাবিক স্টাডিজ','دبلوم الدراسات العربية','Diploma in Arabic Studies'],
    length:['৪ লেভেল, প্রতিটি ৪ মাস','٤ مستويات، كل مستوى ٤ أشهر','4 levels, 4 months each'],
    path:[
      [['লেভেল ১','المستوى ١','Level 1'],['বর্ণ, উচ্চারণ, মৌলিক শব্দ ও বাক্য','الحروف والنطق والمفردات والجمل الأساسية','Letters, sounds, core words and first sentences']],
      [['লেভেল ২','المستوى ٢','Level 2'],['নাহু-সরফের ভিত্তি, পড়া ও লেখা','أساسيات النحو والصرف والقراءة والكتابة','Foundations of nahw and sarf, reading and writing']],
      [['লেভেল ৩','المستوى ٣','Level 3'],['গদ্য পাঠ, ই\'রাব ও কথোপকথন','قراءة النصوص والإعراب والمحادثة','Reading texts, i\'rab and conversation']],
      [['লেভেল ৪','المستوى ٤','Level 4'],['কিতাব পাঠ, বালাগাহ ও অনুবাদ','قراءة الكتب والبلاغة والترجمة','Classical texts, balagha and translation']]
    ]},
  { id:'quran', core:['tajwid-recitation','tafsir-juz-amma','ulum-al-tafsir'], bonus:[], /* core = what joining the program includes; bonus = supporting courses given free with it (sample) */ pc:'#13524F', word:'القرآن', icon:'mushaf',
    name:['কুরআনিক স্টাডিজ প্রোগ্রাম','برنامج الدراسات القرآنية','Quranic Studies Program'],
    short:['কুরআন','القرآن','Qur\'an'],
    tag:['তাফসীর ও উলূম','التفسير والعلوم','Tafsir and sciences'],
    blurb:['তাজবীদ থেকে তাফসীর ও উলূমুত তাফসীর, কুরআন সংক্রান্ত সব কোর্স এক জায়গায়।','من التجويد إلى التفسير وعلوم التفسير، كل دورات القرآن في مكان واحد.','From tajwid to tafsir and the sciences of tafsir: every Qur\'an course in one place.'],
    subjects:[['তাজবীদ','التجويد','Tajwid'],['তাফসীর','التفسير','Tafsir'],['উলূমুত তাফসীর','علوم التفسير','Ulum al-Tafsir'],['হিফজ','الحفظ','Hifz'],['তাদাব্বুর','التدبر','Tadabbur']],
    credential:['প্রতিটি কোর্সে সার্টিফিকেট','شهادة لكل دورة','A certificate for each course'],
    length:['৪ বা ৬ মাসের কোর্স','دورات ٤ أو ٦ أشهر','4 or 6 month courses'],
    path:[
      [['তিলাওয়াত','التلاوة','Recitation'],['সহীহ তিলাওয়াত ও তাজবীদ','التلاوة الصحيحة والتجويد','Correct recitation and tajwid']],
      [['বোঝা','الفهم','Understanding'],['কুরআনিক আরবি ও তাদাব্বুর','العربية القرآنية والتدبر','Qur\'anic Arabic and reflection']],
      [['তাফসীর','التفسير','Tafsir'],['নির্বাচিত সূরার তাফসীর','تفسير سور مختارة','Tafsir of selected surahs']],
      [['উলূম','العلوم','Sciences'],['উলূমুল কুরআন ও উলূমুত তাফসীর','علوم القرآن وعلوم التفسير','Ulum al-Qur\'an and ulum al-tafsir']]
    ]},
  { id:'islamic', core:['aqidah-foundations','fiqh-of-worship','hadith-studies','sirah-nabawiyyah','tafsir-selected'], bonus:[], /* core = what joining the program includes; bonus = supporting courses given free with it (sample) */ pc:'#6E5431', word:'العلم', icon:'lamp',
    name:['ইসলামিক স্টাডিজ প্রোগ্রাম','برنامج الدراسات الإسلامية','Islamic Studies Program'],
    short:['ইসলামিক স্টাডিজ','الدراسات الإسلامية','Islamic Studies'],
    tag:['ফিকহ, হাদীস, আকীদা','فقه، حديث، عقيدة','Fiqh, hadith, aqidah'],
    blurb:['আকীদা, ফিকহ, হাদীস, তাফসীর ও সীরাত, ধাপে ধাপে দ্বীনের মৌলিক জ্ঞান।','العقيدة والفقه والحديث والتفسير والسيرة، علمٌ شرعيٌّ متدرّج.','Aqidah, fiqh, hadith, tafsir and sirah: the core of Islamic knowledge, step by step.'],
    subjects:[['আকীদা','العقيدة','Aqidah'],['ফিকহ','الفقه','Fiqh'],['হাদীস','الحديث','Hadith'],['সীরাত','السيرة','Sirah'],['উসূলুল ফিকহ','أصول الفقه','Usul al-fiqh']],
    credential:['প্রতিটি কোর্সে সার্টিফিকেট','شهادة لكل دورة','A certificate for each course'],
    length:['৪ বা ৬ মাসের কোর্স','دورات ٤ أو ٦ أشهر','4 or 6 month courses'],
    path:[
      [['ভিত্তি','الأساس','Foundation'],['আকীদা ও ইবাদতের ফিকহ','العقيدة وفقه العبادات','Aqidah and the fiqh of worship']],
      [['সুন্নাহ','السنة','Sunnah'],['হাদীস পাঠ ও মুসতালাহ','قراءة الحديث والمصطلح','Reading hadith and its terminology']],
      [['জীবনী','السيرة','Life'],['নবীজির (সা.) সীরাত','السيرة النبوية','The life of the Prophet (pbuh)']],
      [['গভীরতা','التعمّق','Depth'],['উসূলুল ফিকহের পরিচিতি','مدخل إلى أصول الفقه','Introduction to usul al-fiqh']]
    ]},
  { id:'youth', core:['faith-modern-world','marriage-and-family','identity-and-purpose'], bonus:['digital-life'], /* core = what joining the program includes; bonus = supporting courses given free with it (sample) */ pc:'#8A3A31', word:'الشباب', icon:'compass',
    name:['ইয়ুথ স্টাডিজ প্রোগ্রাম','برنامج دراسات الشباب','Youth Studies Program'],
    short:['ইয়ুথ','الشباب','Youth'],
    tag:['আধুনিক জীবন','الحياة المعاصرة','Modern life'],
    blurb:['আধুনিক ফিতনা, বিবাহ, পরিবার, ডিজিটাল জীবন আর আজকের দুনিয়ায় ঈমান নিয়ে বাঁচা।','الفتن المعاصرة والزواج والأسرة والحياة الرقمية والثبات على الإيمان اليوم.','Modern trials, marriage, family, digital life and holding on to faith in today\'s world.'],
    subjects:[['আধুনিক ফিতনা','الفتن المعاصرة','Modern trials'],['বিবাহ ও পরিবার','الزواج والأسرة','Marriage and family'],['ডিজিটাল জীবন','الحياة الرقمية','Digital life'],['পরিচয় ও লক্ষ্য','الهوية والغاية','Identity and purpose']],
    credential:['প্রতিটি কোর্সে সার্টিফিকেট','شهادة لكل دورة','A certificate for each course'],
    length:['৪ মাসের কোর্স','دورات ٤ أشهر','4 month courses'],
    path:[
      [['ঈমান','الإيمان','Faith'],['সন্দেহ ও প্রশ্নের উত্তর','الشبهات والأسئلة','Doubts and real questions']],
      [['নিজেকে চেনা','الهوية','Self'],['মুসলিম পরিচয় ও জীবনের লক্ষ্য','الهوية المسلمة وغاية الحياة','Muslim identity and purpose']],
      [['সম্পর্ক','العلاقات','Relationships'],['বিবাহের প্রস্তুতি ও পরিবার','الاستعداد للزواج والأسرة','Preparing for marriage and family']],
      [['দুনিয়া','العالم','The world'],['ডিজিটাল জীবন, ক্যারিয়ার ও দাওয়াহ','الحياة الرقمية والعمل والدعوة','Digital life, career and da\'wah']]
    ]}
];

// f: live | rec ; m: months ; lv: 0 beginner 1 intermediate 2 advanced
// sched: days 0=Sun..6=Sat, h/mi in Asia/Dhaka time
const COURSES = [
  { id:'arabic-level-1', p:'arabic', f:'live', m:4, lv:0, w:'البداية', tch:'t1', bdt:3000, usd:30, les:48, real:true,
    sched:{d:[6,1,3],h:21,mi:0},
    t:['Basic to Advanced Arabic — লেভেল ১','العربية من الأساس إلى الإتقان — المستوى ١','Basic to Advanced Arabic — Level 1'],
    s:['আরবি বর্ণ থেকে প্রথম বাক্য পর্যন্ত, Google Meet-এ রাত ৯টা থেকে ১০টা।','من الحروف إلى أول الجمل، على Google Meet من ٩ إلى ١٠ مساءً.','From the letters to your first sentences, live on Google Meet, 9 to 10 pm.'],
    u:[['বর্ণ ও উচ্চারণ','الحروف والنطق','Letters and sounds'],['হরকত ও পড়া','الحركات والقراءة','Vowel marks and reading'],['অভিবাদন ও পরিচয়','التحية والتعارف','Greetings and introductions'],['পরিবার ও ঘর','الأسرة والبيت','Family and home'],['সর্বনাম ও ইশারা','الضمائر وأسماء الإشارة','Pronouns and pointing words'],['প্রথম বাক্য','الجملة الأولى','Your first sentences']]},
  { id:'arabic-level-2', p:'arabic', f:'live', m:4, lv:0, w:'الطريق', tch:'t1', bdt:4080, usd:40, les:48, real:true, plans:[['once',3775],['first20',3570],['two',2040]], starts:['১ জানুয়ারি','١ يناير','1 January'],
    sched:{d:[0,2,4],h:21,mi:0},
    t:['Basic to Advanced Arabic — লেভেল ২','العربية من الأساس إلى الإتقان — المستوى ٢','Basic to Advanced Arabic — Level 2'],
    s:['নাহু ও সরফের ভিত্তি, শব্দভান্ডার বাড়ানো আর ছোট লেখা পড়া।','أساسيات النحو والصرف وتوسيع المفردات وقراءة نصوص قصيرة.','Foundations of nahw and sarf, a bigger vocabulary and reading short texts.'],
    u:[['ইসম, ফি\'ল, হরফ','الاسم والفعل والحرف','Noun, verb, particle'],['মুবতাদা ও খবর','المبتدأ والخبر','Subject and predicate'],['অতীত ও বর্তমান কাল','الماضي والمضارع','Past and present verbs'],['বহুবচন ও স্ত্রীলিঙ্গ','الجمع والتأنيث','Plurals and the feminine'],['হরফে জার ও ইযাফাহ','حروف الجر والإضافة','Prepositions and possession'],['ছোট গল্প পাঠ','قراءة قصص قصيرة','Reading short stories']]},
  { id:'arabic-level-3', p:'arabic', f:'live', m:4, lv:1, w:'البيان', tch:'t7', bdt:4500, usd:45, les:48,
    sched:{d:[6,1,3],h:20,mi:0},
    t:['আরবি লেভেল ৩: পাঠ ও ই\'রাব','العربية المستوى ٣: القراءة والإعراب','Arabic Level 3: reading and i\'rab'],
    s:['লম্বা গদ্য পড়া, ই\'রাব বিশ্লেষণ আর আত্মবিশ্বাসের সাথে কথা বলা।','قراءة نصوص أطول وتحليل الإعراب والمحادثة بثقة.','Longer texts, i\'rab analysis and speaking with confidence.'],
    u:[['মারফূ\'আত','المرفوعات','Nominative cases'],['মানসূবাত','المنصوبات','Accusative cases'],['মাজরূরাত','المجرورات','Genitive cases'],['আফ\'আলের বাব','أبواب الأفعال','Verb forms'],['আলোচনা ও বিতর্ক','النقاش والحوار','Discussion and debate']]},
  { id:'arabic-level-4', p:'arabic', f:'live', m:4, lv:2, w:'الإتقان', tch:'t1', bdt:5000, usd:50, les:48,
    sched:{d:[0,2,4],h:20,mi:0},
    t:['আরবি লেভেল ৪: কিতাব ও বালাগাহ','العربية المستوى ٤: الكتب والبلاغة','Arabic Level 4: classical texts and balagha'],
    s:['কিতাব থেকে সরাসরি পড়া, বালাগাহর ভূমিকা আর অনুবাদ। শেষে ডিপ্লোমা।','القراءة من الكتب مباشرة ومدخل البلاغة والترجمة، ثم الدبلوم.','Reading classical books directly, an introduction to balagha and translation, then the diploma.'],
    u:[['কিতাব পাঠের নিয়ম','منهج قراءة الكتب','How to read a classical text'],['ইলমুল মা\'আনী','علم المعاني','Ilm al-ma\'ani'],['ইলমুল বায়ান','علم البيان','Ilm al-bayan'],['অনুবাদের কৌশল','فن الترجمة','The craft of translation'],['ডিপ্লোমা প্রকল্প','مشروع الدبلوم','Diploma project']]},
  { id:'nahw-intensive', p:'arabic', f:'rec', m:6, lv:1, w:'النحو', tch:'t7', bdt:3500, usd:35, les:60,
    t:['নাহু ইনটেনসিভ','النحو المكثّف','Nahw intensive'],
    s:['রেকর্ড করা ক্লাসে নিজের সময়ে পুরো নাহু, প্রতি অধ্যায়ে অনুশীলন।','النحو كاملًا في دروس مسجّلة بوقتك، مع تمارين لكل باب.','All of nahw in recorded lessons at your own pace, with practice for every chapter.'],
    u:[['কালাম ও তার প্রকার','الكلام وأقسامه','Speech and its parts'],['মু\'রাব ও মাবনী','المعرب والمبني','Declinable and fixed words'],['জুমলা ইসমিয়্যাহ','الجملة الاسمية','The nominal sentence'],['জুমলা ফি\'লিয়্যাহ','الجملة الفعلية','The verbal sentence'],['তাওয়াবি\'','التوابع','Followers'],['ই\'রাব অনুশীলন','تطبيقات الإعراب','I\'rab practice']]},
  { id:'sarf-made-clear', p:'arabic', f:'rec', m:4, lv:1, w:'الصرف', tch:'t1', bdt:2500, usd:25, les:40,
    t:['সহজ সরফ','الصرف الميسّر','Sarf made clear'],
    s:['শব্দ কীভাবে গড়ে ওঠে: মূল, ওযন আর ক্রিয়ার রূপ।','كيف تُبنى الكلمة: الجذر والوزن وتصريف الأفعال.','How Arabic words are built: roots, patterns and verb forms.'],
    u:[['মূল অক্ষর ও ওযন','الجذر والميزان','Roots and patterns'],['ফি\'লের তাসরীফ','تصريف الأفعال','Verb conjugation'],['মাযীদ ফীহ','المزيد فيه','Augmented verbs'],['মাসদার ও মুশতাক্ক','المصادر والمشتقات','Verbal nouns and derivatives']]},
  { id:'spoken-arabic', p:'arabic', f:'live', m:4, lv:0, w:'الحوار', tch:'t7', bdt:3000, usd:30, les:32,
    sched:{d:[5],h:16,mi:0},
    t:['কথ্য আরবি','المحادثة العربية','Spoken Arabic'],
    s:['ছোট দলে প্রতিদিনের পরিস্থিতিতে আরবিতে কথা বলার অভ্যাস।','تدريبٌ على الكلام بالعربية في مواقف الحياة اليومية ضمن مجموعات صغيرة.','Practise speaking Arabic in everyday situations, in small groups.'],
    u:[['নিজের পরিচয়','التعريف بالنفس','Introducing yourself'],['বাজার ও কেনাকাটা','السوق والتسوّق','At the market'],['ভ্রমণ','السفر','Travel'],['মসজিদ ও দরস','المسجد والدرس','At the masjid and class']]},

  { id:'quran-200-words', p:'arabic', f:'rec', m:3, lv:0, w:'مفردات القرآن', tch:'t1', bdt:1800, usd:18, les:24, /* 3-month supporting course; price and lessons are placeholders */
    t:['কুরআনের বেশি আসা ২০০ শব্দ','أكثر ٢٠٠ كلمة في القرآن','The 200 most frequent words of the Qur\'an'],
    s:['কুরআনে সবচেয়ে বেশিবার আসা শব্দগুলো শিখে তিলাওয়াতের সময় অর্থ চেনা শুরু করুন।','تعلّم الكلمات الأكثر ورودًا في القرآن، وابدأ بفهم المعنى أثناء التلاوة.','Learn the words that come most often in the Qur\'an and start recognising meaning as you recite.'],
    u:[['আল্লাহর নাম ও গুণ','أسماء الله وصفاته','Names and attributes of Allah'],['ক্রিয়াপদ','الأفعال','Verbs'],['হরফ ও সর্বনাম','الحروف والضمائر','Particles and pronouns'],['বারবার আসা বাক্যাংশ','عبارات متكررة','Repeated phrases']]},
  { id:'arabic-handwriting', p:'arabic', f:'live', m:3, lv:0, w:'الكتابة', tch:'t7', bdt:1800, usd:18, les:24, /* 3-month supporting course; price and lessons are placeholders */
    t:['আরবি লেখা ও হাতের লেখা','الكتابة والخط العربي','Arabic writing and handwriting'],
    s:['হরফ জোড়া দিয়ে শুদ্ধ আর সুন্দর করে আরবি লেখা, নাসখ লিপিতে।','كتابة العربية صحيحةً جميلةً بوصل الحروف، بخط النسخ.','Write Arabic correctly and neatly by joining the letters, in Naskh script.'],
    u:[['হরফের আকৃতি','أشكال الحروف','Letter shapes'],['হরফ জোড়া','وصل الحروف','Joining letters'],['হরকত ও চিহ্ন','الحركات والعلامات','Vowel marks and signs'],['শব্দ ও বাক্য লেখা','كتابة الكلمات والجمل','Writing words and sentences']]},
  { id:'tajwid-recitation', p:'quran', f:'live', m:6, lv:0, w:'التجويد', tch:'t2', bdt:3000, usd:30, les:72,
    sched:{d:[6,0,1,2],h:6,mi:30},
    t:['তাজবীদ ও সহীহ তিলাওয়াত','التجويد والتلاوة الصحيحة','Tajwid and correct recitation'],
    s:['মাখরাজ থেকে ওয়াকফ পর্যন্ত, শিক্ষকের সামনে প্রতিদিন তিলাওয়াত।','من المخارج إلى الوقف، مع تلاوة يومية بين يدي المعلّم.','From the points of articulation to stopping rules, reciting to a teacher every day.'],
    u:[['মাখারিজুল হুরূফ','مخارج الحروف','Points of articulation'],['সিফাতুল হুরূফ','صفات الحروف','Qualities of letters'],['নূন ও মীম সাকিন','النون والميم الساكنتان','Rules of nun and mim'],['মাদ্দের বিধান','أحكام المد','Rules of elongation'],['ওয়াকফ ও ইবতিদা','الوقف والابتداء','Stopping and starting']]},
  { id:'tafsir-juz-amma', p:'quran', f:'rec', m:6, lv:0, w:'التفسير', tch:'t2', bdt:2500, usd:25, les:56,
    t:['তাফসীর: আমপারা','تفسير جزء عمّ','Tafsir of Juz \'Amma'],
    s:['নামাজে পড়া সূরাগুলোর অর্থ, প্রেক্ষাপট আর শিক্ষা।','معاني السور التي نقرؤها في الصلاة وأسباب نزولها ودروسها.','The meaning, context and lessons of the surahs we recite in prayer.'],
    u:[['তাফসীরের ভূমিকা','مقدمة في التفسير','Introduction to tafsir'],['সূরা আন-নাবা থেকে আল-ইনফিতার','من النبأ إلى الانفطار','An-Naba to Al-Infitar'],['সূরা আল-মুতাফফিফীন থেকে আল-ফাজর','من المطففين إلى الفجر','Al-Mutaffifin to Al-Fajr'],['সূরা আল-বালাদ থেকে আল-কাদর','من البلد إلى القدر','Al-Balad to Al-Qadr'],['শেষ সূরাগুলো','قصار السور','The final surahs']]},
  { id:'ulum-al-tafsir', p:'quran', f:'live', m:4, lv:1, w:'علوم القرآن', tch:'t4', bdt:3500, usd:35, les:32,
    sched:{d:[3],h:20,mi:30},
    t:['উলূমুল কুরআন ও উলূমুত তাফসীর','علوم القرآن وعلوم التفسير','Ulum al-Qur\'an and ulum al-tafsir'],
    s:['ওহী, সংকলন, নাসিখ-মানসূখ, আসবাবুন নুযূল আর তাফসীরের নীতি।','الوحي والجمع والناسخ والمنسوخ وأسباب النزول وقواعد التفسير.','Revelation, compilation, abrogation, occasions of revelation and the principles of tafsir.'],
    u:[['ওহী ও নুযূল','الوحي والنزول','Revelation'],['কুরআন সংকলন','جمع القرآن','Compilation'],['আসবাবুন নুযূল','أسباب النزول','Occasions of revelation'],['নাসিখ ও মানসূখ','الناسخ والمنسوخ','Abrogation'],['তাফসীরের মূলনীতি','قواعد التفسير','Principles of tafsir']]},
  { id:'hifz-circle', p:'quran', f:'live', m:6, lv:0, w:'الحفظ', tch:'t3', bdt:2000, usd:20, les:96,
    sched:{d:[0,1,2,3,4],h:7,mi:0},
    t:['হিফজ হালাকা','حلقة الحفظ','Hifz circle'],
    s:['ছোট দলে মুখস্থ, মুরাজা\'আ আর প্রতি সপ্তাহে শিক্ষকের কাছে শোনানো।','حفظٌ ومراجعةٌ ضمن مجموعة صغيرة، وتسميعٌ أسبوعيٌّ للمعلّم.','Memorise and revise in a small group, and recite to your teacher every week.'],
    u:[['পরিকল্পনা ও নিয়ম','الخطة والمنهج','Your plan'],['নতুন সবক','الدرس الجديد','New memorisation'],['মুরাজা\'আ','المراجعة','Revision'],['সাপ্তাহিক তাসমী\'','التسميع الأسبوعي','Weekly recitation']]},
  { id:'quranic-arabic', p:'quran', f:'rec', m:4, lv:0, w:'التدبر', tch:'t1', bdt:2000, usd:20, les:36,
    t:['কুরআনিক আরবি ও তাদাব্বুর','العربية القرآنية والتدبّر','Qur\'anic Arabic and reflection'],
    s:['কুরআনে সবচেয়ে বেশি আসা শব্দগুলো শিখে সরাসরি অর্থ বোঝা।','تعلّم أكثر الكلمات ورودًا في القرآن لفهم المعنى مباشرة.','Learn the most frequent Qur\'anic words and understand the meaning directly.'],
    u:[['সূরা আল-ফাতিহা','سورة الفاتحة','Al-Fatihah'],['সবচেয়ে বেশি আসা শব্দ','أكثر الكلمات ورودًا','The most frequent words'],['ক্রিয়ার রূপ চেনা','التعرّف على صيغ الأفعال','Spotting verb forms'],['আয়াত নিয়ে চিন্তা','التدبر في الآيات','Reflecting on verses']]},

  { id:'adult-qaida', p:'quran', f:'live', m:3, lv:0, w:'القاعدة', tch:'t2', bdt:1800, usd:18, les:24, /* 3-month supporting course; price and lessons are placeholders */
    t:['বড়দের কায়দা','القاعدة للكبار','Qaida for adults'],
    s:['বড় হয়ে প্রথমবার কুরআন পড়া শিখছেন? ধীরে ধীরে, লজ্জা ছাড়া, শুরু থেকে।','تتعلّم قراءة القرآن لأول مرة وأنت كبير؟ خطوة خطوة ومن البداية.','Learning to read the Qur\'an for the first time as an adult? Step by step, from the very start.'],
    u:[['হরফ চেনা','معرفة الحروف','Knowing the letters'],['হরকত','الحركات','Vowel marks'],['মাদ ও সুকূন','المد والسكون','Madd and sukun'],['আয়াত পড়া','قراءة الآيات','Reading verses']]},
  { id:'aqidah-foundations', p:'islamic', f:'rec', m:4, lv:0, w:'العقيدة', tch:'t4', bdt:2000, usd:20, les:32,
    t:['আকীদার ভিত্তি','أصول العقيدة','Foundations of aqidah'],
    s:['ঈমানের ছয় রুকন, তাওহীদ আর আহলুস সুন্নাহর মূলনীতি।','أركان الإيمان الستة والتوحيد وأصول أهل السنة.','The six pillars of faith, tawhid and the principles of Ahl al-Sunnah.'],
    u:[['তাওহীদ','التوحيد','Tawhid'],['ফেরেশতা ও কিতাব','الملائكة والكتب','Angels and scriptures'],['নবী-রাসূল','الرسل','The messengers'],['আখিরাত ও তাকদীর','اليوم الآخر والقدر','The Last Day and qadar']]},
  { id:'fiqh-of-worship', p:'islamic', f:'live', m:6, lv:0, w:'الفقه', tch:'t4', bdt:3500, usd:35, les:48,
    sched:{d:[4],h:21,mi:0},
    t:['ইবাদতের ফিকহ','فقه العبادات','The fiqh of worship'],
    s:['তাহারাত, সালাত, সাওম, যাকাত ও হজের বিধান দলীলসহ।','أحكام الطهارة والصلاة والصيام والزكاة والحج بأدلتها.','The rulings of purity, prayer, fasting, zakah and hajj, with their evidence.'],
    u:[['তাহারাত','الطهارة','Purity'],['সালাত','الصلاة','Prayer'],['সাওম','الصيام','Fasting'],['যাকাত','الزكاة','Zakah'],['হজ ও উমরাহ','الحج والعمرة','Hajj and umrah']]},
  { id:'hadith-studies', p:'islamic', f:'rec', m:6, lv:1, w:'الحديث', tch:'t5', bdt:3000, usd:30, les:50,
    t:['হাদীস অধ্যয়ন ও মুসতালাহ','دراسة الحديث والمصطلح','Hadith studies and terminology'],
    s:['আরবাঈন নববী পাঠের সাথে হাদীসের পরিভাষা ও যাচাইয়ের পদ্ধতি।','قراءة الأربعين النووية مع مصطلح الحديث ومنهج التوثيق.','The Forty Hadith of an-Nawawi with hadith terminology and how narrations are verified.'],
    u:[['হাদীসের পরিচয়','تعريف الحديث','What a hadith is'],['সনদ ও মাতন','السند والمتن','Chain and text'],['সহীহ, হাসান, যঈফ','الصحيح والحسن والضعيف','Sahih, hasan, da\'if'],['আরবাঈন নববী','الأربعون النووية','The Forty Hadith']]},
  { id:'sirah-nabawiyyah', p:'islamic', f:'rec', m:4, lv:0, w:'السيرة', tch:'t5', bdt:2000, usd:20, les:30,
    t:['সীরাতুন নবী (সা.)','السيرة النبوية','The life of the Prophet (pbuh)'],
    s:['মক্কা থেকে মদীনা, নবীজির (সা.) জীবন থেকে আজকের জন্য শিক্ষা।','من مكة إلى المدينة، دروسٌ من حياة النبي ﷺ لحياتنا اليوم.','From Makkah to Madinah: lessons from the life of the Prophet (pbuh) for our lives today.'],
    u:[['নবুওয়াতের আগে','قبل البعثة','Before prophethood'],['মক্কি জীবন','العهد المكي','The Makkan years'],['হিজরত','الهجرة','The hijrah'],['মাদানী জীবন','العهد المدني','The Madinan years']]},
  { id:'tafsir-selected', p:'islamic', f:'rec', m:6, lv:1, w:'التفسير', tch:'t4', bdt:3000, usd:30, les:48,
    t:['তাফসীর: নির্বাচিত সূরা','تفسير سور مختارة','Tafsir of selected surahs'],
    s:['সূরা আল-ফাতিহা, আল-কাহফ, ইয়াসীন, আল-হুজুরাত ও আল-মুলকের অর্থ, প্রেক্ষাপট আর জীবনের শিক্ষা।','معاني سور الفاتحة والكهف ويس والحجرات والملك وسياقها ودروسها للحياة.','The meaning, context and life lessons of Al-Fatihah, Al-Kahf, Ya-Sin, Al-Hujurat and Al-Mulk.'],
    u:[['তাফসীরের পরিচয় ও উৎস','مدخل إلى التفسير ومصادره','What tafsir is and its sources'],['সূরা আল-ফাতিহা','سورة الفاتحة','Surah Al-Fatihah'],['সূরা আল-কাহফ','سورة الكهف','Surah Al-Kahf'],['সূরা ইয়াসীন','سورة يس','Surah Ya-Sin'],['সূরা আল-হুজুরাত','سورة الحجرات','Surah Al-Hujurat'],['সূরা আল-মুলক','سورة الملك','Surah Al-Mulk']]},
  { id:'usul-al-fiqh', p:'islamic', f:'live', m:6, lv:2, w:'الأصول', tch:'t4', bdt:4000, usd:40, les:48,
    sched:{d:[1],h:21,mi:30},
    t:['উসূলুল ফিকহের পরিচিতি','مدخل إلى أصول الفقه','Introduction to usul al-fiqh'],
    s:['বিধান কীভাবে বের হয়: কুরআন, সুন্নাহ, ইজমা আর কিয়াস।','كيف تُستنبط الأحكام: الكتاب والسنة والإجماع والقياس.','How rulings are derived: Qur\'an, Sunnah, consensus and analogy.'],
    u:[['হুকুমের প্রকার','أقسام الحكم','Types of ruling'],['দলীলের উৎস','مصادر الأدلة','Sources of evidence'],['আম ও খাস','العام والخاص','General and specific'],['কিয়াস','القياس','Analogy']]},
  { id:'perfect-salah', p:'islamic', f:'rec', m:3, lv:0, w:'الصلاة', tch:'t4', bdt:1800, usd:18, les:24, /* 3-month supporting course; price and lessons are placeholders */
    t:['নামাজ শুদ্ধ করি','لنُصحّح صلاتنا','Correcting our salah'],
    s:['অজু থেকে সালাম পর্যন্ত নামাজের মাসআলা, দলিলসহ সহজ ভাষায়।','أحكام الصلاة من الوضوء إلى التسليم بالأدلة وبلغة سهلة.','The rulings of prayer from wudu to the closing salam, simply and with evidence.'],
    u:[['পবিত্রতা ও অজু','الطهارة والوضوء','Purity and wudu'],['নামাজের রুকন','أركان الصلاة','Pillars of prayer'],['সুন্নাত ও আদব','السنن والآداب','Sunnahs and manners'],['সাধারণ ভুল','أخطاء شائعة','Common mistakes']]},
  { id:'forty-hadith', p:'islamic', f:'rec', m:3, lv:0, w:'الأربعون', tch:'t5', bdt:1800, usd:18, les:24, /* 3-month supporting course; price and lessons are placeholders */
    t:['চল্লিশ হাদীস','الأربعون النووية','The Forty Hadith'],
    s:['ইমাম নববীর আরবাঈন: প্রতিটি হাদীসের অর্থ, ব্যাখ্যা আর জীবনের শিক্ষা।','الأربعون النووية: معنى كل حديث وشرحه ودروسه في الحياة.','Imam an-Nawawi\'s Forty: the meaning, explanation and life lessons of each hadith.'],
    u:[['হাদীস ১ থেকে ১০','الأحاديث ١ – ١٠','Hadith 1 to 10'],['হাদীস ১১ থেকে ২০','الأحاديث ١١ – ٢٠','Hadith 11 to 20'],['হাদীস ২১ থেকে ৩০','الأحاديث ٢١ – ٣٠','Hadith 21 to 30'],['হাদীস ৩১ থেকে ৪২','الأحاديث ٣١ – ٤٢','Hadith 31 to 42']]},
  { id:'ulum-al-hadith', p:'islamic', f:'rec', m:4, lv:1, w:'علوم الحديث', tch:'t5', bdt:3000, usd:30, les:32, /* extra course, not in the program's core; price, length and lessons are placeholders */
    t:['উলূমুল হাদীস','علوم الحديث','Ulum al-Hadith'],
    s:['হাদীস সংরক্ষণের ইতিহাস, সনদ যাচাই, রাবীদের পরিচয় আর হাদীসের প্রকারভেদ, নিজের সময়ে।','تاريخ تدوين الحديث ونقد الإسناد ومعرفة الرواة وأقسام الحديث، بوقتك.','How hadith were preserved, checking chains, knowing the narrators and the kinds of hadith, at your own pace.'],
    u:[['হাদীস সংকলনের ইতিহাস','تاريخ تدوين الحديث','How hadith were compiled'],['সনদ ও তার যাচাই','الإسناد ونقده','The chain and how it is checked'],['জারহ ও তা\'দীল','الجرح والتعديل','Grading the narrators'],['হাদীসের প্রকারভেদ','أقسام الحديث','The kinds of hadith'],['হাদীসের প্রধান কিতাব','أمهات كتب الحديث','The main hadith collections']]},

  { id:'faith-modern-world', p:'youth', f:'live', m:4, lv:0, w:'الثبات', tch:'t6', bdt:2500, usd:25, les:24,
    sched:{d:[5],h:21,mi:0},
    t:['আধুনিক দুনিয়ায় ঈমান','الإيمان في العالم المعاصر','Faith in the modern world'],
    s:['নাস্তিকতা, সংশয় আর ইন্টারনেটের প্রশ্নগুলোর শান্ত ও জ্ঞানভিত্তিক উত্তর।','إجاباتٌ هادئةٌ مؤصَّلة عن الإلحاد والشكوك وأسئلة الإنترنت.','Calm, well-grounded answers to atheism, doubt and the questions young people meet online.'],
    u:[['আল্লাহর অস্তিত্ব','وجود الله','The existence of God'],['নবুওয়াতের প্রমাণ','دلائل النبوة','Proofs of prophethood'],['প্রচলিত সংশয়','الشبهات الشائعة','Common doubts'],['ঈমানে দৃঢ় থাকা','الثبات على الإيمان','Staying firm']]},
  { id:'marriage-and-family', p:'youth', f:'live', m:4, lv:0, w:'الأسرة', tch:'t6', bdt:2500, usd:25, les:24,
    sched:{d:[6],h:22,mi:0},
    t:['বিবাহ ও পরিবার','الزواج والأسرة','Marriage and family'],
    s:['বিয়ের আগের প্রস্তুতি, অধিকার ও দায়িত্ব আর সুখী পরিবার গড়া।','الاستعداد للزواج والحقوق والواجبات وبناء أسرة سعيدة.','Preparing for marriage, rights and duties, and building a happy home.'],
    u:[['সঙ্গী বাছাই','اختيار الشريك','Choosing a spouse'],['অধিকার ও দায়িত্ব','الحقوق والواجبات','Rights and duties'],['যোগাযোগ ও মতভেদ','التواصل وحل الخلاف','Communication and conflict'],['সন্তান প্রতিপালন','تربية الأبناء','Raising children']]},
  { id:'digital-life', p:'youth', f:'rec', m:4, lv:0, w:'الوعي', tch:'t6', bdt:1500, usd:15, les:20,
    t:['ডিজিটাল জীবন ও সোশ্যাল মিডিয়া','الحياة الرقمية ووسائل التواصل','Digital life and social media'],
    s:['স্ক্রিন, সময় আর চোখের হেফাজত, অনলাইনে মুসলিম হিসেবে চলা।','الشاشة والوقت وحفظ البصر، والعيش مسلمًا على الإنترنت.','Screens, time and guarding the gaze: living as a Muslim online.'],
    u:[['সময়ের আমানত','أمانة الوقت','Time as a trust'],['চোখের হেফাজত','حفظ البصر','Guarding the gaze'],['অনলাইন আদব','آداب التواصل','Online manners'],['উপকারী ব্যবহার','الاستخدام النافع','Using it for good']]},
  { id:'identity-and-purpose', p:'youth', f:'rec', m:4, lv:0, w:'الهوية', tch:'t6', bdt:1500, usd:15, les:20,
    t:['মুসলিম পরিচয় ও জীবনের লক্ষ্য','الهوية المسلمة وغاية الحياة','Muslim identity and purpose'],
    s:['আমি কে, কেন আছি, আর পড়াশোনা-ক্যারিয়ারে কীভাবে দ্বীন ধরে রাখব।','من أنا ولماذا أنا هنا، وكيف أحفظ ديني في دراستي وعملي.','Who I am, why I am here, and keeping my deen through study and career.'],
    u:[['জীবনের উদ্দেশ্য','غاية الخلق','Why we were created'],['মুসলিম পরিচয়','الهوية المسلمة','Muslim identity'],['ক্যারিয়ার ও নিয়ত','العمل والنية','Career and intention'],['দাওয়াহর দায়িত্ব','مسؤولية الدعوة','Sharing the message']]},
  { id:'time-and-goals', p:'youth', f:'live', m:3, lv:0, w:'الوقت', tch:'t6', bdt:1800, usd:18, les:24, /* 3-month supporting course; price and lessons are placeholders */
    t:['সময় ও লক্ষ্য','الوقت والهدف','Time and goals'],
    s:['তরুণদের জন্য সময়ের হিসাব, অভ্যাস গড়া আর জীবনের লক্ষ্য ঠিক করা, ইসলামের আলোয়।','للشباب: إدارة الوقت وبناء العادات وتحديد الهدف في ضوء الإسلام.','For young people: managing time, building habits and setting life goals, in the light of Islam.'],
    u:[['সময়ের মূল্য','قيمة الوقت','The value of time'],['দিনের পরিকল্পনা','تخطيط اليوم','Planning the day'],['ভালো অভ্যাস','العادات الحسنة','Good habits'],['জীবনের লক্ষ্য','هدف الحياة','A goal for life']]},
];

const TEACHERS = [
  { id:'t1', pc:'#153151', ini:'إ', name:['ইসমাইল নায়েফ','إسماعيل نائف','Ismail Nayef'], role:['প্রতিষ্ঠাতা, আরবি ভাষা','المؤسّس، اللغة العربية','Founder, Arabic language'],
    bio:['Ad-Dirasah Online Academy-র প্রতিষ্ঠাতা। আরবি ভাষার লেভেল কোর্সগুলো পরিচালনা করেন।','مؤسّس أكاديمية الدراسة أونلاين، ويشرف على مستويات اللغة العربية.','Founder of Ad-Dirasah Online Academy. Leads the Arabic level courses.'], langs:['বাংলা, আরবি','البنغالية، العربية','Bangla, Arabic'], rate:12, real:true, teach:'both' },
  { id:'t2', pc:'#13524F', ini:'ع', name:['উস্তাদ আব্দুল্লাহ আল-মামুন','الأستاذ عبد الله المأمون','Ustadh Abdullah Al-Mamun'], role:['তাজবীদ ও তাফসীর','التجويد والتفسير','Tajwid and tafsir'],
    bio:['তাজবীদ ও তিলাওয়াত শেখান, শুরু থেকে তারতীল পর্যন্ত।','يعلّم التجويد والتلاوة من البداية حتى الترتيل.','Teaches tajwid and recitation from the first letters to fluent tartil.'], langs:['বাংলা, আরবি, English','البنغالية، العربية، الإنجليزية','Bangla, Arabic, English'], rate:10, teach:'both' },
  { id:'t3', pc:'#B0573A', ini:'م', name:['উস্তাযা মারইয়াম সিদ্দিকা','الأستاذة مريم صديقة','Ustadha Maryam Siddiqa'], role:['হিফজ ও শিশু শিক্ষা','الحفظ وتعليم الأطفال','Hifz and children'],
    bio:['বোনদের হিফজ হালাকা আর Kidsland-এর ক্লাস নেন।','تُشرف على حلقات حفظ الأخوات ودروس Kidsland.','Runs the sisters\' hifz circles and Kidsland classes.'], langs:['বাংলা, আরবি','البنغالية، العربية','Bangla, Arabic'], rate:9, sisters:true, teach:'both' },
  { id:'t4', pc:'#6E5431', ini:'ي', name:['শাইখ ইউসুফ হাসান','الشيخ يوسف حسن','Shaykh Yusuf Hasan'], role:['ফিকহ, উসূল ও আকীদা','الفقه والأصول والعقيدة','Fiqh, usul and aqidah'],
    bio:['ফিকহ ও উসূলুল ফিকহ পড়ান, দলীলসহ সহজ ভাষায়।','يدرّس الفقه وأصوله بأسلوب سهل مع الأدلة.','Teaches fiqh and usul al-fiqh simply, always with the evidence.'], langs:['বাংলা, আরবি','البنغالية، العربية','Bangla, Arabic'], rate:14, teach:'course' },
  { id:'t5', pc:'#2E5A8A', ini:'أ', name:['উস্তাদ আহমাদ করীম','الأستاذ أحمد كريم','Ustadh Ahmad Karim'], role:['হাদীস ও সীরাত','الحديث والسيرة','Hadith and sirah'],
    bio:['হাদীস অধ্যয়ন আর সীরাতের কোর্স পরিচালনা করেন।','يقدّم دورات دراسة الحديث والسيرة النبوية.','Leads the hadith studies and sirah courses.'], langs:['বাংলা, English','البنغالية، الإنجليزية','Bangla, English'], rate:11, teach:'course' },
  { id:'t6', pc:'#8A3A31', ini:'ع', name:['উস্তাদ উমর ফারুক','الأستاذ عمر فاروق','Ustadh Omar Faruq'], role:['ইয়ুথ প্রোগ্রাম','برامج الشباب','Youth programs'],
    bio:['তরুণদের প্রশ্ন, বিবাহ আর আধুনিক জীবন নিয়ে কাজ করেন।','يعمل مع الشباب في أسئلتهم والزواج والحياة المعاصرة.','Works with young people on their questions, marriage and modern life.'], langs:['বাংলা, English','البنغالية، الإنجليزية','Bangla, English'], rate:10, teach:'both' },
  { id:'t7', pc:'#1F4470', ini:'ف', name:['উস্তাযা ফাতিমা যাহরা','الأستاذة فاطمة الزهراء','Ustadha Fatima Zahra'], role:['নাহু ও কথ্য আরবি','النحو والمحادثة','Nahw and spoken Arabic'],
    bio:['নাহু আর কথ্য আরবির ক্লাস নেন, বোনদের প্রাইভেট টিউটরও।','تدرّس النحو والمحادثة، ومعلّمة خاصة للأخوات.','Teaches nahw and spoken Arabic, and tutors sisters privately.'], langs:['বাংলা, আরবি, English','البنغالية، العربية، الإنجليزية','Bangla, Arabic, English'], rate:10, sisters:true, teach:'both' },
  { id:'t8', pc:'#3E6B4E', ini:'خ', name:['উস্তাযা খাদিজা নূর','الأستاذة خديجة نور','Ustadha Khadija Noor'], role:['কুরআন তিলাওয়াত ও হিফজ','تلاوة القرآن والحفظ','Qur\'an recitation and hifz'],
    bio:['শুধু একান্ত ক্লাস নেন: বোন আর শিশুদের তিলাওয়াত শুদ্ধ করা ও হিফজ দেখা।','تقدّم دروسًا خاصة فقط: تصحيح التلاوة ومتابعة الحفظ للأخوات والأطفال.','Teaches one-to-one only: correcting recitation and following hifz for sisters and children.'], langs:['বাংলা, আরবি, English','البنغالية، العربية، الإنجليزية','Bangla, Arabic, English'], rate:8, sisters:true, teach:'private' }
];

// Kidsland courses. kc: card colour, ic: illustration key, age: [from,to]
const KIDS = [
  { id:'alif-ba-adventure', kc:'#FFD66B', ic:'letters', age:[4,6], f:'live', les:24, bdt:1500, usd:15, tch:'t3',
    t:['আলিফ-বা অভিযান','مغامرة الألف باء','Alif Ba adventure'],
    s:['গান, রং আর খেলায় আরবি বর্ণ চেনা।','نتعرّف على الحروف العربية بالأناشيد والألوان واللعب.','Meet the Arabic letters through songs, colours and games.'],
    u:[['আলিফ থেকে খা','من الألف إلى الخاء','Alif to Kha'],['দাল থেকে দ্বাদ','من الدال إلى الضاد','Dal to Dad'],['ত্বা থেকে ক্বাফ','من الطاء إلى القاف','Ta to Qaf'],['কাফ থেকে ইয়া','من الكاف إلى الياء','Kaf to Ya']]},
  { id:'noorani-qaida', kc:'#9FE2C5', ic:'book', age:[5,8], f:'live', les:36, bdt:2000, usd:20, tch:'t3',
    t:['নূরানী কায়দা','القاعدة النورانية','Noorani Qaida'],
    s:['ধাপে ধাপে বানান করে কুরআন পড়ার প্রথম সিঁড়ি।','الخطوة الأولى لقراءة القرآن بالتهجئة خطوةً خطوة.','The first steps to reading the Qur\'an, one sound at a time.'],
    u:[['একক বর্ণ','الحروف المفردة','Single letters'],['যুক্ত বর্ণ','الحروف المركّبة','Joined letters'],['হরকত','الحركات','Vowel marks'],['তানবীন ও সুকূন','التنوين والسكون','Tanwin and sukun']]},
  { id:'little-hafiz', kc:'#B9D9FF', ic:'moon', age:[5,9], f:'live', les:40, bdt:1800, usd:18, tch:'t3',
    t:['ছোট্ট হাফেজ','الحافظ الصغير','Little hafiz'],
    s:['ছোট সূরা আর প্রতিদিনের দোয়া মুখস্থ, তারা জমিয়ে।','حفظ قصار السور وأدعية اليوم، مع جمع النجوم.','Memorise short surahs and daily duas, collecting stars on the way.'],
    u:[['সূরা আল-ফাতিহা','سورة الفاتحة','Al-Fatihah'],['শেষ তিন সূরা','المعوذات والإخلاص','The last three surahs'],['ঘুম ও খাবারের দোয়া','أدعية النوم والطعام','Duas for sleep and food'],['ঘর থেকে বের হওয়ার দোয়া','دعاء الخروج من البيت','Dua for leaving home']]},
  { id:'prophet-stories', kc:'#FFB8A3', ic:'ship', age:[7,10], f:'rec', les:20, bdt:1200, usd:12, tch:'t5',
    t:['নবীদের গল্প','قصص الأنبياء','Stories of the prophets'],
    s:['নূহ আ.-এর নৌকা থেকে ইউনুস আ.-এর মাছ, ছবি আর গল্পে।','من سفينة نوح إلى حوت يونس، بالقصص والصور.','From Nuh\'s ark to Yunus and the whale, told in pictures.'],
    u:[['আদম আ.','آدم عليه السلام','Adam'],['নূহ আ. ও নৌকা','نوح والسفينة','Nuh and the ark'],['ইবরাহীম আ.','إبراهيم عليه السلام','Ibrahim'],['ইউনুস আ.','يونس عليه السلام','Yunus']]},
  { id:'little-muslim-manners', kc:'#D7C9FF', ic:'heart', age:[4,7], f:'rec', les:16, bdt:1000, usd:10, tch:'t3',
    t:['ছোট্ট মুসলিমের আদব','آداب المسلم الصغير','Little Muslim manners'],
    s:['সালাম, সত্য বলা, মা-বাবাকে সাহায্য, ছোট ছোট সুন্দর অভ্যাস।','السلام والصدق وبرّ الوالدين، عاداتٌ صغيرة جميلة.','Salam, telling the truth, helping parents: small, beautiful habits.'],
    u:[['সালাম দেওয়া','إلقاء السلام','Saying salam'],['সত্য বলা','الصدق','Telling the truth'],['মা-বাবার সম্মান','برّ الوالدين','Honouring parents'],['ভাগাভাগি করা','المشاركة','Sharing']]},
  { id:'my-first-arabic', kc:'#FFE08A', ic:'chat', age:[8,12], f:'live', les:32, bdt:2000, usd:20, tch:'t7',
    t:['আমার প্রথম আরবি','عربيتي الأولى','My first Arabic'],
    s:['রং, ফল, পশুপাখি আর ছোট ছোট আরবি কথা।','الألوان والفواكه والحيوانات وجملٌ عربية قصيرة.','Colours, fruit, animals and little Arabic conversations.'],
    u:[['রং','الألوان','Colours'],['ফল ও খাবার','الفواكه والطعام','Fruit and food'],['পশুপাখি','الحيوانات','Animals'],['আমার পরিবার','أسرتي','My family']]},
  { id:'my-salah', kc:'#A8E6F0', ic:'mat', age:[6,9], f:'live', les:16, bdt:1200, usd:12, tch:'t2',
    t:['আমার সালাত','صلاتي','My salah'],
    s:['ওযু থেকে সালাম ফেরানো পর্যন্ত, নিজে নিজে নামাজ পড়া শেখা।','من الوضوء إلى التسليم، نتعلّم الصلاة بأنفسنا.','From wudu to the final salam: learning to pray on my own.'],
    u:[['ওযু','الوضوء','Wudu'],['আযান ও সময়','الأذان والأوقات','The adhan and times'],['সালাতের ধাপ','أركان الصلاة','The steps of salah'],['সালাতের পরের দোয়া','الأذكار بعد الصلاة','Dhikr after salah']]}
];

// Books — based on DOA's own series. fmt: both | ebook | print
const BOOKS = [
  { id:'daily-5-arabic-words', cat:'arabic', bc:'#153151', bk:'#D4AF5A', fmt:'both', bdt:450, ebdt:250, usd:9, eusd:5, pages:384, real:true, ar:'كلمات',
    t:['প্রতিদিন ৫টি আরবি শব্দ','خمس كلمات عربية كل يوم','Five Arabic Words a Day'], sub:['৩৬৫ দিনের শব্দভান্ডার','مفردات ٣٦٥ يومًا','A 365-day vocabulary'],
    d:['সারা বছরের প্রতিদিন পাঁচটি করে শব্দ, অর্থ আর উদাহরণসহ। DOA-র জনপ্রিয় দৈনিক সিরিজ থেকে।','خمس كلمات لكل يوم من أيام السنة مع المعنى والأمثلة، من سلسلة DOA اليومية.','Five words for every day of the year, with meanings and examples, from DOA\'s daily series.'] },
  { id:'arabic-short-stories', cat:'arabic', bc:'#13524F', bk:'#F1E3B8', fmt:'both', bdt:400, ebdt:200, usd:8, eusd:4, pages:160, real:true, ar:'قصص',
    t:['আরবি ছোট গল্প ১–৫০','قصص عربية قصيرة ١–٥٠','Arabic Short Stories 1–50'], sub:['শব্দ, ব্যাকরণ ও কুইজসহ','مع المفردات والقواعد والأسئلة','With vocabulary, grammar and quizzes'],
    d:['পঞ্চাশটি ছোট গল্প, প্রতিটির সাথে শব্দার্থ, ব্যাকরণ আর অনুশীলনের প্রশ্ন।','خمسون قصة قصيرة، لكلّ منها مفردات وقواعد وأسئلة.','Fifty short stories, each with vocabulary, a grammar point and practice questions.'] },
  { id:'subtle-differences', cat:'arabic', bc:'#1F4470', bk:'#CFE0F2', fmt:'ebook', ebdt:180, eusd:4, pages:120, real:true, ar:'الفروق',
    t:['আরবি শব্দের সূক্ষ্ম পার্থক্য','الفروق اللغوية','Subtle Differences in Arabic'], sub:['১০০টি শব্দ-জোড়া','مئة زوج من الكلمات','100 word pairs'],
    d:['কাছাকাছি অর্থের ১০০ জোড়া শব্দের পার্থক্য, কুরআনের উদাহরণসহ।','الفرق بين مئة زوج من الكلمات المتقاربة مع أمثلة من القرآن.','The difference between 100 pairs of near-synonyms, with Qur\'anic examples.'] },
  { id:'scholars-sayings', cat:'sayings', bc:'#3A2E22', bk:'#D4AF5A', fmt:'both', bdt:350, ebdt:150, usd:7, eusd:3, pages:220, real:true, ar:'أقوال',
    t:['আলেমদের ১০০ বাণী','مئة قولٍ من أقوال العلماء','100 Sayings of the Scholars'], sub:['জ্ঞান ও আমলের পথে','في طريق العلم والعمل','On knowledge and action'],
    d:['জ্ঞান, আমল আর আদব নিয়ে পূর্বসূরি আলেমদের নির্বাচিত বাণী, উৎসসহ।','أقوالٌ مختارة للسلف في العلم والعمل والأدب، مع مصادرها.','Selected sayings of the early scholars on knowledge, action and manners, with sources.'] },
  { id:'masnun-duas', cat:'dua-adab', bc:'#0F3F3C', bk:'#BFE7DA', fmt:'both', bdt:200, ebdt:100, usd:4, eusd:2, pages:96, real:true, ar:'أدعية',
    t:['মাসনূন দোয়া','الأدعية المسنونة','Duas from the Sunnah'], sub:['সকাল-সন্ধ্যা ও প্রতিদিনের','الصباح والمساء واليوم','Morning, evening and daily'],
    d:['সহীহ হাদীস থেকে প্রতিদিনের দোয়া, আরবি, উচ্চারণ ও অর্থসহ।','أدعية يومية من الأحاديث الصحيحة بالعربية والنطق والمعنى.','Daily duas from authentic hadith, in Arabic with transliteration and meaning.'] },
  { id:'islamic-adab', cat:'dua-adab', bc:'#6E5431', bk:'#F4E6C8', fmt:'print', bdt:300, usd:6, pages:140, real:true, ar:'آداب',
    t:['ইসলামী আদব','الآداب الإسلامية','Islamic Manners'], sub:['ঘরে, মসজিদে, পথে','في البيت والمسجد والطريق','At home, at the masjid, on the road'],
    d:['খাওয়া, ঘুম, সফর, মজলিস আর পরিবারে সুন্নাহর আদব।','آداب السنة في الطعام والنوم والسفر والمجالس والأسرة.','Sunnah manners for eating, sleeping, travel, gatherings and family.'] },
  { id:'wonders-of-quran', cat:'quran', bc:'#1B2F4A', bk:'#E7D6A8', fmt:'ebook', ebdt:150, eusd:3, pages:110, real:true, ar:'إعجاز',
    t:['কুরআনের বিস্ময়','من عجائب القرآن','Wonders of the Qur\'an'], sub:['ভাষা ও অর্থের সৌন্দর্য','جمال اللفظ والمعنى','Beauty of word and meaning'],
    d:['কুরআনের ভাষা, গঠন আর অর্থের সৌন্দর্য নিয়ে ছোট ছোট অধ্যায়।','فصولٌ قصيرة عن جمال لغة القرآن وبنائه ومعانيه.','Short chapters on the beauty of the Qur\'an\'s language, structure and meaning.'] },
  { id:'first-steps-nahw', cat:'arabic', bc:'#8A3A31', bk:'#F6D9C9', fmt:'both', bdt:380, ebdt:190, usd:8, eusd:4, pages:180, ar:'النحو',
    t:['নাহুর প্রথম পাঠ','الخطوات الأولى في النحو','First Steps in Nahw'], sub:['ছকে ছকে সহজ ব্যাকরণ','النحو الميسّر بالجداول','Grammar made simple, in tables'],
    d:['লেভেল ১ ও ২-এর শিক্ষার্থীদের জন্য ছক, উদাহরণ আর অনুশীলনে নাহু।','النحو بالجداول والأمثلة والتمارين لطلاب المستويين الأول والثاني.','Nahw in tables, examples and exercises, for Level 1 and 2 students.'] }
];

// Book categories, in the order they show on the Books page
const BOOK_CATS = [['arabic',['আরবি ভাষা','اللغة العربية','Arabic language']],['quran',['কুরআন','القرآن','Qur\'an']],['dua-adab',['দোয়া ও আদব','الأدعية والآداب','Duas and manners']],['sayings',['আলেমদের বাণী ও চিন্তা','أقوال العلماء والفكر','Scholars\' sayings']]];

const AUTHOR = ['ইসমাইল নায়েফ','إسماعيل نائف','Ismail Nayef'];

// Student reviews. These are SAMPLES (sample:true shows a 'Sample' tag); real ones come from DOA Course Manager.
const REVIEWS = [
  { id:'r1', sample:true, c:'arabic-level-1', stars:5, ini:'ভ', pc:'#153151', name:['নমুনা শিক্ষার্থী (ভাই)','طالب (مثال)','Sample student (brother)'], from:['বাংলাদেশ','بنغلاديش','Bangladesh'],
    txt:['হরফ দিয়ে শুরু করে চার মাসে ছোট বাক্য নিজে পড়তে পারছি। প্রতিটা ক্লাসের রেকর্ডিং থাকায় কাজের দিনেও পিছিয়ে পড়িনি।','بدأت من الحروف، وبعد أربعة أشهر صرت أقرأ جملًا قصيرة بنفسي. التسجيلات ساعدتني ألا أتأخر.','I started from the letters and after four months I can read short sentences myself. The recordings kept me on track on busy days.'] },
  { id:'r2', sample:true, c:'arabic-level-1', stars:5, ini:'ব', pc:'#94815F', name:['নমুনা শিক্ষার্থী (বোন)','طالبة (مثال)','Sample student (sister)'], from:['সৌদি আরব','السعودية','Saudi Arabia'],
    txt:['বোনদের আলাদা ক্লাস থাকায় নিশ্চিন্তে প্রশ্ন করতে পেরেছি। উস্তাদ নাহুর কঠিন জিনিসও সহজ উদাহরণ দিয়ে বোঝান।','وجود دروس خاصة بالأخوات جعلني أسأل براحة، والأستاذ يشرح النحو بأمثلة سهلة.','Separate classes for sisters let me ask questions freely. The teacher explains hard grammar with simple examples.'] },
  { id:'r3', sample:true, c:'tajwid-recitation', stars:5, ini:'ক', pc:'#1F4470', name:['নমুনা শিক্ষার্থী (ভাই)','طالب (مثال)','Sample student (brother)'], from:['মালয়েশিয়া','ماليزيا','Malaysia'],
    txt:['প্রতিটা তিলাওয়াত শুনে শিক্ষক আলাদা করে ভুল ধরিয়ে দেন। মাখরাজ নিয়ে আমার অনেক দিনের সমস্যা ঠিক হয়েছে।','المعلّم يستمع لتلاوة كل طالب ويصحّح أخطاءه، وتحسّنت مخارج حروفي كثيرًا.','The teacher listens to each recitation and corrects it. My long-standing makharij problems are fixed.'] },
  { id:'r4', sample:true, c:'faith-modern-world', stars:4, ini:'ই', pc:'#2E5E4E', name:['নমুনা শিক্ষার্থী (ভাই)','طالب (مثال)','Sample student (brother)'], from:['যুক্তরাজ্য','المملكة المتحدة','United Kingdom'],
    txt:['আজকের প্রশ্নগুলোর উত্তর কুরআন-সুন্নাহ থেকে পরিষ্কারভাবে পেয়েছি। ক্লাসের সময়টা আমার দেশের সময়ে দেখায়, সুবিধা হয়েছে।','وجدت أجوبة واضحة من الكتاب والسنة لأسئلة اليوم، وظهور الوقت بتوقيت بلدي سهّل عليّ.','I found clear answers from the Qur\'an and Sunnah to today\'s questions. Seeing class times in my own time zone helped.'] }
];

// Sample student for the profile page
const STUDENT = {
  name:['আব্দুল্লাহ আল-হাসান','عبد الله الحسن','Abdullah Al-Hasan'], ini:'ع',
  place:['ঢাকা, বাংলাদেশ','دكا، بنغلاديش','Dhaka, Bangladesh'], since:2025, id:'DOA-ST-0412',
  enrolled:[{c:'arabic-level-2',p:62,next:'২৪ ডিসেম্বর'},{c:'tajwid-recitation',p:35},{c:'faith-modern-world',p:88}],
  done:[{c:'arabic-level-1',no:'DOA-SAMPLE-001',score:91}],
  streak:12, hours:86
};


// Donation appeals (sample projects until DOA posts real ones)
const PROJECTS = [
  { id:'scholarship-seats', pc:'#1F4470', w:'منحة', goal:200000, raised:126500, donors:184, ends:'2027-02-28',
    t:['শিক্ষার্থীর স্কলারশিপ','منحٌ دراسية للطلاب','Student scholarships'],
    s:['যে শিক্ষার্থীরা ফি দিতে পারে না, তাদের আরবি কোর্সের আসন।','مقاعد في دورات العربية لطلابٍ لا يستطيعون دفع الرسوم.','Seats in the Arabic courses for students who cannot pay the fee.'],
    unit:[3000,['একজন শিক্ষার্থীর এক লেভেল','مستوى واحد لطالب واحد','One level for one student']], zakat:true,
    about:[['অনেক আগ্রহী শিক্ষার্থী শুধু ফি দিতে না পারার কারণে আরবি শেখা শুরু করতে পারেন না। এই প্রকল্প থেকে তাদের জন্য DOA-র আরবি ভাষা কোর্সে পুরো আসনের খরচ দেওয়া হয়, যাতে তারা নিয়মিত লাইভ ক্লাস, রেকর্ডিং, বই আর পরীক্ষাসহ পুরো কোর্স করতে পারেন।','يعجز كثير من الطلاب الراغبين عن بدء تعلّم العربية بسبب الرسوم فقط. يغطي هذا المشروع مقاعدهم كاملة في دورات العربية، فيحضرون الدروس المباشرة ويحصلون على التسجيلات والكتب والاختبارات.','Many keen students cannot start learning Arabic only because they cannot pay the fee. This project pays for their full seat in DOA\'s Arabic courses, with live classes, recordings, books and exams.'],
      ['প্রতিটি আসন একজন নির্দিষ্ট শিক্ষার্থীর নামে যায়, আর তার উপস্থিতি ও অগ্রগতি দাতাদের জন্য নিয়মিত জানানো হয়।','يُخصَّص كل مقعد لطالب محدد، ونُطلع المتبرعين على حضوره وتقدّمه بانتظام.','Each seat goes to one named student, and their attendance and progress are shared with donors regularly.']],
    impact:[[3000,['একজন শিক্ষার্থীর এক লেভেল','مستوى واحد لطالب واحد','One level for one student']],[12000,['একজন শিক্ষার্থীর চারটি লেভেল, পুরো ডিপ্লোমা','المستويات الأربعة لطالب واحد، الدبلوم كاملًا','All four levels for one student, the full diploma']],[30000,['দশজন শিক্ষার্থীর এক লেভেল','مستوى واحد لعشرة طلاب','One level for ten students']]],
    budget:[[['কোর্স ফি (শিক্ষকের সম্মানী)','رسوم الدورة (أجر المعلّم)','Course fee (teacher\'s pay)'],70],[['বই ও পড়ার উপকরণ','الكتب والمواد','Books and materials'],20],[['পরীক্ষা ও সার্টিফিকেট','الاختبارات والشهادات','Exams and certificates'],10]],
    who:[['আর্থিক সমস্যার কারণে ফি দিতে পারেন না এমন শিক্ষার্থী','طلاب لا يستطيعون دفع الرسوم لضيق الحال','Students who cannot pay because of money hardship'],['আবেদন ফর্ম আর একটি ছোট সাক্ষাৎকারের মাধ্যমে বাছাই','الاختيار عبر استمارة ومقابلة قصيرة','Chosen through an application form and a short interview'],['নিয়মিত উপস্থিতি আর বাড়ির কাজ জমা দেওয়ার শর্তে আসন বহাল থাকে','يبقى المقعد بشرط الحضور المنتظم وتسليم الواجبات','The seat stays as long as they attend and hand in homework']],
    updates:[['2026-12-20',['লেভেল-২ ব্যাচ-১ এর জন্য ১২ জন শিক্ষার্থী বাছাই সম্পন্ন।','اختيار ١٢ طالبًا للدفعة الأولى من المستوى الثاني.','12 students chosen for Level 2, Batch 1.']],['2026-11-15',['লেভেল-১ শেষ করা ৮ জন স্কলারশিপ শিক্ষার্থী সার্টিফিকেট পেয়েছেন।','حصل ٨ طلاب من المنح على شهادة المستوى الأول.','8 scholarship students finished Level 1 and got their certificates.']]],
    faq:[[['আমি কি যাকাতের টাকা দিতে পারি?','هل يجوز دفع الزكاة لهذا المشروع؟','Can I give zakat to this project?'],['হ্যাঁ, যাকাতের টাকা আলাদা হিসাবে রেখে শুধু যাকাতের উপযুক্ত শিক্ষার্থীদের জন্য খরচ করা হয়।','نعم، تُحفظ أموال الزكاة في حساب مستقل ولا تُصرف إلا على المستحقين.','Yes. Zakat is kept in a separate account and spent only on students who are eligible for it.']],[['আমি কি একজন নির্দিষ্ট শিক্ষার্থীর খরচ নিতে পারি?','هل يمكنني كفالة طالب بعينه؟','Can I sponsor one particular student?'],['হ্যাঁ, পুরো এক লেভেলের টাকা দিলে আমরা আপনাকে সেই শিক্ষার্থীর অগ্রগতি জানাব, তার নাম গোপন রেখে।','نعم، عند دفع مستوى كامل نُطلعك على تقدّم الطالب مع حفظ اسمه.','Yes. If you pay for a full level we send you that student\'s progress, keeping their name private.']]] },
  { id:'quran-for-orphans', pc:'#13524F', w:'يتيم', goal:150000, raised:48200, donors:71, ends:'2027-03-31',
    t:['এতিম শিশুদের কুরআন শিক্ষা','تعليم القرآن للأيتام','Qur\'an classes for orphans'],
    s:['এতিম শিশুদের জন্য Kidsland-এর কায়দা ও হিফজ ক্লাস।','دروس القاعدة والحفظ في Kidsland للأطفال الأيتام.','Kidsland qaida and hifz classes for orphaned children.'],
    unit:[2000,['এক শিশুর ছয় মাসের ক্লাস','ستة أشهر من الدروس لطفل','Six months of classes for one child']], zakat:true,
    about:[['এতিম শিশুরা যেন কুরআন পড়া আর মুখস্থ থেকে বঞ্চিত না হয়, সেজন্য Kidsland-এর নূরানী কায়দা ও ছোট্ট হাফেজ ক্লাসে তাদের বিনা খরচে ভর্তি করা হয়। শিশুরা অভিজ্ঞ শিক্ষিকার কাছে ছোট দলে, খেলাচ্ছলে শেখে।','نُلحق الأطفال الأيتام مجانًا بدروس القاعدة النورانية والحافظ الصغير في Kidsland، فيتعلّمون في مجموعات صغيرة مع معلّمات متمرّسات وبأسلوب ممتع.','Orphaned children join Kidsland\'s Noorani Qaida and Little Hafiz classes at no cost, learning in small groups with experienced teachers.'],
      ['প্রতিটি শিশুর জন্য অভিভাবক বা দেখাশোনাকারীর সাথে নিয়মিত যোগাযোগ রাখা হয়।','نبقى على تواصل منتظم مع وليّ كل طفل أو كافله.','We keep in regular touch with each child\'s guardian or carer.']],
    impact:[[2000,['এক শিশুর ছয় মাসের ক্লাস','ستة أشهر من الدروس لطفل','Six months of classes for one child']],[4000,['এক শিশুর পুরো এক বছর','سنة كاملة لطفل','A full year for one child']],[20000,['পাঁচ শিশুর পুরো এক বছর','سنة كاملة لخمسة أطفال','A full year for five children']]],
    budget:[[['শিক্ষিকার সম্মানী','أجر المعلّمة','Teacher\'s pay'],65],[['কায়দা, মুসহাফ ও খাতা','القاعدة والمصحف والدفاتر','Qaida, mushaf and notebooks'],20],[['ইন্টারনেট ও ডিভাইস সহায়তা','دعم الإنترنت والأجهزة','Internet and device help'],15]],
    who:[['৫ থেকে ১২ বছরের এতিম শিশু','أطفال أيتام من ٥ إلى ١٢ سنة','Orphaned children aged 5 to 12'],['পরিচিত মাদরাসা, এতিমখানা আর মসজিদের মাধ্যমে বাছাই','الاختيار عبر مدارس ودور أيتام ومساجد موثوقة','Chosen through trusted madrasas, orphanages and mosques'],['মেয়ে শিশুরা শুধু শিক্ষিকার কাছে পড়ে','تدرس البنات مع معلّمات فقط','Girls are taught only by women teachers']],
    updates:[['2026-12-10',['প্রথম দলে ২৪ জন শিশু নূরানী কায়দা শুরু করেছে।','بدأ ٢٤ طفلًا القاعدة النورانية في المجموعة الأولى.','24 children started Noorani Qaida in the first group.']]],
    faq:[[['শিশুরা কীভাবে অনলাইনে ক্লাস করে?','كيف يحضر الأطفال الدروس عبر الإنترنت؟','How do the children join online?'],['এতিমখানা বা মাদরাসার একটি ডিভাইসে দলবেঁধে, আর দরকার হলে আমরা ইন্টারনেটের খরচ দিই।','عبر جهاز في دار الأيتام أو المدرسة، ونتحمّل تكلفة الإنترنت عند الحاجة.','In a group on a device at the orphanage or madrasa, and we pay for internet where needed.']]] },
  { id:'free-ebooks', pc:'#6E5431', w:'كتاب', goal:80000, raised:61000, donors:93, ends:'2027-01-31',
    t:['সবার জন্য ফ্রি ইবুক','كتبٌ إلكترونية مجانية','Free ebooks for everyone'],
    s:['DOA-র বইগুলো তিন ভাষায় অনুবাদ করে বিনামূল্যে দেওয়া।','ترجمة كتب DOA إلى ثلاث لغات وتوزيعها مجانًا.','Translating DOA\'s books into three languages and giving them away free.'],
    unit:[1000,['একটি অধ্যায়ের অনুবাদ','ترجمة فصلٍ واحد','Translating one chapter']], zakat:false,
    about:[['DOA-র বইগুলো এখন বাংলায়। এই প্রকল্পে সেগুলো আরবি আর ইংরেজিতে অনুবাদ, সম্পাদনা আর সুন্দর করে সাজিয়ে সবার জন্য বিনামূল্যে ইবুক হিসেবে দেওয়া হবে, যাতে পৃথিবীর যেকোনো জায়গার পাঠক পড়তে পারেন।','كتب الأكاديمية الآن بالبنغالية. في هذا المشروع نترجمها إلى العربية والإنجليزية ونحرّرها ونخرجها إخراجًا جميلًا، ثم نوزّعها مجانًا كتبًا إلكترونية لكل قارئ.','DOA\'s books are in Bangla today. This project translates them into Arabic and English, edits and designs them, and gives them away free as ebooks to readers anywhere.']],
    impact:[[1000,['একটি অধ্যায়ের অনুবাদ','ترجمة فصلٍ واحد','Translating one chapter']],[5000,['একটি ছোট বইয়ের সম্পাদনা ও ডিজাইন','تحرير كتاب صغير وإخراجه','Editing and designing one short book']],[20000,['একটি পুরো বই এক ভাষায়','كتاب كامل بلغة واحدة','One whole book in one language']]],
    budget:[[['অনুবাদ','الترجمة','Translation'],55],[['সম্পাদনা ও যাচাই','التحرير والمراجعة','Editing and checking'],25],[['ডিজাইন ও প্রকাশ','التصميم والنشر','Design and publishing'],20]],
    who:[['আরবি আর ইংরেজি পড়েন এমন সব পাঠক','كل القرّاء بالعربية والإنجليزية','Every reader of Arabic and English'],['ছাত্র, শিক্ষক আর মাদরাসার লাইব্রেরি','الطلاب والمعلّمون ومكتبات المدارس','Students, teachers and madrasa libraries']],
    updates:[['2026-12-01',['"প্রতিদিন ৫টি আরবি শব্দ" বইয়ের ইংরেজি অনুবাদ শুরু হয়েছে।','بدأت الترجمة الإنجليزية لكتاب «خمس كلمات عربية كل يوم».','The English translation of "Five Arabic Words a Day" has started.']]],
    faq:[[['এই প্রকল্পে কি যাকাত দেওয়া যায়?','هل تُدفع الزكاة لهذا المشروع؟','Can zakat go to this project?'],['না, এটা সাদাকাহ বা সাধারণ দানের প্রকল্প।','لا، هذا مشروع صدقة أو تبرع عام.','No, this is a project for sadaqah or general giving.']]] }
];

const WHATSAPP = '+201554151689';
/* Tutor weekly availability, set in the tutor's own time zone (sample). Days: 0=Sun … 6=Sat. Hours: [start, end). */
const AVAIL = {
  t1:{tz:'Africa/Cairo', week:{0:[[18,23]],1:[[18,23]],2:[[18,23]],3:[[18,23]],4:[[18,22]],6:[[10,13],[18,23]]}},
  t2:{tz:'Asia/Dhaka', week:{0:[[7,10],[19,22]],1:[[7,10],[19,22]],2:[[19,22]],3:[[7,10],[19,22]],6:[[9,12],[15,18]]}},
  t3:{tz:'Asia/Dhaka', week:{0:[[10,13],[16,19]],1:[[10,13]],2:[[10,13],[16,19]],3:[[10,13]],4:[[16,19]],6:[[10,13]]}},
  t6:{tz:'Europe/London', week:{0:[[14,18]],1:[[18,21]],3:[[18,21]],5:[[10,14]],6:[[10,14]]}},
  t7:{tz:'Asia/Kuala_Lumpur', week:{0:[[9,12],[20,22]],1:[[9,12]],2:[[9,12],[20,22]],3:[[9,12]],6:[[9,12]]}},
  t8:{tz:'Asia/Dhaka', week:{0:[[15,18]],1:[[15,18],[20,22]],2:[[15,18]],3:[[15,18],[20,22]],4:[[15,18]],6:[[10,13],[15,18]]}}
};
const EMAIL = 'addirasahonlineacademy@gmail.com';
const TELEGRAM = 'https://t.me/ad_dirasah';
/* DOA's pages on social media, in the order they show on the site */
const SOCIAL = [
  ['facebook', 'https://www.facebook.com/addirasahdoa'],
  ['fbgroup',  'https://www.facebook.com/share/g/1GhP3MJtPW/'],
  ['youtube',  'https://www.youtube.com/@ad-dirasah'],
  ['telegram', 'https://t.me/ad_dirasah'],
  ['linkedin', 'https://www.linkedin.com/company/ad-dirasah-online-academy-doa']
];
const PAY_NUMBER = '+8801885289951'; /* bKash and Nagad, for direct payment with a transaction ID */
return {PROJECTS,PROGRAMS,COURSES,TEACHERS,KIDS,BOOKS,BOOK_CATS,REVIEWS,AUTHOR,STUDENT,WHATSAPP,PAY_NUMBER,AVAIL,EMAIL,TELEGRAM,SOCIAL};
})();
