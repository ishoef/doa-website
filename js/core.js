/* Core: language, theme, currency, cart, router, header and footer. Pages register in PAGE. */
window.PAGE = {};
window.APP = (() => {
const D = window.DOA, TX = window.T;
const LANGS = ['bn','ar','en'], LOCALE = ['bn-BD','ar-EG','en-US'];
const store = {
  get(k,d){ try{ const v=localStorage.getItem('doa_'+k); return v==null?d:JSON.parse(v);}catch(e){return d;} },
  set(k,v){ try{ localStorage.setItem('doa_'+k,JSON.stringify(v)); }catch(e){} }
};
let lang = store.get('lang','bn'); if(!LANGS.includes(lang)) lang='bn';
let L = LANGS.indexOf(lang);
/* theme mode: 'light' | 'dark' | 'auto' (follow the device). Only 'auto' looks at the device setting. */
let mode = store.get('theme2','light'); if(!['light','dark','auto'].includes(mode)) mode='light';
const devDark = () => !!(window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
let theme = mode==='auto' ? (devDark()?'dark':'light') : mode;
let cur = store.get('cur', null);

const esc = s => String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tx = a => Array.isArray(a) ? (a[L] ?? a[2] ?? a[0]) : (a ?? '');
const num = n => new Intl.NumberFormat(LOCALE[L]).format(n);
function t(k, v={}){
  let s = TX[k] ? tx(TX[k]) : k;
  for(const [a,b] of Object.entries(v)) s = s.split('{'+a+'}').join(typeof b==='number'?num(b):b);
  return s;
}
const currency = () => cur || (L===0 ? 'BDT' : 'USD');
function money(bdt, usd){
  if(currency()==='BDT') return bdt==null ? '' : '৳'+num(bdt);
  return usd==null ? '' : (L===1 ? num(usd)+' $' : '$'+num(usd));
}
/* a 'first 20 students' price, if the course has one */
const promo = c => { const f=(c&&c.plans||[]).find(p=>p[0]==='first20'); return f ? {bdt:f[1], usd:Math.round(f[1]*c.usd/c.bdt)} : null; };
const priceHTML = c => { const p=promo(c); return p ? `<s class="was">${money(c.bdt,c.usd)}</s> ${money(p.bdt,p.usd)}` : money(c.bdt,c.usd); };
const priceOf = (o,e) => currency()==='BDT' ? (e?o.ebdt:o.bdt) : (e?o.eusd:o.usd);

/* ---------- icons ---------- */
const sv = (p,extra='') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${p}</svg>`;
const I = {
  home:sv('<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>'),
  book:sv('<path d="M12 6.5C10 5 7 4.5 3 5v13c4-.5 7 0 9 1.5 2-1.5 5-2 9-1.5V5c-4-.5-7 0-9 1.5Z"/><path d="M12 6.5V19"/>'),
  play:sv('<circle cx="12" cy="12" r="9"/><path d="m10 8.5 5.5 3.5-5.5 3.5Z" fill="currentColor"/>'),
  live:sv('<circle cx="12" cy="12" r="2.5" fill="currentColor"/><path d="M7.8 16.2a6 6 0 0 1 0-8.4M16.2 7.8a6 6 0 0 1 0 8.4M5 19a10 10 0 0 1 0-14M19 5a10 10 0 0 1 0 14"/>'),
  clock:sv('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  cal:sv('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'),
  user:sv('<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>'),
  users:sv('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c1-3.5 3.5-5 6.5-5s5.5 1.5 6.5 5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 15c2 .6 3.2 2.3 3.5 5"/>'),
  cart:sv('<path d="M3 4h2l2.2 11h11l2-8H6.2"/><circle cx="9" cy="19.5" r="1.4"/><circle cx="17" cy="19.5" r="1.4"/>'),
  menu:sv('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  x:sv('<path d="M6 6l12 12M18 6 6 18"/>'),
  search:sv('<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>'),
  check:sv('<path d="m5 12.5 4.5 4.5L19 7"/>'),
  sun:sv('<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>'),
  moon:sv('<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z"/>'),
  auto:sv('<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor"/>'),
  gift:sv('<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13"/><path d="M12 8c-2-4-6-4-6-1.5S10 8 12 8Zm0 0c2-4 6-4 6-1.5S14 8 12 8Z"/>'),
  heart:sv('<path d="M12 20s-7.5-4.6-9-9.5C2 6.8 4.6 4 7.6 4c1.9 0 3.4 1 4.4 2.5C13 5 14.5 4 16.4 4c3 0 5.6 2.8 4.6 6.5-1.5 4.9-9 9.5-9 9.5Z"/>'),
  award:sv('<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-2.5 5 2.5-1.5-7"/>'),
  star:sv('<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9Z"/>'),
  pdf:sv('<path d="M6 2.5h8l5 5V21a.5.5 0 0 1-.5.5h-12A.5.5 0 0 1 6 21Z"/><path d="M14 2.5V8h5"/><path d="M9 13h6M9 16.5h6"/>'),
  link:sv('<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/>'),
  quiz:sv('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.5v.7"/><circle cx="12" cy="17" r=".6" fill="currentColor"/>'),
  video:sv('<rect x="2.5" y="5.5" width="14" height="13" rx="2"/><path d="m16.5 10 5-3v10l-5-3"/>'),
  task:sv('<rect x="4" y="3.5" width="16" height="18" rx="2"/><path d="M9 3.5h6v3H9zM8.5 12l2.2 2.2L15.5 9.5"/>'),
  text:sv('<path d="M5 6h14M5 10h14M5 14h10M5 18h7"/>'),
  lock:sv('<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>'),
  down:sv('<path d="M12 4v11m-4.5-4.5L12 15l4.5-4.5M5 20h14"/>'),
  up:sv('<path d="m6 15 6-6 6 6"/>'), dn:sv('<path d="m6 9 6 6 6-6"/>'),
  trash:sv('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'),
  plus:sv('<path d="M12 5v14M5 12h14"/>'),
  edit:sv('<path d="M4 20h4L19 9l-4-4L4 16Z"/>'),
  info:sv('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>'),
  wa:sv('<path d="M4 20l1.3-4A8.5 8.5 0 1 1 8.5 19Z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 .8c-1-.4-2.4-1.8-2.8-2.8l.8-1-1-2Z"/>'),
  chat:sv('<path d="M4 5.5h16v10H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>'),
  mail:sv('<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/>'),
  send:sv('<path d="M21 3 10 14"/><path d="M21 3 14.5 21l-4.5-7-7-4.5z"/>'),
  copy:sv('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8"/>'),
  globe:sv('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>'),
  grid:sv('<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>'),
  quill:sv('<path d="M20 4C12 4 7 9 5.5 17.5"/><path d="M20 4c0 6-4 10-10 10"/><path d="M4 20l1.5-2.5"/>'),
  mushaf:sv('<path d="M3 7c3-1 6-.5 9 1.5 3-2 6-2.5 9-1.5v10c-3-1-6-.5-9 1.5-3-2-6-2.5-9-1.5Z"/><path d="M12 8.5v10M6 21l6-3 6 3"/>'),
  lamp:sv('<path d="M4 15c0-2 3-3.5 8-3.5S20 13 20 15c0 1.7-3.6 3-8 3s-8-1.3-8-3Z"/><path d="M20 15l2-2M12 11.5V9"/><path d="M12 9c-1.2-1.3-1.2-3 0-5 1.2 2 1.2 3.7 0 5Z"/><path d="M9 18l-1 3h8l-1-3"/>'),
  compass:sv('<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5Z"/>'),
  builder:sv('<path d="M4 5h16M4 12h10M4 19h7"/><circle cx="18" cy="16.5" r="3.5"/><path d="M18 14.8v3.4M16.3 16.5h3.4"/>')
};

/* social media icons (simple shapes, drawn in the site's own colour) */
const SOC_I = {
  facebook:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H8v3h2.6V21Z"/></svg>',
  fbgroup:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="9" cy="8.5" r="3.2"/><path d="M3 19.5c.8-3.2 3.2-5 6-5s5.2 1.8 6 5"/><circle cx="17" cy="9.5" r="2.4"/><path d="M16.5 14.6c2.3.2 4 1.8 4.5 4.4"/></svg>',
  youtube:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.6 2.6 0 0 0 2.4 7.2 27 27 0 0 0 2 12a27 27 0 0 0 .4 4.8 2.6 2.6 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8A27 27 0 0 0 22 12a27 27 0 0 0-.4-4.8ZM10 15V9l5.2 3Z"/></svg>',
  telegram:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.4 4.3 18.3 19c-.2 1-.8 1.3-1.7.8l-4.6-3.4-2.2 2.1c-.3.3-.5.5-1 .5l.3-4.7 8.6-7.8c.4-.3-.1-.5-.6-.2L6.5 13 2 11.6c-1-.3-1-1 .2-1.5L20.1 3.2c.8-.3 1.6.2 1.3 1.1Z"/></svg>',
  linkedin:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5.3 8.3h3.1V19H5.3Zm1.6-5a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6ZM10.4 8.3h3v1.5h.1c.4-.8 1.4-1.7 3-1.7 3.2 0 3.8 2.1 3.8 4.8V19h-3.1v-5.4c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V19h-3.1Z"/></svg>'
};
const SOC_N = { facebook:['ফেসবুক পেজ','صفحة فيسبوك','Facebook page'], fbgroup:['ফেসবুক গ্রুপ','مجموعة فيسبوك','Facebook group'], youtube:['ইউটিউব','يوتيوب','YouTube'], telegram:['টেলিগ্রাম','تيليجرام','Telegram'], linkedin:['লিংকডইন','لينكدإن','LinkedIn'] };
const socialRow = (cls='soc') => `<div class="${cls}">${(D.SOCIAL||[]).map(([k,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener" aria-label="${esc(tx(SOC_N[k]||[k,k,k]))}" title="${esc(tx(SOC_N[k]||[k,k,k]))}">${SOC_I[k]||''}${cls==='soc-big'?`<span>${esc(tx(SOC_N[k]||[k,k,k]))}</span>`:''}</a>`).join('')}</div>`;

/* 8-point star pattern used on thumbnails and the hero */
const STAR = 'M20 4 24.7 15.3 36 20 24.7 24.7 20 36 15.3 24.7 4 20 15.3 15.3Z';
function pattern(){ return ''; } // decorative patterns removed on request

/* ---------- helpers for pages ---------- */
const prog = id => D.PROGRAMS.find(p=>p.id===id);
const course = id => D.COURSES.find(c=>c.id===id);
const teacher = id => D.TEACHERS.find(x=>x.id===id);
// what a teacher does: 'course' (courses only), 'private' (one-to-one only) or 'both'
const isTutor = x => !!x && x.teach !== 'course' && !!x.rate;
const teachesCourses = x => !!x && x.teach !== 'private';
const TEACH_KIND = {course:['কোর্স শিক্ষক','معلّم دورات','Course teacher'], private:['শুধু প্রাইভেট ক্লাস','دروس خاصة فقط','Private classes only'], both:['কোর্স ও প্রাইভেট ক্লাস','دورات ودروس خاصة','Courses and private classes']};
const kid = id => D.KIDS.find(k=>k.id===id);
const book = id => D.BOOKS.find(b=>b.id===id);

const ILL = {
  pen:'<path d="M4 20l3.5-1 11-11-2.5-2.5-11 11Z"/><path d="M14.5 6.5l2.5 2.5"/><path d="M4 20h7"/>',
  book:'<path d="M12 6.5C10 5 7 4.5 3 5v13c4-.5 7 0 9 1.5 2-1.5 5-2 9-1.5V5c-4-.5-7 0-9 1.5Z"/><path d="M12 6.5V19"/>',
  scroll:'<path d="M6 4h11a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4Z"/><path d="M6 4a2 2 0 0 0-2 2v1h2M9.5 9h6M9.5 12.5h6M9.5 16h4"/>',
  quill:'<path d="M20 4C12 4 7 9 5.5 17.5"/><path d="M20 4c0 6-4 10-10 10"/><path d="M4 20l1.5-2.5"/>',
  chat:'<path d="M4 5h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"/><path d="M19 9h1a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1v2.5L16 18h-3"/>',
  mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>',
  mushaf:'<path d="M3 7c3-1 6-.5 9 1.5 3-2 6-2.5 9-1.5v10c-3-1-6-.5-9 1.5-3-2-6-2.5-9-1.5Z"/><path d="M12 8.5v10M6 21l6-3 6 3"/>',
  lamp:'<path d="M4 15c0-2 3-3.5 8-3.5S20 13 20 15c0 1.7-3.6 3-8 3s-8-1.3-8-3Z"/><path d="M20 15l2-2M12 11.5V9"/><path d="M12 9c-1.2-1.3-1.2-3 0-5 1.2 2 1.2 3.7 0 5Z"/><path d="M9 18l-1 3h8l-1-3"/>',
  moon:'<path d="M19 15.5A8 8 0 0 1 8.5 5a8 8 0 1 0 10.5 10.5Z"/>',
  scale:'<path d="M12 4v16M7 20h10M5 7h14"/><path d="M5 7l-2.5 6a3 3 0 0 0 5 0Z"/><path d="M19 7l-2.5 6a3 3 0 0 0 5 0Z"/>',
  compass:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5Z"/>',
  heart:'<path d="M12 20s-7.5-4.6-9-9.5C2 6.8 4.6 4 7.6 4c1.9 0 3.4 1 4.4 2.5C13 5 14.5 4 16.4 4c3 0 5.6 2.8 4.6 6.5-1.5 4.9-9 9.5-9 9.5Z"/>',
  rings:'<circle cx="9" cy="14" r="5"/><circle cx="15" cy="14" r="5"/><path d="M9 9l1.5-3h-3Z"/>',
  phone:'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>'
};
const CILL = {'arabic-level-1':'pen','arabic-level-2':'book','arabic-level-3':'scroll','arabic-level-4':'quill','nahw-intensive':'scroll','sarf-made-clear':'pen','spoken-arabic':'chat',
  'tajwid-recitation':'mic','tafsir-juz-amma':'mushaf','ulum-al-tafsir':'lamp','hifz-circle':'moon','quranic-arabic':'mushaf','aqidah-foundations':'lamp','tafsir-selected':'mushaf','fiqh-of-worship':'scale',
  'hadith-studies':'scroll','ulum-al-hadith':'scroll','sirah-nabawiyyah':'compass','usul-al-fiqh':'scale','faith-modern-world':'heart','marriage-and-family':'rings','digital-life':'phone','identity-and-purpose':'user','quran-200-words':'mushaf','arabic-handwriting':'pen','adult-qaida':'book','perfect-salah':'lamp','forty-hadith':'scroll','time-and-goals':'compass'};
const ill = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ILL[k]||ILL.book}</svg>`;
function thumbTitle(c){
  const m = c.id.match(/^arabic-level-(\d)$/);
  if(m) return {small:tx(['আরবি ভাষা শিক্ষা কোর্স','دورة اللغة العربية','Arabic Language Course']), big:tx(['লেভেল-','المستوى ','Level '])+num(+m[1]), isBig:true};
  return {small:tx(prog(c.p).short), big:tx(c.t), isBig:false};
}
function thumb(c, extra=''){
  const p = prog(c.p), tt = thumbTitle(c);
  if(c.id!=='draft' && !c.noimg) return `<div class="thumb img" style="--pc:${p.pc}"><img src="img/thumbs/${c.id}-${lang}.jpg" alt="${esc(tx(c.t))}" width="960" height="540" loading="lazy">${extra}</div>`;
  return `<div class="thumb" style="--pc:${p.pc}"><span class="wm" aria-hidden="true">${esc(c.w)}</span><img class="tl" src="img/wordmark.png" alt="" width="69" height="22">
    <div class="fmt">${c.f==='live'?`<span class="pill live">${t('f_live')}</span>`:`<span class="pill">${t('f_rec')}</span>`}</div>
    <div class="pt"><small>${esc(tt.small)}</small><b class="${tt.isBig?'big':''}">${esc(tt.big)}</b></div>
    <span class="ic">${ill(CILL[c.id])}</span>
    <div class="w">${esc(c.w)}</div>
    <div class="tb"><span>${t('months',{n:c.m})} · ${t('lessons',{n:c.les})}</span></div>${extra}</div>`;
}
const progCore = p => { const L=D.COURSES.filter(c=>c.p===p.id); return p.core ? L.filter(c=>p.core.includes(c.id)) : L; };
const progExtra = p => p.core ? D.COURSES.filter(c=>c.p===p.id && !p.core.includes(c.id)) : [];
const progBonus = p => progExtra(p).filter(c=>(p.bonus||[]).includes(c.id));
function courseCard(c){
  const p = prog(c.p), tc = teacher(c.tch);
  return `<a class="cc" href="#course-${c.id}">${thumb(c)}
    <div class="in"><span class="prg">${esc(tx(p.short))}</span><h3>${esc(tx(c.t))}</h3>
    <div class="meta"><span>${I.play}${t('lessons',{n:c.les})}</span><span>${I.award}${t('lv'+c.lv)}</span></div>
    <div class="foot"><span class="tch"><span class="ava" style="--pc:${tc.pc}">${esc(tc.ini)}</span>${esc(tx(tc.name))}</span><span class="price">${priceHTML(c)}</span></div></div></a>`;
}
function bookCover(b){
  return `<div class="cover" style="--bc:${b.bc};--bk:${b.bk}"><span class="frame"></span>
    <svg class="orn" viewBox="0 0 40 40" aria-hidden="true"><path d="M9 37V19a11 11 0 0 1 22 0v18" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M15 37V21a5 5 0 0 1 10 0v16" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".7"/></svg>
    <div class="ct"><span class="ar">${esc(b.ar)}</span>${esc(tx(b.t))}</div><div class="ca">${esc(tx(D.AUTHOR))}</div></div>`;
}
/* the language a book is written in: books are in Bangla with the Arabic text unless the data says otherwise */
const LANG_NAME = {bn:['বাংলা','البنغالية','Bangla'], ar:['আরবি','العربية','Arabic'], en:['ইংরেজি','الإنجليزية','English']};
const bookLang = b => { const l=b.lang||'bn'; return tx(LANG_NAME[l]||[l,l,l]) + ((b.withAr ?? l!=='ar') ? ' · '+t('b_with_ar') : ''); };
function bookCard(b){
  const e = b.fmt==='ebook', pr = e ? money(b.ebdt,b.eusd) : money(b.bdt,b.usd);
  const cat = (D.BOOK_CATS||[]).find(x=>x[0]===b.cat);
  return `<a class="book" href="#book-${b.id}">${bookCover(b)}${cat?`<span class="bcat">${esc(tx(cat[1]))}</span>`:''}<span class="bt">${esc(tx(b.t))}</span>
    <span class="bp"><span class="price">${pr}</span><span class="fmt-tag">${t(b.fmt==='both'?'both':b.fmt)}</span></span><span class="blang">${esc(tx(LANG_NAME[b.lang||'bn']))}</span></a>`;
}
function ph(title, lead, glyph='', crumbs=[], style=''){
  const cr = crumbs.length ? `<nav class="crumb" aria-label="breadcrumb"><a href="#home">${t('home')}</a>${crumbs.map(([h,l])=>`<span aria-hidden="true">/</span>${h?`<a href="#${h}">${esc(l)}</a>`:`<span>${esc(l)}</span>`}`).join('')}</nav>` : '';
  return `<header class="ph${style?' tint':''}" ${style?`style="--pc:${style}"`:''}>${pattern('ph-pat',56).replace('class="pat"','class="pat lattice" style="position:absolute;inset:0;width:100%;height:100%;opacity:.06"')}<div class="wrap">${cr}<h1>${esc(title)}</h1>${lead?`<p>${esc(lead)}</p>`:''}</div>${glyph?`<div class="glyph">${esc(glyph)}</div>`:''}</header>`;
}
const waLink = text => 'https://wa.me/'+D.WHATSAPP.replace(/\D/g,'')+(text?'?text='+encodeURIComponent(text):'');
const sampleNote = () => `<p class="sample">${t('sample')}</p>`;

/* every country for the forms: the common ones for DOA first, then all the rest by name in the page language */
const COUNTRY_TOP = ['BD', 'SA', 'AE', 'QA', 'KW', 'OM', 'BH', 'EG', 'MY', 'SG', 'GB', 'US', 'CA', 'AU', 'IN', 'PK'];
const COUNTRY_ALL = ['AF', 'AL', 'DZ', 'AD', 'AO', 'AG', 'AR', 'AM', 'AU', 'AT', 'AZ', 'BS', 'BH', 'BD', 'BB', 'BY', 'BE', 'BZ', 'BJ', 'BT', 'BO', 'BA', 'BW', 'BR', 'BN', 'BG', 'BF', 'BI', 'CV', 'KH', 'CM', 'CA', 'CF', 'TD', 'CL', 'CN', 'CO', 'KM', 'CG', 'CD', 'CR', 'CI', 'HR', 'CU', 'CY', 'CZ', 'DK', 'DJ', 'DM', 'DO', 'EC', 'EG', 'SV', 'GQ', 'ER', 'EE', 'SZ', 'ET', 'FJ', 'FI', 'FR', 'GA', 'GM', 'GE', 'DE', 'GH', 'GR', 'GD', 'GT', 'GN', 'GW', 'GY', 'HT', 'HN', 'HK', 'HU', 'IS', 'IN', 'ID', 'IR', 'IQ', 'IE', 'IL', 'IT', 'JM', 'JP', 'JO', 'KZ', 'KE', 'KI', 'XK', 'KW', 'KG', 'LA', 'LV', 'LB', 'LS', 'LR', 'LY', 'LI', 'LT', 'LU', 'MO', 'MG', 'MW', 'MY', 'MV', 'ML', 'MT', 'MH', 'MR', 'MU', 'MX', 'FM', 'MD', 'MC', 'MN', 'ME', 'MA', 'MZ', 'MM', 'NA', 'NR', 'NP', 'NL', 'NZ', 'NI', 'NE', 'NG', 'KP', 'MK', 'NO', 'OM', 'PK', 'PW', 'PS', 'PA', 'PG', 'PY', 'PE', 'PH', 'PL', 'PT', 'PR', 'QA', 'RO', 'RU', 'RW', 'KN', 'LC', 'VC', 'WS', 'SM', 'ST', 'SA', 'SN', 'RS', 'SC', 'SL', 'SG', 'SK', 'SI', 'SB', 'SO', 'ZA', 'KR', 'SS', 'ES', 'LK', 'SD', 'SR', 'SE', 'CH', 'SY', 'TW', 'TJ', 'TZ', 'TH', 'TL', 'TG', 'TO', 'TT', 'TN', 'TR', 'TM', 'TV', 'UG', 'UA', 'AE', 'GB', 'US', 'UY', 'UZ', 'VU', 'VA', 'VE', 'VN', 'YE', 'ZM', 'ZW'];
const regionName = c => { if(c==='ZZ') return t('other'); try{ return new Intl.DisplayNames([LOCALE[L]],{type:'region'}).of(c); }catch(e){ return c; } };
function countryOptions(sel){
  const coll = (()=>{ try{ return new Intl.Collator(LOCALE[L]); }catch(e){ return {compare:(a,b)=>a<b?-1:a>b?1:0}; } })();
  const rest = COUNTRY_ALL.filter(c=>!COUNTRY_TOP.includes(c)).map(c=>[c,regionName(c)]).sort((a,b)=>coll.compare(a[1],b[1]));
  const o = ([c,n]) => `<option value="${c}" ${c===sel?'selected':''}>${esc(n)}</option>`;
  return `<optgroup label="${esc(t('c_common'))}">${COUNTRY_TOP.map(c=>o([c,regionName(c)])).join('')}</optgroup><optgroup label="${esc(t('c_all'))}">${rest.map(o).join('')}${o(['ZZ',t('other')])}</optgroup>`;
}

/* ---------- cart ---------- */
let cart = store.get('cart', []);
function saveCart(){ store.set('cart',cart); const b=document.getElementById('cartCount'); if(b){ const n=cart.reduce((a,x)=>a+x.q,0); b.textContent=num(n); b.hidden=!n; } }
function addCart(item){
  const f = cart.find(x=>x.k===item.k && x.id===item.id && x.v===item.v);
  if(f){ if(item.k==='book' && item.v==='print') f.q++; } else cart.push({...item,q:1});
  saveCart(); toast(t('added'));
}
const inCart = (k,id) => cart.some(x=>x.k===k&&x.id===id);
// a cart button that shows the item is in the cart: green, with a tick
const addedLabel = () => `<span class="tick" aria-hidden="true">${I.check}</span>${t('in_cart')}`;
function markAdded(b){ b.classList.add('added'); b.innerHTML = addedLabel(); b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); }
// a copy button that shows it worked: green with a tick and "Copied" for two seconds
function copyDone(b, msg){
  if(!b) return; if(!b.dataset.orig) b.dataset.orig = b.innerHTML;
  b.classList.add('added','copied'); b.innerHTML = `<span class="tick" aria-hidden="true">${I.check}</span>${t('c_copied')}`;
  b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); toast(msg || t('c_copied'));
  clearTimeout(b._ct); b._ct = setTimeout(()=>{ b.classList.remove('added','copied','pop'); b.innerHTML = b.dataset.orig; }, 2000);
}
function copyText(text, b, msg){ try{ navigator.clipboard.writeText(text); }catch(_){} copyDone(b, msg); }
const cartBtnInner = (k,id) => inCart(k,id) ? addedLabel() : t('add_cart');

/* ---------- toast & modal ---------- */
let toastT;
function toast(msg){
  const el=document.getElementById('toast'); el.textContent=msg; el.classList.add('show');
  clearTimeout(toastT); toastT=setTimeout(()=>el.classList.remove('show'),2200);
}
function modal(html){
  const m=document.getElementById('modal'), ob=m.querySelector('.box'), b=ob.cloneNode(false); ob.replaceWith(b); b.innerHTML=html; m.classList.add('open');
  const f=m.querySelector('.box button, .box a'); f&&f.focus();
}
function closeModal(){ document.getElementById('modal').classList.remove('open'); }

/* ---------- theme ---------- */
function applyTheme(){
  theme = mode==='auto' ? (devDark()?'dark':'light') : mode;
  const r=document.documentElement;
  r.setAttribute('data-theme',theme); r.setAttribute('data-theme-mode',mode); r.style.colorScheme = theme;
  const label = t('th_'+mode), nextL = t('th_'+({light:'dark',dark:'auto',auto:'light'})[mode]);
  const b=document.getElementById('themeBtn');
  if(b){ b.innerHTML = mode==='auto' ? I.auto : theme==='dark' ? I.moon : I.sun; b.title = `${t('theme')}: ${label} · ${nextL}`; b.setAttribute('aria-label', b.title); }
  const b2=document.getElementById('themeBtn2'); if(b2) b2.textContent = `${t('theme')}: ${label}`;
  const dark = theme==='dark';
  const mt=document.querySelector('meta[name=theme-color]'); if(mt) mt.content = document.body.classList.contains('kids') ? '#8FD8F7' : (dark?'#0A1828':'#153151');
}
function cycleTheme(){ mode = ({light:'dark',dark:'auto',auto:'light'})[mode]; store.set('theme2',mode); applyTheme(); toast(t('th_'+mode)); }

/* ---------- language ---------- */
function setLang(l){
  lang=l; L=LANGS.indexOf(l); store.set('lang',l);
  const r=document.documentElement; r.lang=l; r.dir = l==='ar'?'rtl':'ltr';
  document.title = t('academy');
  chrome(); render();
}

/* ---------- header, drawer, app bar, footer ---------- */
const NAV = ['programs','courses','kidsland','store','tutors','donate','admission'];
function chrome(){
  const r=document.documentElement; r.lang=lang; r.dir = lang==='ar'?'rtl':'ltr';
  const navLinks = NAV.map(k=>`<a href="#${k}" data-nav="${k}" class="${k==='kidsland'?'kids':''}">${t(k)}</a>`).join('');
  document.getElementById('top').innerHTML = `<div class="wrap">
    <a class="brand" href="#home" aria-label="${esc(t('academy'))}"><span class="light"><img src="img/wordmark.png" alt="${esc(t('academy'))}" width="139" height="44"></span>
      <span class="dark"><img src="img/mark-white.png" alt="" width="36" height="46"><span>Ad-Dirasah<small>Online Academy</small></span></span></a>
    <nav class="nav" aria-label="main">${navLinks}</nav>
    <div class="tools">
      <div class="lang" role="group" aria-label="Language">${[['bn','বাং'],['ar','ع'],['en','EN']].map(([c,l])=>`<button class="l-${c}" data-lang="${c}" aria-pressed="${c===lang}" lang="${c}">${l}</button>`).join('')}</div>
      <button class="icon-btn hide-sm" id="themeBtn" type="button"></button>
      <a class="icon-btn" href="#cart" aria-label="${t('cart')}">${I.cart}<span class="badge" id="cartCount" hidden>0</span></a>
      <a class="icon-btn hide-sm" href="#profile" aria-label="${t('profile')}">${I.user}</a>
      <button class="icon-btn menu-btn" id="menuBtn" type="button" aria-label="${t('menu')}" aria-expanded="false">${I.menu}</button>
    </div></div>`;
  const all = ['home',...NAV,'live','teachers','placement','profile','verify','about','faq','contact'];
  document.getElementById('drawer').innerHTML = `<div class="scrim" data-close></div><nav aria-label="${t('menu')}">
    <button class="icon-btn x" type="button" data-close aria-label="${t('close')}">${I.x}</button>
    ${all.map(k=>`<a href="#${k}" data-nav="${k}">${k==='builder'?t('builder'):t(k)}</a>`).join('')}
    <button class="btn ghost" id="themeBtn2" type="button" style="margin-block-start:12px">${t('theme')}</button></nav>`;
  document.getElementById('appbar').innerHTML = [['home','home','home'],['courses','book','courses'],['kidsland','star','kids'],['store','cart','store'],['profile','user','me']]
    .map(([h,ic,l])=>`<a href="#${h}" data-nav="${h}">${I[ic]}<span>${t(l)}</span></a>`).join('');
  document.getElementById('foot').innerHTML = `<div class="wrap">
    <div class="fb"><img src="img/mark-white.png" alt="${esc(t('academy'))}" width="92" height="116"><p>${t('foot_about')}</p>
      <p style="margin-block-start:14px"><a href="${waLink()}" target="_blank" rel="noopener" style="display:inline-flex;gap:8px;align-items:center"><span style="width:20px;height:20px;display:inline-flex">${I.wa}</span><span dir="ltr">${D.WHATSAPP}</span></a></p>
      <p class="small" style="margin-block:16px 8px;opacity:.85">${t('follow')}</p>${socialRow()}</div>
    <div><h4>${t('learn_h')}</h4>${['programs','courses','live','kidsland','tutors'].map(k=>`<a href="#${k}">${t(k)}</a>`).join('')}</div>
    <div><h4>${t('academy_h')}</h4>${['about','teachers','placement','store','donate'].map(k=>`<a href="#${k}">${t(k)}</a>`).join('')}</div>
    <div><h4>${t('help_h')}</h4>${['admission','faq','verify','contact'].map(k=>`<a href="#${k}">${t(k)}</a>`).join('')}
      <label class="small" for="curSel" style="display:block;margin-block:12px 6px">${t('currency')}</label>
      <select id="curSel" class="cursel"><option value="BDT">৳ BDT</option><option value="USD">$ USD</option></select></div>
    <div class="legal"><span>${t('rights')}</span><span class="legal-links">${['privacy','terms','refund'].map(k=>`<a href="#${k}">${t(k)}</a>`).join('')}</span><span>${t('sample')}</span></div></div>`;
  document.getElementById('curSel').value = currency();
  applyTheme(); saveCart();
}

/* ---------- router ---------- */
const PREFIX = ['course-','program-','book-','kid-','learn-','project-','checkout-','teacher-','dept-'];
function parse(){
  const h = decodeURIComponent(location.hash.slice(1)) || 'home';
  for(const p of PREFIX) if(h.startsWith(p)) return [p.slice(0,-1), h.slice(p.length)];
  return [h, null];
}
function render(){
  const [name, arg] = parse();
  const fn = PAGE[name] || PAGE.notfound;
  let out;
  try{ out = fn(arg) || PAGE.notfound(); }catch(e){ console.error(e); out = PAGE.notfound(); }
  const kids = !!out.kids;
  document.body.classList.toggle('kids', kids); document.body.classList.remove('bb-on');
  const old = document.getElementById('app'), main = old.cloneNode(false); // fresh node drops the last page's listeners
  old.replaceWith(main);
  main.innerHTML = out.h;
  document.title = (out.title ? out.title+' — ' : '') + t('academy');
  const navKey = out.nav || name;
  document.querySelectorAll('[data-nav]').forEach(a=>a.classList.toggle('on', a.dataset.nav===navKey));
  document.getElementById('drawer').classList.remove('open');
  if(!out.keepScroll) window.scrollTo(0,0);
  applyTheme();
  out.on && out.on(main);
}

/* ---------- PWA install ---------- */
let deferred = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; if(!store.get('instDismiss',false)) setTimeout(()=>document.getElementById('instBar')?.classList.add('show'), 4000); });
addEventListener('appinstalled', () => { deferred=null; document.getElementById('instBar')?.classList.remove('show'); });
async function install(){
  if(deferred){ deferred.prompt(); try{ await deferred.userChoice; }catch(e){} deferred=null; document.getElementById('instBar')?.classList.remove('show'); return; }
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  modal(`<h3>${t('inst_title')}</h3><p class="muted">${ios ? t('inst_ios') : t('inst_na')}</p><div class="acts"><button class="btn" data-close>${t('ok')}</button></div>`);
}

/* ---------- global events ---------- */
/* ---------- placeholders: every empty box gets a hint (in the page language) ---------- */
const PH_BY_ID = {
  lname:'ph_name', cname:'ph_name', aname:'ph_name',
  lemail:'ph_email', cemail:'ph_email', aemail:'ph_email',
  cwa:'ph_phone', cwa2:'ph_phone', awa:'ph_phone',
  dfrom:'ph_mfs', mfrom:'ph_mfs', dtrx:'ph_trx', mtrx:'ph_trx',
  lpass:'ph_pass', damt:'ph_amt', caddr:'ph_addr', 'b-title':'ph_ctitle',
  'e-title':'ph_ititle', 'e-url':'ph_url', 'e-dur':'ph_dur', 'e-pass':'ph_passmark', 'e-inst':'ph_inst',
  atext:'ph_answer', anote:'ph_note', cmsg:'ph_msg', vno:'ph_cert'
};
function fillPlaceholders(root=document){
  root.querySelectorAll('input:not([placeholder]),textarea:not([placeholder]),input[placeholder=""],textarea[placeholder=""]').forEach(el => {
    const ty = (el.type||'text').toLowerCase();
    if(['radio','checkbox','file','hidden','range','submit','button','color','datetime-local','date','time'].includes(ty)) return;
    let k = PH_BY_ID[el.id];
    if(!k) k = ty==='email' ? 'ph_email' : ty==='tel' ? 'ph_phone' : ty==='url' ? 'ph_url' : ty==='number' ? 'ph_num' : ty==='password' ? 'ph_pass' : el.tagName==='TEXTAREA' ? 'ph_long' : 'ph_text';
    el.placeholder = t(k);
  });
}
let phQueued = false;
const phObs = new MutationObserver(() => { if(phQueued) return; phQueued = true; setTimeout(() => { phQueued = false; fillPlaceholders(); }, 0); });
function boot(){
  phObs.observe(document.body, {childList:true, subtree:true}); fillPlaceholders();
  document.addEventListener('click', e => {
    const sk = e.target.closest('a.sr[href="#app"]'); if(sk){ e.preventDefault(); const m=document.getElementById('app'); m&&m.focus(); return; }
    const lb = e.target.closest('[data-lang]'); if(lb){ setLang(lb.dataset.lang); return; }
    if(e.target.closest('#themeBtn,#themeBtn2')){ cycleTheme(); return; }
    if(e.target.closest('#menuBtn')){ document.getElementById('drawer').classList.add('open'); document.querySelector('#drawer a')?.focus(); return; }
    if(e.target.closest('[data-close]')){ document.getElementById('drawer').classList.remove('open'); closeModal(); return; }
    if(e.target.closest('[data-install]')){ install(); return; }
    if(e.target.closest('#instLater')){ store.set('instDismiss',true); document.getElementById('instBar').classList.remove('show'); return; }
    const ac = e.target.closest('[data-add]');
    if(ac){ const [k,id,v] = ac.dataset.add.split('|'); addCart({k,id,v:v||''}); markAdded(ac); return; }
  });
  document.addEventListener('change', e => { if(e.target.id==='curSel'){ cur=e.target.value; store.set('cur',cur); render(); } });
  document.addEventListener('keydown', e => { if(e.key==='Escape'){ closeModal(); document.getElementById('drawer').classList.remove('open'); } });
  matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', () => { if(mode==='auto') applyTheme(); });
  addEventListener('hashchange', render);
  addEventListener('claude:export', e => {
    try{ e.detail.setRows('#app', D.COURSES.map(c=>({Course:tx(c.t), Program:tx(prog(c.p).name), Format:c.f==='live'?t('f_live'):t('f_rec'), Months:c.m, Price:money(c.bdt,c.usd)}))); }catch(_){}
  });
  document.getElementById('instBar').innerHTML = `<img src="img/icon-192.png" alt=""><div>${t('inst_bar')}</div><button class="btn gold sm" data-install>${t('inst_btn')}</button><button class="icon-btn" id="instLater" style="border-color:rgba(255,255,255,.3);color:#fff" aria-label="${t('inst_later')}">${I.x}</button>`;
  const hot = window.claude?.hot;
  const start = d => { chrome(); render(); if(d && d.hash===location.hash && Array.isArray(d.f)) d.f.forEach(([id,v])=>{ const e=document.getElementById(id); if(!e) return;
      if(/checkbox|radio/.test(e.type)){ if(e.checked!==v) e.click(); } else if(e.value!==v){ e.value=v; e.dispatchEvent(new Event('input',{bubbles:true})); e.dispatchEvent(new Event('change',{bubbles:true})); } }); };
  if(hot){ try{ hot.snapshot(()=>({hash:location.hash, f:[...document.querySelectorAll('#app input,#app textarea,#app select')].filter(e=>e.id && !/password|file/.test(e.type)).map(e=>[e.id,/checkbox|radio/.test(e.type)?e.checked:e.value])})); }catch(e){} }
  if(hot && hot.ready) hot.ready(start); else start(null);
  if('serviceWorker' in navigator && location.protocol==='https:' && !/claude\.(ai|site)|claudeusercontent/.test(location.hostname)){
    try{ navigator.serviceWorker.register('sw.js').catch(()=>{}); }catch(e){}
  }
}

return { socialRow, bookLang, ill, D, I, t, tx, num, esc, money, priceOf, promo, priceHTML, countryOptions, regionName, currency, store, pattern, STAR, prog, course, teacher, kid, book,
  isTutor, teachesCourses, TEACH_KIND, thumb, courseCard, progCore, progExtra, progBonus, bookCover, bookCard, ph, waLink, sampleNote, addCart, inCart, markAdded, cartBtnInner, copyText, cart:()=>cart, setCart:c=>{cart=c;saveCart();},
  toast, modal, closeModal, render, boot, lang:()=>lang, L:()=>L, LOCALE:()=>LOCALE[L] };
})();
