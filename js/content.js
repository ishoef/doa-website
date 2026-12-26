/* Live content from DOA Course Manager.
   The manager publishes items to Supabase (table site_items) or to a JSON file. This file reads them,
   lays them over the built-in sample in data.js, and keeps a copy on the device so the next visit opens at once.
   An item with the same id changes that item; hidden:true takes it off the site; a new id adds it. */
window.DOA_LIVE = (() => {
const D = window.DOA, C = window.DOA_CONFIG || {};
const LISTS = { programs:'PROGRAMS', courses:'COURSES', teachers:'TEACHERS', kids:'KIDS', books:'BOOKS', book_cats:'BOOK_CATS', projects:'PROJECTS', reviews:'REVIEWS' };
const SETTINGS = ['WHATSAPP','EMAIL','TELEGRAM','PAY_NUMBER','AUTHOR'];
const KEY = 'doa_live';
const base = JSON.parse(JSON.stringify(D));          /* the sample, kept so a removed override can come back */
const DEF = {                                           /* filled in for a brand-new item so no page breaks */
  COURSES:{ p:'arabic', f:'live', m:3, lv:0, w:'علم', tch:'', bdt:0, usd:0, les:0, t:['','',''], s:['','',''], u:[] },
  PROGRAMS:{ core:[], bonus:[], pc:'#1F4470', word:'علم', icon:'book', name:['','',''], short:['','',''], tag:['','',''], blurb:['','',''], subjects:[] },
  TEACHERS:{ pc:'#153151', ini:'', name:['','',''], role:['','',''], bio:['','',''], langs:['','',''], rate:0, teach:'courses' },
  KIDS:{ kc:'#FFD66B', ic:'book', age:[4,8], f:'live', les:0, bdt:0, usd:0, tch:'', t:['','',''], s:['','',''], u:[] },
  BOOKS:{ cat:'arabic', bc:'#153151', bk:'#D4AF5A', fmt:'ebook', ebdt:0, eusd:0, pages:0, ar:'كتاب', t:['','',''], sub:['','',''], d:['','',''] },
  PROJECTS:{ pc:'#1F4470', w:'خير', goal:0, raised:0, donors:0, t:['','',''], s:['','',''], about:[], impact:[], budget:[], who:[], updates:[], faq:[] },
  REVIEWS:{ c:'', stars:5, ini:'', pc:'#94815F', name:['','',''], from:['','',''], txt:['','',''] },
  BOOK_CATS:{}
};
let info = { source:'sample', at:null, count:0 };

/* bundle: { updated_at, settings:{...}, avail:{teacherId:{tz,week}}, courses:[...], programs:[...], ... } */
function apply(b){
  if(!b || typeof b!=='object') return false;
  let n = 0;
  for(const [k, L] of Object.entries(LISTS)){
    const tup = L==='BOOK_CATS';                       /* book categories are kept as [id, [bn,ar,en]] */
    const list = JSON.parse(JSON.stringify(base[L] || [])).map(x => tup ? { id:x[0], name:x[1] } : x);
    const items = Array.isArray(b[k]) ? b[k] : [];
    for(const it of items){
      if(!it || !it.id) continue; n++;
      const i = list.findIndex(x=>x.id===it.id);
      if(it.hidden){ if(i>=0) list.splice(i,1); continue; }
      if(i>=0) Object.assign(list[i], it);
      else list.push(Object.assign(JSON.parse(JSON.stringify(DEF[L]||{})), (L==='COURSES' && !it.img) ? { noimg:true } : {}, it));
    }
    if(items.some(x=>x && typeof x.order==='number')) list.sort((a,b)=>(a.order??999)-(b.order??999));
    D[L].splice(0, D[L].length, ...(tup ? list.map(x=>[x.id, x.name||['','','']]) : list));              /* same array, so every page sees the change */
  }
  /* keep links between items whole: a course whose teacher or program was removed gets the first one */
  const has = (L,id) => D[L].some(x=>x.id===id), first = L => (D[L][0]||{}).id;
  for(const L of ['COURSES','KIDS']) for(const c of D[L]){ if(!has('TEACHERS',c.tch)) c.tch = first('TEACHERS'); }
  for(const c of D.COURSES){ if(!has('PROGRAMS',c.p)) c.p = first('PROGRAMS'); }
  for(const p of D.PROGRAMS){ for(const k of ['core','bonus']) if(Array.isArray(p[k])) p[k] = p[k].filter(id=>has('COURSES',id)); }
  const st = b.settings || {};
  for(const s of SETTINGS) D[s] = (st[s]!==undefined && st[s]!=='') ? st[s] : base[s];
  if(b.avail && typeof b.avail==='object') D.AVAIL = Object.assign(JSON.parse(JSON.stringify(base.AVAIL||{})), b.avail);
  if(b.updated_at) info.at = b.updated_at;
  info.count = n;
  return true;
}

/* Supabase rows: { collection, id, data, sort } ; collection 'settings' and 'avail' hold one row per key */
function fromRows(rows){
  const b = { settings:{}, avail:{} };
  for(const r of rows||[]){
    const d = Object.assign({}, r.data||{}, { id:r.id });
    if(r.collection==='settings'){ b.settings[r.id] = (r.data||{}).value; continue; }
    if(r.collection==='avail'){ b.avail[r.id] = r.data; continue; }
    if(!LISTS[r.collection]) continue;
    if(typeof r.sort==='number' && d.order===undefined) d.order = r.sort;
    (b[r.collection] = b[r.collection] || []).push(d);
    if(r.updated_at && (!b.updated_at || r.updated_at > b.updated_at)) b.updated_at = r.updated_at;
  }
  return b;
}

async function fetchLive(){
  if(C.supabaseUrl && C.supabaseKey){
    const u = C.supabaseUrl.replace(/\/+$/,'') + '/rest/v1/site_items?select=collection,id,data,sort,updated_at&published=eq.true&order=sort.asc';
    const h = { apikey:C.supabaseKey }; if(!/^sb_/.test(C.supabaseKey)) h.Authorization = 'Bearer '+C.supabaseKey; /* new publishable keys go in apikey only */
    const r = await fetch(u, { headers:h });
    if(!r.ok) throw new Error('supabase '+r.status);
    return { b:fromRows(await r.json()), src:'supabase' };
  }
  if(C.contentFile){
    const r = await fetch(C.contentFile + (C.contentFile.includes('?')?'&':'?') + 't=' + Date.now(), { cache:'no-store' });
    if(!r.ok) throw new Error('file '+r.status);
    return { b:await r.json(), src:'file' };
  }
  return null;
}

const preview = /(^|\.)claude\.(ai|site)$|claudeusercontent/.test(location.hostname);   /* the preview cannot reach other sites */
const configured = !preview && !!((C.supabaseUrl && C.supabaseKey) || C.contentFile);
let cached = null;
try{ cached = JSON.parse(localStorage.getItem(KEY) || 'null'); }catch(e){}
if(configured && cached && cached.b){ apply(cached.b); info.source = cached.src+' (saved copy)'; }
else if(!configured){ try{ localStorage.removeItem(KEY); }catch(e){} }

/* start(boot): open at once from the saved copy; on a first visit wait up to 1.5 seconds for the live content */
function start(boot){
  if(!configured){ boot(); return; }
  let booted = false; const go = () => { if(!booted){ booted = true; boot(); } };
  if(cached) go(); else setTimeout(go, 1500);
  fetchLive().then(res => {
    if(!res) return go();
    const s = JSON.stringify(res.b), same = cached && JSON.stringify(cached.b)===s;
    try{ localStorage.setItem(KEY, JSON.stringify({ b:res.b, src:res.src, at:Date.now() })); }catch(e){}
    apply(res.b); info.source = res.src;
    if(booted && !same && window.APP) APP.render(); else go();
  }).catch(() => go());
}

return { apply, fromRows, start, info:()=>({ ...info, configured }), sample:()=>JSON.parse(JSON.stringify(base)) };
})();
