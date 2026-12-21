/* JBHAS PUSH — notifikasyon sou telefòn menm lè sit la fèmen. Mande push-sw.js ak fonksyon sèvè send-push */
(function(){
if(window.__jbpush)return;window.__jbpush=1;
const VAPID='BJaO_zDH99T0yB1G61ON42CMLMVPWyLWl84Jd1Sid6be48JLstQcJVAYEqXsvu6qoXElDpWrupzAvCqQIHSp2J8';
const ASK_EVERY_DAYS=3;
const $=s=>document.querySelector(s);
const lang=()=>D.lang||'ht';
const T={
 ht:{title:'Aktive notifikasyon',sub:'Resevwa yon alèt sou telefòn ou lè ou gen yon mesaj, yon kòmantè oswa yon nouvo abone, menm lè sit la fèmen.',yes:'Aktive',later:'Pita',ok:'Notifikasyon aktive ✅',off:'Notifikasyon dezaktive',blocked:'Notifikasyon bloke. Aktive yo nan paramèt navigatè a.',unsup:'Aparèy sa a pa sipòte notifikasyon.',fail:'Pa ka aktive notifikasyon yo',row:'Notifikasyon push',on:'Aktive',no:'Dezaktive'},
 fr:{title:'Activer les notifications',sub:'Recevez une alerte sur votre téléphone pour un message, un commentaire ou un nouvel abonné, même quand le site est fermé.',yes:'Activer',later:'Plus tard',ok:'Notifications activées ✅',off:'Notifications désactivées',blocked:'Notifications bloquées. Activez-les dans les paramètres du navigateur.',unsup:"Cet appareil ne prend pas en charge les notifications.",fail:"Impossible d'activer les notifications",row:'Notifications push',on:'Activées',no:'Désactivées'},
 en:{title:'Turn on notifications',sub:'Get an alert on your phone for a message, comment or new follower, even when the site is closed.',yes:'Turn on',later:'Later',ok:'Notifications on ✅',off:'Notifications off',blocked:'Notifications are blocked. Enable them in your browser settings.',unsup:'This device does not support notifications.',fail:'Could not turn on notifications',row:'Push notifications',on:'On',no:'Off'},
 es:{title:'Activar notificaciones',sub:'Recibe una alerta en tu teléfono por un mensaje, comentario o nuevo seguidor, incluso con el sitio cerrado.',yes:'Activar',later:'Más tarde',ok:'Notificaciones activadas ✅',off:'Notificaciones desactivadas',blocked:'Notificaciones bloqueadas. Actívalas en los ajustes del navegador.',unsup:'Este dispositivo no admite notificaciones.',fail:'No se pudieron activar las notificaciones',row:'Notificaciones push',on:'Activadas',no:'Desactivadas'}
};
const t=k=>(T[lang()]||T.ht)[k];
const base=()=>SB_URL.replace(/\/+$/,'').replace(/\/rest\/v1$/,'');
const HD=()=>({'Content-Type':'application/json',apikey:SB_ANON_KEY,Authorization:'Bearer '+SB_ANON_KEY});
const supported=()=>'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
const b64=s=>{const raw=atob((s+'='.repeat((4-s.length%4)%4)).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from([...raw].map(c=>c.charCodeAt(0)))};

const css=`
@keyframes pcUp{from{opacity:0;transform:translateY(60px)}to{opacity:1;transform:none}}
@keyframes pcBell{0%,100%{transform:rotate(0)}15%{transform:rotate(18deg)}30%{transform:rotate(-16deg)}45%{transform:rotate(10deg)}60%{transform:rotate(-6deg)}}
#jbPushCard{position:absolute;left:12px;right:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 74px);z-index:100;background:linear-gradient(135deg,#1d143b,#2a1450);border:1px solid #fff3;border-radius:18px;padding:16px;box-shadow:0 12px 40px #000c;animation:pcUp .5s cubic-bezier(.2,1.1,.3,1)}
#jbPushCard .pc-h{display:flex;gap:12px;align-items:center}
#jbPushCard .pc-b{font-size:34px;display:inline-block;animation:pcBell 1.6s ease 1s 2}
#jbPushCard b{font-size:16px}#jbPushCard p{font-size:13px;color:var(--muted);margin-top:4px;line-height:1.4}
#jbPushCard .row{margin-top:12px}#jbPushCard .btn{margin-top:0}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* ---------- abònman ---------- */
async function reg(){
  const r=await navigator.serviceWorker.register('./push-sw.js',{scope:'./jbhas-push/'});
  if(r.active)return r;
  const w=r.installing||r.waiting;
  if(w)await new Promise(res=>{if(w.state==='activated')return res();w.addEventListener('statechange',()=>{if(w.state==='activated')res()})});
  return r;
}
async function subscribe(){
  const r=await reg();let s=await r.pushManager.getSubscription();
  if(!s)s=await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64(VAPID)});
  return s;
}
async function store(s){
  const j=s.toJSON(),h=D.me.handle;
  const r=await fetch(`${base()}/rest/v1/push_subscriptions?on_conflict=endpoint`,{method:'POST',headers:Object.assign({Prefer:'resolution=merge-duplicates,return=minimal'},HD()),body:JSON.stringify({handle:h,endpoint:j.endpoint,p256dh:j.keys.p256dh,auth:j.keys.auth,created_at:Date.now()})});
  if(r.ok){D.pushSaved={endpoint:j.endpoint,handle:h};save()}
  return r.ok;
}
async function enable(){
  if(!supported()){toast(t('unsup'));return false}
  try{
    const p=Notification.permission==='granted'?'granted':await Notification.requestPermission();
    if(p==='denied'){toast(t('blocked'));return false}
    if(p!=='granted')return false;
    const s=await subscribe();
    if(await store(s)){toast(t('ok'));return true}
    toast(t('fail'));return false;
  }catch(e){console.warn('push',e);toast(t('fail'));return false}
}
async function disable(){
  try{
    const r=await navigator.serviceWorker.getRegistration('./jbhas-push/');
    const s=r&&await r.pushManager.getSubscription();
    if(s){
      await fetch(`${base()}/rest/v1/push_subscriptions?endpoint=eq.${encodeURIComponent(s.endpoint)}`,{method:'DELETE',headers:HD()});
      await s.unsubscribe();
    }
    D.pushSaved=null;D.pushOff=true;save();toast(t('off'));
  }catch{}
}

/* ---------- kat ki mande pèmisyon an ---------- */
function card(){
  if($('#jbPushCard'))return;
  const c=document.createElement('div');c.id='jbPushCard';
  c.innerHTML=`<div class="pc-h"><span class="pc-b">🔔</span><div><b>${t('title')}</b><p>${t('sub')}</p></div></div>
    <div class="row"><button class="btn" id="pcY">${t('yes')}</button><button class="btn alt" id="pcL">${t('later')}</button></div>`;
  $('#app').appendChild(c);
  const done=()=>{D.pushAsk=Date.now();save();c.remove()};
  $('#pcY').onclick=async()=>{done();D.pushOff=false;await enable()};
  $('#pcL').onclick=done;
}

/* ---------- kontwòl ---------- */
let busy=false;
async function check(){
  if(busy||!supported()||!window.JBHAS_SB||!JBHAS_SB.isConfigured())return;
  if(!D.lang||!D.me.loggedIn||!(D.info&&D.info[D.me.handle]))return;
  if($('#jbWel')||$('#jbAu')||$('#jbPushCard'))return;
  busy=true;
  try{
    if(Notification.permission==='granted'&&!D.pushOff){
      if(!D.pushSaved||D.pushSaved.handle!==D.me.handle){const s=await subscribe();await store(s)}
    }else if(Notification.permission==='default'&&(!D.pushAsk||Date.now()-D.pushAsk>ASK_EVERY_DAYS*864e5)){
      card();
    }
  }catch(e){console.warn('push check',e)}
  busy=false;
}
setTimeout(check,3000);setInterval(check,5000);

/* ---------- rit nan Paramèt ---------- */
const oSetS=window.setS;
window.setS=function(){
  oSetS.apply(this,arguments);
  const sb=$('#sb');if(!sb)return;
  const on=supported()&&Notification.permission==='granted'&&!D.pushOff&&D.pushSaved;
  const b=document.createElement('button');b.className='r';
  b.innerHTML=`<div>🔔 ${t('row')}<div class="muted">${on?t('on'):t('no')}</div></div><span>›</span>`;
  b.onclick=async()=>{
    if(!supported())return toast(t('unsup'));
    if(Notification.permission==='denied')return toast(t('blocked'));
    if(on)await disable();else{D.pushOff=false;await enable()}
    window.setS();
  };
  sb.prepend(b);
};
window.jbPush={enable,disable};
})();
