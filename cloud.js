/* Neta İş Mərkəzi — Supabase bağlantısı (giriş, baza, fayllar, Claude oxuma) */
(function(){
const URL_='https://bjkhzbnsjeejtbgusviw.supabase.co';
const KEY='sb_publishable_og-lyPDxzS5uLXYZPgRVFg_6H-WAOIs';
const sb=window.supabase.createClient(URL_,KEY,{auth:{persistSession:true,autoRefreshToken:true}});
window.__sb=sb;
let session=null,readyRes;const ready=new Promise(r=>readyRes=r);

/* ---------- giriş ekranı ---------- */
const css=`#lg{position:fixed;inset:0;z-index:50;background:linear-gradient(160deg,#0b3d91,#1f6fe5);display:flex;align-items:center;justify-content:center;padding:20px;font:16px/1.45 Inter,system-ui,sans-serif}
#lg .bx{width:100%;max-width:380px;background:var(--card,#fff);color:var(--ink,#0d1b2e);border-radius:26px;padding:26px 22px;box-shadow:0 20px 60px rgba(0,0,0,.3)}
#lg .lo{display:flex;align-items:center;gap:12px;margin-bottom:18px}#lg .lo b{font-size:21px}#lg .lo small{display:block;color:var(--mut,#6b7a90);font-size:13px}
#lg label{display:block;margin:10px 0 0;font-size:13px;font-weight:600;color:var(--mut,#6b7a90)}
#lg input{width:100%;box-sizing:border-box;min-height:48px;border-radius:14px;border:1px solid var(--line,#e6ecf4);background:var(--soft,#f3f6fb);color:inherit;padding:0 14px;font:inherit;margin-top:4px}
#lg button.go{width:100%;min-height:52px;border:0;border-radius:16px;background:#0b3d91;color:#fff;font:700 16px Inter,sans-serif;margin-top:18px;cursor:pointer}
#lg .sw{background:none;border:0;color:var(--bl,#1f6fe5);font:600 14px Inter,sans-serif;margin-top:14px;cursor:pointer;width:100%}
#lg .er{color:#e0453a;font-size:14px;margin-top:10px;min-height:20px}#lg .ok{color:#10a05c}
#nm{position:fixed;inset:0;z-index:40;background:rgba(5,15,30,.5);display:flex;align-items:flex-start;justify-content:center;padding-top:12vh}
#nm .bx{background:var(--card,#fff);color:var(--ink,#111);border-radius:22px;padding:18px;width:min(360px,90vw)}#nm button{width:100%;min-height:46px;border-radius:14px;border:0;margin-top:8px;font:600 15px Inter,sans-serif;cursor:pointer;background:var(--soft,#eee);color:inherit}#nm .x{background:#e0453a;color:#fff}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const LOGO='<svg viewBox="0 0 100 100" width="46" height="46"><rect width="100" height="100" rx="18" fill="#0b3d91"/><g fill="#fff" transform="translate(14 14) scale(.72)"><polygon points="8,92 92,92 92,40 80,28 80,80 20,80 20,20 60,20 48,8 8,8"/><polygon points="20,70 20,52 70,2 84,2"/><polygon points="36,80 54,80 98,34 98,16"/></g></svg>';
let signup=false;
function showLogin(msg,ok){let d=document.getElementById('lg');if(!d){d=document.createElement('div');d.id='lg';document.body.appendChild(d)}
  d.innerHTML=`<form class="bx" autocomplete="on"><div class="lo">${LOGO}<div><b>Neta İş Mərkəzi</b><small>${signup?'Yeni hesab yaradın':'Hesabınıza daxil olun'}</small></div></div>
  ${signup?'<label>Ad, soyad<input id="lgn" type="text" autocomplete="name" required></label>':''}
  <label>E-poçt<input id="lge" type="email" autocomplete="username" required></label>
  <label>Şifrə<input id="lgp" type="password" autocomplete="${signup?'new-password':'current-password'}" minlength="6" required></label>
  ${signup?'<label>Şifrəni təkrarlayın<input id="lgp2" type="password" autocomplete="new-password" minlength="6" required></label>':''}
  <div class="er ${ok?'ok':''}">${msg||''}</div>
  <button class="go" type="submit">${signup?'Hesab yarat':'Daxil ol'}</button>
  <button class="sw" type="button">${signup?'Hesabım var — daxil ol':'İlk dəfədir? Hesab yaradın'}</button></form>`;
  const f=d.querySelector('form');d.querySelector('.sw').onclick=()=>{signup=!signup;showLogin()};
  f.onsubmit=async e=>{e.preventDefault();const em=d.querySelector('#lge').value.trim(),pw=d.querySelector('#lgp').value,er=d.querySelector('.er'),b=d.querySelector('.go');er.className='er';
    if(signup&&pw!==d.querySelector('#lgp2').value){er.textContent='Şifrələr eyni deyil';return}
    b.disabled=true;b.textContent='Gözləyin…';
    try{if(signup){const ad=d.querySelector('#lgn').value.trim();const {data,error}=await sb.auth.signUp({email:em,password:pw,options:{data:{ad},emailRedirectTo:location.origin+location.pathname}});if(error)throw error;
        if(!data.session){signup=false;showLogin('Hesab yaradıldı. E-poçtunuza məktub gəldi — linkə basın, sonra burada daxil olun. Daxil olandan sonra sorğunuz adminə gedəcək.',true);return}}
      else{const {error}=await sb.auth.signInWithPassword({email:em,password:pw});if(error)throw error}
    }catch(err){const m=String(err&&err.message||err);er.textContent=/Invalid login/i.test(m)?'E-poçt və ya şifrə səhvdir':/not confirmed/i.test(m)?'E-poçt hələ təsdiqlənməyib — məktubdakı linkə basın':/already registered/i.test(m)?'Bu e-poçtla hesab var — daxil olun':/rate limit/i.test(m)?'Çox cəhd oldu, bir az sonra yenidən yoxlayın':m;b.disabled=false;b.textContent=signup?'Hesab yarat':'Daxil ol'}};
  setTimeout(()=>{const i=d.querySelector('#lge');if(i)i.focus()},50)}
function hideLogin(){const d=document.getElementById('lg');if(d)d.remove()}
const esc=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let isAdmin=false,started=false,waitT=null;
function showWait(em,blocked){let d=document.getElementById('lg');if(!d){d=document.createElement('div');d.id='lg';document.body.appendChild(d)}
  d.innerHTML=`<div class="bx"><div class="lo">${LOGO}<div><b>Neta İş Mərkəzi</b><small>${esc(em)}</small></div></div>
  ${blocked?'<p style="margin:0 0 6px"><b>Girişiniz bağlanıb.</b></p><p style="margin:0;color:var(--mut,#6b7a90)">Bu hesabla proqrama giriş admin tərəfindən dayandırılıb.</p>'
   :'<p style="margin:0 0 6px;font-size:18px"><b>⏳ Sorğunuz göndərildi</b></p><p style="margin:0;color:var(--mut,#6b7a90)">Admin təsdiqləyən kimi proqram avtomatik açılacaq. Bu səhifəni bağlaya, sonra yenidən aça bilərsiniz.</p>'}
  ${blocked?'':'<button class="go" type="button" data-w="r">Yenidən yoxla</button>'}<button class="sw" type="button" data-w="o">Çıxış</button></div>`;
  d.onclick=async e=>{const w=e.target.dataset&&e.target.dataset.w;if(w==='r')check(session);if(w==='o'){await sb.auth.signOut();location.reload()}};
  clearTimeout(waitT);if(!blocked)waitT=setTimeout(()=>check(session),20000)}
async function check(s){session=s;if(!s){showLogin();return}
  const md=s.user.user_metadata||{};
  const {data,error}=await sb.rpc('menim_statusum',{p_ad:md.ad||null});
  if(error||!data){showLogin('Serverə qoşulmaq olmadı — interneti yoxlayıb yenidən daxil olun.');session=null;await sb.auth.signOut();return}
  if(data.status!=='tesdiqli'){showWait(s.user.email,data.status==='bagli');return}
  clearTimeout(waitT);isAdmin=!!data.admin;window.netaUser={email:s.user.email,ad:data.ad||md.ad||s.user.email.split('@')[0],admin:isAdmin};hideLogin();if(!started){started=true;readyRes();if(isAdmin)adminPoll()}}

/* ---------- istifadəçilər (yalnız admin) ---------- */
const ucss=`#ub{position:fixed;top:10px;right:10px;z-index:35;background:#e0453a;color:#fff;border:0;border-radius:999px;padding:8px 14px;font:700 14px Inter,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.25);cursor:pointer}
#up{position:fixed;inset:0;z-index:45;background:rgba(5,15,30,.5);display:flex;align-items:flex-start;justify-content:center;padding:8vh 12px 12px;overflow:auto}
#up .bx{background:var(--card,#fff);color:var(--ink,#111);border-radius:22px;padding:18px;width:min(520px,100%)}
#up .u{border:1px solid var(--line,#e6ecf4);border-radius:16px;padding:12px;margin-top:10px}
#up .u .t{display:flex;justify-content:space-between;gap:8px;align-items:center}#up .u small{color:var(--mut,#6b7a90)}
#up .pl{font:700 12px Inter,sans-serif;border-radius:999px;padding:3px 9px;white-space:nowrap}
#up .r{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}#up .r button,#up .cl{min-height:40px;border-radius:12px;border:0;padding:0 14px;font:600 14px Inter,sans-serif;cursor:pointer;background:var(--soft,#eee);color:inherit}
#up .ok{background:#10a05c!important;color:#fff!important}#up .no{background:#e0453a!important;color:#fff!important}#up .cl{width:100%;margin-top:14px}`;
const us=document.createElement('style');us.textContent=ucss;document.head.appendChild(us);
const PL={gozleyir:['Gözləyir','#fff3d6','#9a6b00'],tesdiqli:['Təsdiqli','#dcf5e8','#0b7a45'],bagli:['Bağlı','#fde3e1','#b3261e']};
async function adminPoll(){try{const {data}=await sb.rpc('uzv_siyahisi');const n=(data||[]).filter(u=>u.status==='gozleyir').length;let b=document.getElementById('ub');
  if(n&&!b){b=document.createElement('button');b.id='ub';b.onclick=()=>usersPanel();document.body.appendChild(b)}if(b){if(n)b.textContent=`🔔 ${n} yeni sorğu`;else b.remove()}}catch(_){}
  setTimeout(adminPoll,60000)}
async function usersPanel(){let d=document.getElementById('up');if(!d){d=document.createElement('div');d.id='up';document.body.appendChild(d)}
  d.innerHTML='<div class="bx"><b>İstifadəçilər</b><p style="color:var(--mut)">Yüklənir…</p></div>';
  const {data,error}=await sb.rpc('uzv_siyahisi');if(error){d.querySelector('p').textContent=error.message;return}
  const me=session.user.email.toLowerCase();
  d.innerHTML=`<div class="bx"><b style="font-size:18px">İstifadəçilər</b><p style="margin:4px 0 0;font-size:13px;color:var(--mut,#6b7a90)">Yeni işçi saytda "Hesab yaradın" ilə qeydiyyatdan keçir, burada təsdiqləyirsiniz.</p>
  ${(data||[]).map(u=>{const p=PL[u.status]||PL.gozleyir,self=u.email.toLowerCase()===me,e=esc(u.email);
   const btn=self?'<small>Siz</small>':u.status==='gozleyir'?`<button class="ok" data-a="tesdiq" data-e="${e}">✅ Təsdiqlə</button><button class="no" data-a="sil" data-e="${e}">❌ Rədd et</button>`
    :u.status==='tesdiqli'?`<button data-a="bagla" data-e="${e}">🚫 Girişi bağla</button><button data-a="${u.admin?'adminsiz':'admin'}" data-e="${e}">${u.admin?'Adminliyi götür':'Admin et'}</button>`
    :`<button class="ok" data-a="tesdiq" data-e="${e}">Yenidən aç</button><button class="no" data-a="sil" data-e="${e}">Sil</button>`;
   return `<div class="u"><div class="t"><div><b>${esc(u.ad||'Adsız')}</b>${u.admin?' <small>· admin</small>':''}<br><small>${e} · ${new Date(u.created_at).toLocaleDateString('az-AZ')}</small></div><span class="pl" style="background:${p[1]};color:${p[2]}">${p[0]}</span></div><div class="r">${btn}</div></div>`}).join('')}
  <button class="cl" data-a="c">Bağla</button></div>`;
  d.onclick=async ev=>{const a=ev.target.dataset&&ev.target.dataset.a,em=ev.target.dataset&&ev.target.dataset.e;if(ev.target===d||a==='c'){d.remove();adminPollOnce();return}if(!a||!em)return;
    if((a==='sil'||a==='bagla')&&!confirm(a==='sil'?em+' silinsin?':em+' üçün giriş bağlansın?'))return;
    const args={p_email:em};if(a==='tesdiq')args.p_status='tesdiqli';if(a==='bagla')args.p_status='bagli';if(a==='admin')args.p_admin=true;if(a==='adminsiz')args.p_admin=false;if(a==='sil')args.p_sil=true;
    ev.target.disabled=true;const {error:er}=await sb.rpc('uzv_deyis',args);if(er)alert(er.message);usersPanel()}}
async function adminPollOnce(){try{const {data}=await sb.rpc('uzv_siyahisi');const n=(data||[]).filter(u=>u.status==='gozleyir').length,b=document.getElementById('ub');if(b){if(n)b.textContent=`🔔 ${n} yeni sorğu`;else b.remove()}}catch(_){}}
sb.auth.getSession().then(({data})=>check(data.session));
let lastUid=null;sb.auth.onAuthStateChange((ev,s)=>{const uid=s&&s.user&&s.user.id;if(ev==='SIGNED_IN'&&uid!==lastUid){lastUid=uid;if(!session)check(s)}if(ev==='SIGNED_OUT'){if(session){session=null;location.reload()}}if(s)session=s});
window.netaMenu=async()=>{if(!session)return;const d=document.createElement('div');d.id='nm';
  const draw=(st,msg)=>{d.innerHTML=`<div class="bx"><b>Hesab</b><p style="margin:6px 0 8px;color:var(--mut)">${session.user.email}</p>
  <b style="font-size:14px">Proqramda adınız</b><input id="nmad" value="${esc((window.netaUser||{}).ad||'')}" placeholder="Ad Soyad" style="width:100%;box-sizing:border-box;min-height:44px;border-radius:12px;border:1px solid var(--line);background:var(--soft);color:inherit;padding:0 12px;font:inherit;margin-top:4px"><button data-q="ad">Adı saxla</button><div style="height:10px"></div>
  <b style="font-size:14px">Claude (sənəd oxuma)</b><p style="margin:4px 0 6px;font-size:13px;color:var(--mut)">${st===null?'Yoxlanır…':st.connected?'Qoşulub ✓ (açar …'+st.tail+')':'Hələ qoşulmayıb'}</p>
  <input id="nmk" type="password" autocomplete="off" placeholder="API açarını yapışdırın (sk-ant-…)" style="width:100%;box-sizing:border-box;min-height:44px;border-radius:12px;border:1px solid var(--line);background:var(--soft);color:inherit;padding:0 12px;font:inherit">
  <button data-q="key">Açarı saxla</button><p style="font-size:13px;min-height:18px;margin:6px 0 0;color:${msg&&msg.ok?'#10a05c':'#e0453a'}">${msg?msg.t:''}</p>
  ${isAdmin?'<button data-q="users">👥 İstifadəçilər</button>':''}
  <button class="x" data-q="out">Çıxış</button><button data-q="c">Bağla</button></div>`};
  const status=async()=>{try{const {data}=await sb.functions.invoke('oxu',{body:{action:'keyStatus'}});return data||{connected:false}}catch(_){return {connected:false}}};
  draw(null);document.body.appendChild(d);let st=await status();draw(st);
  d.onclick=async e=>{const q=e.target.dataset&&e.target.dataset.q;if(e.target===d||q==='c')d.remove();if(q==='users'){d.remove();usersPanel();return}if(q==='out'){await sb.auth.signOut();location.reload()}
    if(q==='ad'){const v=d.querySelector('#nmad').value.trim();if(!v)return;const {error}=await sb.rpc('adimi_deyis',{p_ad:v});if(error){draw(st,{t:error.message});return}window.netaUser.ad=v;location.reload();return}
    if(q==='key'){const k=d.querySelector('#nmk').value.trim();if(!k)return;e.target.textContent='Yoxlanır…';e.target.disabled=true;
      const {data,error}=await sb.functions.invoke('oxu',{body:{action:'setKey',key:k}});let m='Alınmadı';if(error){try{m=(await error.context.json()).error||m}catch(_){}draw(st,{t:m})}else{st={connected:true,tail:data.tail};draw(st,{t:'Açar saxlandı və yoxlandı ✓',ok:true})}}}};

/* ---------- baza (qeydler cədvəli) ---------- */
const cache={},subs={};// coll -> Map(id->data)
const split=p=>{const i=p.indexOf('/');return [p.slice(0,i),p.slice(i+1)]};
const notify=c=>(subs[c]||[]).forEach(f=>{try{f()}catch(_){}});
const loaded={};
async function load(c){if(loaded[c])return loaded[c];loaded[c]=(async()=>{const m=new Map();let from=0;
  for(;;){const {data,error}=await sb.from('qeydler').select('id,data').eq('coll',c).range(from,from+999);if(error)throw error;data.forEach(r=>m.set(r.id,r.data));if(data.length<1000)break;from+=1000}
  cache[c]=m})();return loaded[c]}
let rt=null;function realtime(){if(rt)return;rt=sb.channel('qeydler').on('postgres_changes',{event:'*',schema:'public',table:'qeydler'},p=>{
  const r=p.eventType==='DELETE'?p.old:p.new;if(!r||!r.coll||!cache[r.coll])return;
  if(p.eventType==='DELETE')cache[r.coll].delete(r.id);else cache[r.coll].set(r.id,r.data);notify(r.coll)}).subscribe()}
const snapOf=c=>({docs:[...cache[c].entries()].map(([id,d])=>({id,data:()=>d,exists:true}))});
function docRef(path){const [c,id]=split(path);return {
  async set(v){const data=JSON.parse(JSON.stringify(v));const {error}=await sb.from('qeydler').upsert({coll:c,id,data,updated_at:new Date().toISOString(),updated_by:session&&session.user.email});if(error)throw error;if(cache[c]){cache[c].set(id,data);notify(c)}},
  async delete(){const {error}=await sb.from('qeydler').delete().eq('coll',c).eq('id',id);if(error)throw error;if(cache[c]){cache[c].delete(id);notify(c)}},
  onSnapshot(cb,err){const f=()=>{const d=cache[c]&&cache[c].get(id);cb({exists:!!d,data:()=>d,id})};(subs[c]=subs[c]||[]).push(f);load(c).then(()=>{realtime();f()},e=>err&&err(e))}}}
const db={collection:c=>({onSnapshot(cb,err){const f=()=>cb(snapOf(c));(subs[c]=subs[c]||[]).push(f);load(c).then(()=>{realtime();f()},e=>err&&err(e))},doc:id=>docRef(c+'/'+id)}),doc:docRef};

/* ---------- fayllar ---------- */
const EXT={'application/pdf':'pdf','image/jpeg':'jpg','image/png':'png','image/webp':'webp'};
const assets={async upload(blob){const t=blob.type||'application/octet-stream',id=(crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2))+'.'+(EXT[t]||'bin');
  const {error}=await sb.storage.from('fayllar').upload(id,blob,{contentType:t,upsert:false});if(error)throw error;return {id}},
  async get(id){const {data,error}=await sb.storage.from('fayllar').download(id);if(error)throw error;return data}};
/* "/_blob/<id>" keçidlərini müvəqqəti imzalı linklərə çevir */
const urls=new Map();
async function signMany(ids){ids=[...new Set(ids)].filter(i=>{const u=urls.get(i);return !u||u.exp<Date.now()});if(!ids.length)return;
  const {data}=await sb.storage.from('fayllar').createSignedUrls(ids,3600);(data||[]).forEach(r=>{if(r.signedUrl)urls.set(r.path,{u:r.signedUrl,exp:Date.now()+3300e3})})}
let pend=false;
function fixLinks(){if(pend)return;pend=true;setTimeout(async()=>{pend=false;const els=[...document.querySelectorAll('[href^="/_blob/"],[src^="/_blob/"]')];if(!els.length)return;
  const id=el=>(el.getAttribute('href')||el.getAttribute('src')).slice(7);try{await signMany(els.map(id))}catch(_){}
  els.forEach(el=>{const u=urls.get(id(el));if(!u)return;if(el.hasAttribute('href'))el.setAttribute('href',u.u);else el.setAttribute('src',u.u)})},30)}
new MutationObserver(fixLinks).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['href','src']});

/* ---------- Claude ilə oxuma ---------- */
const b64=b=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]);r.onerror=no;r.readAsDataURL(b)});
async function sample(input,opts){opts=opts||{};const images=[];for(const im of (opts.images||[]))images.push({type:im.type||'image/jpeg',data:await b64(im)});
  const {data,error}=await sb.functions.invoke('oxu',{body:{prompt:String(input),images,maxTokens:opts.maxTokens||8000}});
  if(error){let m=error.message;try{const j=await error.context.json();m=j.error||m;if(j.code==='no_key'){const e=new Error('Claude API açarı hələ qoşulmayıb');e.code='no_key';throw e}}catch(e2){if(e2&&e2.code==='no_key')throw e2}throw new Error(m)}
  return {text:data.text||'',truncated:!!data.truncated}}
sample.limits=async()=>({images:true});

/* ---------- yükləmə ---------- */
const downloads={async save({filename,data}){const b=data instanceof Blob?data:new Blob([data],{type:'text/plain;charset=utf-8'});const u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)}};

/* ---------- Gmail körpüsü ---------- */
async function mailCall(body){const {data,error}=await sb.functions.invoke('gmail',{body});if(error){let m=error.message;try{const j=await error.context.json();m=j.error||m;if(j.code==='no_gmail'){const e=new Error(m);e.code='no_gmail';throw e}}catch(e2){if(e2&&e2.code)throw e2}throw new Error(m)}return data}
window.netaMail={status:()=>mailCall({action:'status'}).catch(()=>({gelen:false,gonder:false})),send:o=>mailCall({action:'gonder',...o}),translate:id=>mailCall({action:'tercume',id})};
const caps={db,assets,sample,downloads,user:{}};
window.claude={use:async n=>{await ready;if(!(n in caps))throw new Error('yoxdur');return caps[n]}};

if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));

/* ---------- avtomatik yeniləmə: yeni versiya çıxanda proqram özü yenilənir ---------- */
const busyUI=()=>!!(document.querySelector('.fbar')||document.querySelector('#modal:not([hidden])')||document.getElementById('nm')||document.getElementById('up')||(document.activeElement&&/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)));
let pendingV=null,lastChk=0;
async function checkV(){if(!window.NETA_V)return;const now=Date.now();if(now-lastChk<20000)return;lastChk=now;
  try{const r=await fetch('version.txt?t='+now,{cache:'no-store'});if(!r.ok)return;const v=(await r.text()).trim();if(v&&v!==window.NETA_V)pendingV=v}catch(_){return}
  if(pendingV)applyV()}
function applyV(){if(!pendingV)return;if(busyUI()){setTimeout(applyV,15000);return}
  try{sessionStorage.setItem('neta-upd','1')}catch(_){}
  (navigator.serviceWorker&&navigator.serviceWorker.getRegistration?navigator.serviceWorker.getRegistration().then(r=>r&&r.update()).catch(()=>{}):Promise.resolve()).finally(()=>location.reload())}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')checkV()});
window.addEventListener('focus',checkV);setInterval(checkV,3*60*1000);setTimeout(checkV,4000);
try{if(sessionStorage.getItem('neta-upd')){sessionStorage.removeItem('neta-upd');ready.then(()=>setTimeout(()=>{const t=document.createElement('div');t.className='toast';t.textContent='Proqram yeniləndi ✓';document.body.appendChild(t);setTimeout(()=>t.remove(),2600)},800))}}catch(_){}
})();
