/* JBHAS AUTH — koneksyon ak Google + kòd imèl (Supabase Auth). Yon sèl fichye, pa touche index.html */
(function(){
if(window.__jbauth)return;window.__jbauth=1;
const ENABLE={google:true,email:true,phone:false}; /* mete phone:true sèlman lè SMS (Twilio) konfigire nan Supabase */
const REQUIRE_LOGIN=false;  /* false = vizitè ka gade ak pibliye videyo san kont. true = obligatwa */
const SBJS='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js';
const PEND='jb_auth_pending';
const $=s=>document.querySelector(s);
const lang=()=>D.lang||'ht';
const A={
 ht:{googleFail:'Koneksyon ak Google pa disponib kounye a. Kreye kont ak non itilizatè ak modpas.',classicNew:'Kreye kont ak non itilizatè ak modpas',mailFail:'Imèl la pa disponib kounye a. Kreye kont ak non itilizatè ak modpas.',tabMail:'Imèl',tabPhone:'Nimewo',phPh:'Nimewo telefòn',ePhone:'Nimewo telefòn lan pa bon',sms:'Pa ka voye SMS la. Eseye ak imèl oswa Google.',needBuy:'Kreye yon kont pou achte JB.',needWd:'Kreye yon kont pou retire lajan.',title:'Byenveni sou JBHAS',sub:'Konekte oswa kreye kont ou pou kontinye.',google:'Kontinye ak Google',or:'oswa',emailPh:'Imèl ou',send:'Voye kòd la',classic:'Konekte ak modpas (ansyen fason)',codeT:'Antre kòd la',codeS:'Nou voye yon kòd sou',codePh:'000000',verify:'Verifye',resend:'Voye kòd la ankò',wait:'Ankò nan',change:'Chanje imèl',userT:'Chwazi non itilizatè ou',userS:'Se konsa lòt moun ap jwenn ou sou JBHAS.',userPh:'@non_ou',create:'Kreye kont mwen',eMail:'Imèl la pa bon',eCode:'Kòd la pa bon oswa li ekspire',eUser:'Non itilizatè a dwe gen 3 a 20 lèt, chif oswa _',taken:'Non itilizatè sa a pran deja',rate:'Twòp tantativ. Tann yon ti moman epi eseye ankò.',lib:'Pa ka konekte ak sèvè a',ok:'Byenveni!',sending:'Ap voye…'},
 fr:{googleFail:"La connexion avec Google n'est pas disponible pour le moment. Créez un compte avec nom d'utilisateur et mot de passe.",classicNew:'Créer un compte avec nom d\'utilisateur et mot de passe',mailFail:"L'e-mail n'est pas disponible pour le moment. Créez un compte avec nom d'utilisateur et mot de passe.",tabMail:'E-mail',tabPhone:'Numéro',phPh:'Numéro de téléphone',ePhone:'Numéro de téléphone invalide',sms:"Impossible d'envoyer le SMS. Essayez avec l'e-mail ou Google.",needBuy:'Créez un compte pour acheter des JB.',needWd:"Créez un compte pour retirer de l'argent.",title:'Bienvenue sur JBHAS',sub:'Connectez-vous ou créez votre compte pour continuer.',google:'Continuer avec Google',or:'ou',emailPh:'Votre e-mail',send:'Envoyer le code',classic:'Se connecter avec mot de passe (ancienne méthode)',codeT:'Saisissez le code',codeS:'Nous avons envoyé un code à',codePh:'000000',verify:'Vérifier',resend:'Renvoyer le code',wait:'Encore',change:"Changer d'e-mail",userT:"Choisissez votre nom d'utilisateur",userS:'Les autres vous trouveront ainsi sur JBHAS.',userPh:'@votre_nom',create:'Créer mon compte',eMail:"L'e-mail n'est pas valide",eCode:'Code incorrect ou expiré',eUser:"Le nom d'utilisateur doit avoir 3 à 20 lettres, chiffres ou _",taken:"Ce nom d'utilisateur est déjà pris",rate:'Trop de tentatives. Attendez un instant et réessayez.',lib:'Connexion au serveur impossible',ok:'Bienvenue !',sending:'Envoi…'},
 en:{googleFail:'Google sign-in is not available right now. Create an account with username and password.',classicNew:'Create an account with username and password',mailFail:'Email is not available right now. Create an account with username and password.',tabMail:'Email',tabPhone:'Number',phPh:'Phone number',ePhone:'Invalid phone number',sms:'Could not send the SMS. Try email or Google.',needBuy:'Create an account to buy JB.',needWd:'Create an account to withdraw money.',title:'Welcome to JBHAS',sub:'Log in or create your account to continue.',google:'Continue with Google',or:'or',emailPh:'Your email',send:'Send code',classic:'Log in with password (old way)',codeT:'Enter the code',codeS:'We sent a code to',codePh:'000000',verify:'Verify',resend:'Resend code',wait:'Again in',change:'Change email',userT:'Choose your username',userS:'This is how others will find you on JBHAS.',userPh:'@your_name',create:'Create my account',eMail:'Invalid email',eCode:'Wrong or expired code',eUser:'Username must be 3 to 20 letters, numbers or _',taken:'That username is already taken',rate:'Too many attempts. Wait a moment and try again.',lib:'Could not reach the server',ok:'Welcome!',sending:'Sending…'},
 es:{googleFail:'El acceso con Google no está disponible ahora. Crea una cuenta con usuario y contraseña.',classicNew:'Crear cuenta con usuario y contraseña',mailFail:'El correo no está disponible ahora. Crea una cuenta con usuario y contraseña.',tabMail:'Correo',tabPhone:'Número',phPh:'Número de teléfono',ePhone:'Número de teléfono no válido',sms:'No se pudo enviar el SMS. Prueba con correo o Google.',needBuy:'Crea una cuenta para comprar JB.',needWd:'Crea una cuenta para retirar dinero.',title:'Bienvenido a JBHAS',sub:'Inicia sesión o crea tu cuenta para continuar.',google:'Continuar con Google',or:'o',emailPh:'Tu correo',send:'Enviar código',classic:'Entrar con contraseña (forma antigua)',codeT:'Escribe el código',codeS:'Enviamos un código a',codePh:'000000',verify:'Verificar',resend:'Reenviar código',wait:'En',change:'Cambiar correo',userT:'Elige tu nombre de usuario',userS:'Así te encontrarán los demás en JBHAS.',userPh:'@tu_nombre',create:'Crear mi cuenta',eMail:'Correo no válido',eCode:'Código incorrecto o caducado',eUser:'El usuario debe tener de 3 a 20 letras, números o _',taken:'Ese nombre de usuario ya está en uso',rate:'Demasiados intentos. Espera un momento e inténtalo de nuevo.',lib:'No se pudo conectar con el servidor',ok:'¡Bienvenido!',sending:'Enviando…'}
};
const t=k=>(A[lang()]||A.ht)[k];
const base=()=>SB_URL.replace(/\/+$/,'').replace(/\/rest\/v1$/,'');
const HD=()=>({apikey:SB_ANON_KEY,Authorization:'Bearer '+SB_ANON_KEY});

const css=`
@keyframes auIn{from{opacity:0;transform:translateY(34px) scale(.96)}to{opacity:1;transform:none}}
@keyframes auBg{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
#jbAu{position:absolute;inset:0;z-index:118;display:flex;padding:20px;overflow-y:auto;background:linear-gradient(135deg,#0e0a1f,#2a1450,#0b2a4a,#0e0a1f);background-size:300% 300%;animation:auBg 12s ease infinite;transition:opacity .35s}
#jbAu.out{opacity:0}
.au-box{width:100%;max-width:380px;margin:auto;animation:auIn .5s cubic-bezier(.2,1.1,.3,1)}
.au-logo{text-align:center;font-size:40px;font-weight:900;letter-spacing:2px}.au-logo b{color:var(--accent)}
.au-t{text-align:center;font-size:20px;font-weight:800;margin:8px 0 4px}
.au-s{text-align:center;color:var(--muted);font-size:13px;margin-bottom:16px;line-height:1.4}
.au-g{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;padding:13px;border-radius:14px;background:#fff;color:#222;font-weight:800;font-size:15px;transition:transform .15s}
.au-g:active{transform:scale(.97)}.au-g b{font-size:20px;background:conic-gradient(#ea4335 0 25%,#fbbc05 0 50%,#34a853 0 75%,#4285f4 0);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.au-or{display:flex;align-items:center;gap:10px;color:var(--muted);font-size:12px;margin:14px 0 2px}.au-or::before,.au-or::after{content:"";flex:1;height:1px;background:#fff2}
.au-code{text-align:center;font-size:30px;letter-spacing:10px;font-weight:800}
.au-tabs{display:flex;gap:6px;margin-top:6px}.au-tabs button{flex:1;padding:9px 0;border-radius:10px;background:#fff1;font-weight:700;font-size:14px}.au-tabs .on{background:var(--accent)}
.au-ph{display:flex;gap:6px}.au-ph select{flex:.9;min-width:0}.au-ph input{flex:1.6;min-width:0}
.au-e{color:#ff8da1;font-size:13px;min-height:18px;margin-top:10px;text-align:center}
.au-l{display:block;margin:14px auto 0;color:var(--accent2);font-size:13px;font-weight:700}
.au-x{position:absolute;top:calc(env(safe-area-inset-top,0px) + 12px);right:16px;font-size:30px;color:var(--muted)}
@media(prefers-reduced-motion:reduce){#jbAu{animation:none}}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* ---------- Supabase Auth ---------- */
let classicT=0,sb=null,libP=null,classic=false,ident={kind:'email',value:''},via='email',cfg={c:true,note:''},pending=null,handling=false,mode='',coolT=0,startT=Date.now();
const DIALS=[['509','🇭🇹 +509'],['1','🇺🇸🇨🇦 +1'],['33','🇫🇷 +33'],['590','🇬🇵 +590'],['596','🇲🇶 +596'],['594','🇬🇫 +594'],['34','🇪🇸 +34'],['52','🇲🇽 +52'],['55','🇧🇷 +55'],['57','🇨🇴 +57'],['56','🇨🇱 +56'],['593','🇪🇨 +593'],['32','🇧🇪 +32'],['41','🇨🇭 +41'],['44','🇬🇧 +44'],['49','🇩🇪 +49'],['39','🇮🇹 +39'],['351','🇵🇹 +351'],['212','🇲🇦 +212'],['221','🇸🇳 +221'],['225','🇨🇮 +225'],['243','🇨🇩 +243'],['237','🇨🇲 +237'],['27','🇿🇦 +27'],['91','🇮🇳 +91'],['86','🇨🇳 +86'],['81','🇯🇵 +81'],['971','🇦🇪 +971'],['7','🇷🇺 +7'],['61','🇦🇺 +61']];
function loadLib(){
  if(window.supabase)return Promise.resolve();
  if(libP)return libP;
  libP=new Promise(r=>{
    let s=document.querySelector('script[src*="supabase-js"]');
    if(!s){s=document.createElement('script');s.src=SBJS;document.head.appendChild(s)}
    s.addEventListener('load',r);s.addEventListener('error',r);setTimeout(r,8000);
  });
  return libP;
}
async function client(){
  await loadLib();if(!window.supabase)return null;
  if(!sb)sb=supabase.createClient(base(),SB_ANON_KEY,{auth:{storageKey:'jbhas-auth',persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
  return sb;
}

/* ---------- Ekran yo ---------- */
function ov(html,closable){
  closeAu(true);
  const o=document.createElement('div');o.id='jbAu';
  o.innerHTML=(closable?'<button class="au-x" aria-label="×" onclick="jbAuth.close()">×</button>':'')+`<div class="au-box"><div class="au-logo">JB<b>HAS</b></div>${html}</div>`;
  $('#app').appendChild(o);return o;
}
function closeAu(now){const o=$('#jbAu');if(!o)return;clearInterval(coolT);if(now)o.remove();else{o.classList.add('out');setTimeout(()=>o.remove(),380)}}
const err=m=>{const e=$('#auErr');if(e)e.textContent=m||''};
function showAuth(closable,note){
  mode='start';cfg={c:closable,note:note||''};
  if(!ENABLE[via])via=ENABLE.email?'email':'phone';
  const mail=via==='email';
  const tabs=ENABLE.email&&ENABLE.phone?`<div class="au-tabs"><button class="${mail?'on':''}" onclick="jbAuth.via('email')">📧 ${t('tabMail')}</button><button class="${mail?'':'on'}" onclick="jbAuth.via('phone')">📱 ${t('tabPhone')}</button></div>`:'';
  ov(`<div class="au-t">${t('title')}</div><div class="au-s">${esc(cfg.note||t('sub'))}</div>
    ${ENABLE.google?`<button class="au-g" onclick="jbAuth.google()"><b>G</b>${t('google')}</button><div class="au-or">${t('or')}</div>`:''}
    ${tabs}
    ${mail?`<input id="auE" type="email" inputmode="email" autocomplete="email" placeholder="${t('emailPh')}" maxlength="80" onkeydown="if(event.key==='Enter')jbAuth.send()">`
      :`<div class="au-ph"><select id="auD">${DIALS.map(d=>`<option value="${d[0]}">${d[1]}</option>`).join('')}</select><input id="auP" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="${t('phPh')}" maxlength="15" onkeydown="if(event.key==='Enter')jbAuth.send()"></div>`}
    <div class="au-e" id="auErr"></div>
    <button class="btn" id="auBtn" onclick="jbAuth.send()">${t('send')}</button>
    <button class="btn alt" onclick="jbAuth.classic('register')">${t('classicNew')}</button>
    <button class="au-l" onclick="jbAuth.classic('login')">${t('classic')}</button>`,closable);
}
function showCode(){
  mode='code';
  ov(`<div class="au-t">📧 ${t('codeT')}</div><div class="au-s">${t('codeS')}<br><b>${esc(ident.value)}</b></div>
    <input id="auC" class="au-code" inputmode="numeric" autocomplete="one-time-code" maxlength="8" placeholder="${t('codePh')}" onkeydown="if(event.key==='Enter')jbAuth.verify()">
    <div class="au-e" id="auErr"></div>
    <button class="btn" id="auBtn" onclick="jbAuth.verify()">${t('verify')}</button>
    <button class="au-l" id="auRe" onclick="jbAuth.send(true)"></button>
    <button class="au-l" onclick="jbAuth.back()">${t('change')}</button>`,false);
  cooldown(60);
}
function cooldown(n){
  clearInterval(coolT);const b=$('#auRe');if(!b)return;
  const tick=()=>{const bb=$('#auRe');if(!bb){clearInterval(coolT);return}
    if(n>0){bb.disabled=true;bb.style.opacity='.5';bb.textContent=`${t('resend')} · ${t('wait')} ${n}s`;n--}
    else{bb.disabled=false;bb.style.opacity='1';bb.textContent=t('resend');clearInterval(coolT)}};
  tick();coolT=setInterval(tick,1000);
}
function showUser(u){
  mode='user';pending=u;
  const sug=(u.email||'').split('@')[0].replace(/[^\w]/g,'').slice(0,18);
  ov(`<div class="au-t">@ ${t('userT')}</div><div class="au-s">${t('userS')}</div>
    <input id="auU" placeholder="${t('userPh')}" maxlength="21" value="${esc(sug?'@'+sug:'')}" autocapitalize="none" onkeydown="if(event.key==='Enter')jbAuth.create()">
    <div class="au-e" id="auErr"></div><button class="btn" id="auBtn" onclick="jbAuth.create()">${t('create')}</button>`,false);
}
const busy=(on,txt)=>{const b=$('#auBtn');if(b){b.disabled=on;if(txt)b.dataset.t=b.dataset.t||b.textContent;b.textContent=on?t('sending'):(b.dataset.t||b.textContent)}};
const mapErr=e=>{const m=String(e&&e.message||e).toLowerCase();return m.includes('rate')||m.includes('seconds')?t('rate'):(m.includes('expired')||m.includes('invalid')||m.includes('token'))?t('eCode'):String(e&&e.message||e)};

/* ---------- Aksyon yo ---------- */
async function google(){
  const c=await client();if(!c)return err(t('lib'));
  sessionStorage.setItem(PEND,'1');
  const {error}=await c.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname}});
  if(error)err(error.message);
}
async function send(again){
  let id;
  if(again===true)id=ident;
  else if(via==='email'){
    const em=(($('#auE')||{}).value||'').trim().toLowerCase();
    if(!/^\S+@\S+\.\S+$/.test(em))return err(t('eMail'));
    id={kind:'email',value:em};
  }else{
    const dg=($('#auD')||{}).value||'509',ph=String(($('#auP')||{}).value||'').replace(/\D/g,'').replace(/^0+/,'');
    if(!/^\d{6,14}$/.test(ph))return err(t('ePhone'));
    id={kind:'phone',value:'+'+dg+ph};
  }
  const c=await client();if(!c)return err(t('lib'));
  err('');busy(true,1);
  const {error}=id.kind==='email'?await c.auth.signInWithOtp({email:id.value,options:{shouldCreateUser:true}})
    :await c.auth.signInWithOtp({phone:id.value,options:{shouldCreateUser:true}});
  busy(false);
  if(error){
    const bad=error.status>=500||/sending|smtp|confirmation email|provider|unsupported|not enabled/i.test(error.message||'');
    if(bad)return err(id.kind==='phone'?t('sms'):t('mailFail'));
    return err(id.kind==='phone'&&!/rate|seconds/i.test(error.message)?t('sms'):mapErr(error));
  }
  ident=id;sessionStorage.setItem(PEND,'1');
  if(again===true)cooldown(60);else showCode();
}
async function verify(){
  const code=(($('#auC')||{}).value||'').replace(/\D/g,'');
  if(code.length<6)return err(t('eCode'));
  const c=await client();if(!c)return err(t('lib'));
  err('');busy(true,1);
  const {data,error}=ident.kind==='email'?await c.auth.verifyOtp({email:ident.value,token:code,type:'email'})
    :await c.auth.verifyOtp({phone:ident.value,token:code,type:'sms'});
  busy(false);
  if(error)return err(mapErr(error));
  setTimeout(()=>{if(mode==='code'&&data&&data.session)onSession(data.session)},1500);
}
async function findByEmail(em){
  try{
    const pat=em.replace(/[\\%_]/g,'\\$&');
    const r=await fetch(`${base()}/rest/v1/profiles?select=*&email=ilike.${encodeURIComponent(pat)}&limit=1`,{headers:HD()});
    const j=await r.json();return Array.isArray(j)&&j[0]||null;
  }catch{return null}
}
async function findByPhone(ph){
  try{
    const r=await fetch(`${base()}/rest/v1/profiles?select=*&phone=eq.${encodeURIComponent('+'+ph)}&limit=1`,{headers:HD()});
    const j=await r.json();return Array.isArray(j)&&j[0]||null;
  }catch{return null}
}
/* videyo vizitè a pibliye yo ale sou nouvo kont lan */
async function migrateGuest(h){
  const old=D.guest;if(!old||old===h)return;
  VIDS.forEach(v=>{if(v.user===old)v.user=h});
  try{await fetch(`${base()}/rest/v1/posts?user_handle=eq.${encodeURIComponent(old)}`,{method:'PATCH',headers:Object.assign({'Content-Type':'application/json'},HD()),body:JSON.stringify({user_handle:h})})}catch{}
  D.guest=null;save();
}
function loginAs(p){
  let acc=D.accounts.find(a=>a.handle.toLowerCase()===String(p.handle).toLowerCase());
  if(!acc){acc={handle:p.handle,name:p.name||p.handle,email:p.email||'',pass:'',avatar:p.avatar||'',wallet:Number(p.wallet||0)};D.accounts.push(acc)}
  D.me={handle:acc.handle,name:acc.name,email:acc.email||p.email||'',avatar:acc.avatar||'',loggedIn:true};
  D.wallet=Number(p.wallet||0);
  if(p.earn)D.earn[p.handle]=Number(p.earn||0);
  if(p.pro)D.pro[p.handle]=true;
  if(p.monetize)D.monetize[p.handle]=true;
  sessionStorage.removeItem(PEND);save();closeAu();
  migrateGuest(D.me.handle).finally(()=>{try{syncFromSupabase(false)}catch{}});
  renderAll();toast(t('ok'));
}
async function onSession(s){
  if(handling||(mode==='user'&&$('#jbAu')))return;const u=s&&s.user;if(!u||(!u.email&&!u.phone))return;
  const pend=sessionStorage.getItem(PEND)==='1';
  if(D.me.loggedIn&&!pend)return;
  const em=(u.email||'').toLowerCase();
  if(D.me.loggedIn&&em&&String(D.me.email||'').toLowerCase()===em){sessionStorage.removeItem(PEND);closeAu();return}
  handling=true;
  try{const p=em?await findByEmail(em):await findByPhone(String(u.phone).replace(/\D/g,''));if(p)loginAs(p);else showUser(u)}
  finally{handling=false}
}
async function createAcc(){
  const h=H($('#auU').value.trim());
  if(!/^@\w{3,20}$/.test(h))return err(t('eUser'));
  busy(true,1);
  let taken=D.accounts.some(a=>a.handle.toLowerCase()===h.toLowerCase());
  if(!taken&&window.JBHAS_SB&&JBHAS_SB.isConfigured()){
    const r=await JBHAS_SB.listProfiles();
    if(r.ok&&Array.isArray(r.data))taken=r.data.some(p=>String(p.handle||'').toLowerCase()===h.toLowerCase());
  }
  if(taken){busy(false);return err(t('taken'))}
  const u=pending,meta=u.user_metadata||{},name=String(meta.full_name||meta.name||'').trim()||h,pic=meta.avatar_url||meta.picture||'';
  const em=u.email||'',acc={handle:h,name,email:em,pass:'',avatar:pic,wallet:0};
  D.accounts.push(acc);
  D.me={handle:h,name,email:em,avatar:pic,loggedIn:true};D.wallet=0;
  sessionStorage.removeItem(PEND);save();
  if(window.JBHAS_SB&&JBHAS_SB.isConfigured()){
    await JBHAS_SB.upsertProfile({handle:h,name,email:em,bio:'',avatar:pic,wallet:0,earn:0,pro:false,monetize:false,created_at:Date.now()});
    if(u.phone){try{await fetch(`${base()}/rest/v1/profiles?handle=eq.${encodeURIComponent(h)}`,{method:'PATCH',headers:Object.assign({'Content-Type':'application/json'},HD()),body:JSON.stringify({phone:'+'+String(u.phone).replace(/\D/g,'')})})}catch{}}
  }
  await migrateGuest(h);
  closeAu();renderAll();toast(t('ok'));
}

window.jbAuth={
  google,send,verify,create:createAcc,
  close(){closeAu()},
  via(v){via=v;showAuth(cfg.c,cfg.note)},
  back(){showAuth(cfg.c,cfg.note)},
  classic(tab){classic=true;classicT=Date.now();closeAu(true);setTimeout(()=>oAuth(tab||'login'),30)}
};

/* ---------- Konekte ak rès aplikasyon an ---------- */
const oAuth=window.authSheet;
window.authSheet=function(tab){
  if(classic||D.me.loggedIn)return oAuth.apply(this,arguments);
  showAuth(!REQUIRE_LOGIN);
};
const oLogout=window.logoutUser;
window.logoutUser=function(){
  oLogout.apply(this,arguments);
  if(!D.me.loggedIn&&sb){sb.auth.signOut().catch(()=>{});sessionStorage.removeItem(PEND)}
};
function check(){
  if(classic&&Date.now()-classicT>3000&&!$('#sheet').classList.contains('open'))classic=false;
  if(!REQUIRE_LOGIN||D.me.loggedIn||classic||!D.lang||handling||$('#jbWel')||$('#jbAu'))return;
  if(/access_token|error_description/.test(location.hash)&&Date.now()-startT<6000)return;
  showAuth(false);
}
(async function init(){
  const c=await client();if(!c)return;
  c.auth.onAuthStateChange((ev,s)=>{if(s&&(ev==='SIGNED_IN'||ev==='INITIAL_SESSION'))onSession(s)});
})();

/* ---------- Vizitè: ka gade ak pibliye, men pa ka achte JB oswa retire lajan ---------- */
const need=k=>showAuth(true,t(k));
const oPacks=window.packs,oWd=window.wd;
window.packs=function(){if(!D.me.loggedIn)return need('needBuy');return oPacks.apply(this,arguments)};
window.wd=function(){if(!D.me.loggedIn)return need('needWd');return oWd.apply(this,arguments)};

/* chak vizitè gen pwòp non pou videyo yo pa melanje */
function ensureGuest(){
  if(D.me.loggedIn)return;
  if(!D.guest||!/^@envite\w+$/.test(D.guest))D.guest='@envite'+Math.random().toString(36).slice(2,6);
  if(D.me.handle!==D.guest){D.me.handle=D.guest;D.me.name='Vizitè JBHAS';save()}
}
ensureGuest();setInterval(ensureGuest,1500);

/* views: konte atomik nan Supabase (evite pèdi views lè plizyè moun gade an menm tan) */
(function viewsFix(){
  const X=window.JBHAS_SB;if(!X||X._vf)return;X._vf=true;
  const o=X.updatePost;let rpcOk=true;
  X.updatePost=async function(id,patch){
    const ks=patch?Object.keys(patch):[];
    if(rpcOk&&ks.length===1&&ks[0]==='views'){
      try{
        const r=await fetch(`${base()}/rest/v1/rpc/increment_views`,{method:'POST',headers:Object.assign({'Content-Type':'application/json'},HD()),body:JSON.stringify({pid:String(id)})});
        if(r.ok)return{ok:true,data:null};
        if(r.status===404||r.status===400)rpcOk=false;
      }catch{}
    }
    return o.apply(this,arguments);
  };
})();

/* ---------- Si Google voye yon erè nan URL a ---------- */
(function oauthErr(){
  const q=new URLSearchParams(location.search),h=new URLSearchParams(location.hash.replace(/^#/,''));
  if(q.get('error')||h.get('error')){
    history.replaceState(null,'',location.pathname);sessionStorage.removeItem(PEND);
    setTimeout(()=>{showAuth(true);err(t('googleFail'))},900);
  }
})();

/* ---------- Abone ak swiv reyèl (soti nan Supabase), pa pataje ant kont yo ---------- */
async function pid(handle){
  const lc=String(handle).toLowerCase(),l=(D.profiles||[]).find(p=>String(p.handle).toLowerCase()===lc);
  if(l&&l.id)return l.id;
  try{const r=await fetch(`${base()}/rest/v1/profiles?select=id&handle=eq.${encodeURIComponent(handle)}`,{headers:HD()});const j=await r.json();return j[0]&&j[0].id||null}catch{return null}
}
async function cnt(col,id){
  try{const r=await fetch(`${base()}/rest/v1/followers?select=id&${col}=eq.${id}`,{headers:Object.assign({Prefer:'count=exact',Range:'0-0'},HD())});const c=parseInt((r.headers.get('content-range')||'').split('/')[1],10);return c>=0?c:0}catch{return null}
}
async function refreshReal(){
  if(!D.me.loggedIn||!(window.JBHAS_SB&&JBHAS_SB.isConfigured()))return;
  const h=D.me.handle,id=await pid(h);if(!id||D.me.handle!==h)return;
  const n=await cnt('following_id',id);
  if(n!=null&&D.me.handle===h){D.myFans=n;save()}
  try{
    const r=await fetch(`${base()}/rest/v1/followers?select=following_id&follower_id=eq.${id}`,{headers:HD()});const j=await r.json();
    if(Array.isArray(j)){const byId={};(D.profiles||[]).forEach(p=>{byId[p.id]=p.handle});j.forEach(x=>{const hh=byId[x.following_id];if(hh&&D.follow[hh]===undefined)D.follow[hh]=true});save()}
  }catch{}
}
function acctSync(){
  const h=D.me.handle;
  if(D.acctFor===h)return;
  if(!D.acctFor){D.acctFor=h;D.myFans=0;save();refreshReal();return}  /* premye fwa: retire abone tès yo */
  D.followBy=D.followBy||{};D.followBy[D.acctFor]=D.follow;
  D.follow=D.followBy[h]||{};D.myFans=0;D.acctFor=h;save();
  try{renderAll()}catch{}
  refreshReal();
}
acctSync();setInterval(acctSync,1500);setInterval(refreshReal,20000);
const oProfile=window.profile;
window.profile=function(u){
  const r=oProfile.apply(this,arguments);
  if(!isFake(u)&&window.JBHAS_SB&&JBHAS_SB.isConfigured()){
    (async()=>{
      const id=await pid(u);if(!id)return;
      const [a,b]=await Promise.all([cnt('following_id',id),cnt('follower_id',id)]);
      const bs=document.querySelectorAll('#sb .pst button b');
      if(bs[0]&&a!=null)bs[0].textContent=fmt(a);
      if(bs[1]&&b!=null)bs[1].textContent=fmt(b);
    })();
  }
  return r;
};
setTimeout(check,1500);setInterval(check,2000);
})();
