/* Accounts with Supabase Auth (email and password), using its web address directly.
   Only the public key is used. The session stays on this device (localStorage doa_auth). */
window.DOA_AUTH = (() => {
const C = window.DOA_CONFIG || {};
const URL0 = (C.supabaseUrl||'').replace(/\/+$/,''), KEY = C.supabaseKey || '';
/* the Claude preview blocks every call to other sites, so accounts only run on the real site */
const preview = /(^|\.)claude\.(ai|site)$|claudeusercontent/.test(location.hostname);
const on = !!(URL0 && KEY) && !preview;
const SK = 'doa_auth';
const H = tok => { const h = { apikey:KEY, 'Content-Type':'application/json' }; if(tok) h.Authorization = 'Bearer '+tok; else if(!/^sb_/.test(KEY)) h.Authorization = 'Bearer '+KEY; return h; };
let sess = null; try{ sess = JSON.parse(localStorage.getItem(SK)||'null'); }catch(e){}
const save = s => { sess = s; try{ s ? localStorage.setItem(SK, JSON.stringify(s)) : localStorage.removeItem(SK); }catch(e){} };
const keep = d => save({ access_token:d.access_token, refresh_token:d.refresh_token, expires_at: d.expires_at || Math.floor(Date.now()/1000)+(d.expires_in||3600), user:d.user || (sess&&sess.user) || null });

/* every failure comes back as one of these codes, so the page can say it in three languages */
function code(st, j){
  const m = ((j && (j.error_code || j.code || j.msg || j.message || j.error_description || j.error)) || '') + '';
  if(/email_not_confirmed|not confirmed/i.test(m)) return 'unconfirmed';
  if(/invalid_credentials|invalid login/i.test(m)) return 'wrong';
  if(/user_already_exists|already registered|already exists/i.test(m)) return 'exists';
  if(/weak_password|password should/i.test(m)) return 'weak';
  if(/same_password|different from the old/i.test(m)) return 'same';
  if(/rate|too many|over_email_send_rate_limit|429/i.test(m) || st===429) return 'rate';
  if(/expired|invalid.*token|otp_expired/i.test(m)) return 'expired';
  return 'other';
}
async function call(path, body, method, tok){
  if(!on) throw { code:'off' };
  let r;
  try{ r = await fetch(URL0+'/auth/v1/'+path, { method:method||'POST', headers:H(tok), body: body ? JSON.stringify(body) : undefined }); }
  catch(e){ throw { code:'network' }; }
  let j = null; try{ j = await r.json(); }catch(e){}
  if(!r.ok) throw { code:code(r.status, j) };
  return j || {};
}
const back = () => location.origin + location.pathname;

async function token(){                                  /* a fresh access token, or null */
  if(!sess) return null;
  if(sess.expires_at - 60 > Date.now()/1000) return sess.access_token;
  try{ keep(await call('token?grant_type=refresh_token', { refresh_token:sess.refresh_token })); return sess.access_token; }
  catch(e){ if(e.code!=='network') save(null); return null; }
}

const api = {
  on, preview, link:null, user: () => sess && sess.user,
  async signUp(email, password, meta){
    const j = await call('signup?redirect_to='+encodeURIComponent(back()), { email, password, data:meta });
    if(j.access_token){ keep(j); return { in:true }; }
    if(j.user && Array.isArray(j.user.identities) && !j.user.identities.length) throw { code:'exists' };
    return { confirm:true };                                /* Supabase sent a confirmation email */
  },
  async signIn(email, password){ keep(await call('token?grant_type=password', { email, password })); return sess.user; },
  async signOut(){ const t = await token(); save(null); if(t) try{ await call('logout', null, 'POST', t); }catch(e){} },
  async resend(email){ await call('resend', { type:'signup', email, options:{ email_redirect_to: back() } }); },
  async recover(email){ await call('recover?redirect_to='+encodeURIComponent(back()), { email }); },
  async setPassword(password){ const t = await token(); if(!t) throw { code:'expired' }; const j = await call('user', { password }, 'PUT', t); if(j && j.id) sess.user = j, save(sess); },
  async profile(){
    const t = await token(); if(!t || !sess.user) return null;
    try{ const r = await fetch(URL0+'/rest/v1/profiles?select=full_name,gender,birth_date,role,created_at&id=eq.'+sess.user.id, { headers:H(t) }); if(!r.ok) return null; return (await r.json())[0] || null; }
    catch(e){ return null; }
  },
  /* links in Supabase's emails come back with the session after #: keep it and say where to go */
  fromLink(){
    const h = location.hash.slice(1);
    if(!/(^|&)(access_token|error_code)=/.test(h)) return null;
    const p = new URLSearchParams(h), go = r => history.replaceState(null, '', location.pathname + location.search + r);
    if(p.get('error_code')){ go('#login'); return api.link = { error: p.get('error_code') }; }
    keep({ access_token:p.get('access_token'), refresh_token:p.get('refresh_token'), expires_at:Number(p.get('expires_at'))||0, expires_in:Number(p.get('expires_in'))||3600 });
    fetch(URL0+'/auth/v1/user', { headers:H(sess.access_token) }).then(r=>r.ok?r.json():null).then(u=>{ if(u){ sess.user = u; save(sess); if(window.APP) APP.render(); } }).catch(()=>{});
    const type = p.get('type') || 'signin'; go(type==='recovery' ? '#forgot' : '#profile');
    return api.link = { type };
  }
};
return api;
})();
