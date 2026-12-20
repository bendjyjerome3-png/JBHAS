/* JBHAS WELCOME — chwa lang + fòm enfòmasyon pwofil. Yon sèl fichye, pa touche index.html */
(function(){
if(window.__jbwel)return;window.__jbwel=1;
const $=s=>document.querySelector(s);
const LANGS=[['ht','🇭🇹','Kreyòl ayisyen'],['fr','🇫🇷','Français'],['en','🇬🇧','English'],['es','🇪🇸','Español']];
const MIN_AGE=13;
const CO={HT:509,US:1,CA:1,DO:1,FR:33,ES:34,MX:52,BR:55,CO:57,CL:56,AR:54,PE:51,VE:58,EC:593,CU:53,JM:1,BS:1,PA:507,CR:506,GT:502,HN:504,SV:503,NI:505,PR:1,GP:590,MQ:596,GF:594,BE:32,CH:41,DE:49,IT:39,PT:351,GB:44,NL:31,LU:352,MC:377,SN:221,CI:225,CM:237,CD:243,CG:242,ML:223,BF:226,BJ:229,TG:228,MA:212,DZ:213,TN:216,NG:234,GH:233,KE:254,ZA:27,IN:91,CN:86,JP:81,KR:82,PH:63,AE:971,SA:966,TR:90,RU:7,UA:380,PL:48,AU:61,NZ:64};
const lang=()=>D.lang||'ht';

/* ---------- Tèks fòm nan ---------- */
const L={
 ht:{title:'Konplete pwofil ou',sub:'Nou bezwen kèk enfòmasyon anvan ou kontinye.',last:'Non',first:'Prenon',dob:'Dat nesans',day:'Jou',month:'Mwa',year:'Ane',country:'Peyi',choose:'Chwazi',sex:'Sèks',m:'Gason',f:'Fi',o:'Lòt',n:'Pito pa di',phone:'Nimewo telefòn',cont:'Kontinye',eName:'Ekri non ak prenon ou',eDob:'Dat nesans lan pa bon',eAge:'Ou dwe gen omwen '+MIN_AGE+' an pou itilize JBHAS',eSel:'Chwazi peyi ak sèks ou',ePhone:'Nimewo telefòn lan pa bon',ok:'Pwofil sove ✅',lbl:'Lang'},
 fr:{title:'Complétez votre profil',sub:'Nous avons besoin de quelques informations avant de continuer.',last:'Nom',first:'Prénom',dob:'Date de naissance',day:'Jour',month:'Mois',year:'Année',country:'Pays',choose:'Choisir',sex:'Sexe',m:'Homme',f:'Femme',o:'Autre',n:'Je préfère ne pas dire',phone:'Numéro de téléphone',cont:'Continuer',eName:'Entrez votre nom et prénom',eDob:'Date de naissance invalide',eAge:'Vous devez avoir au moins '+MIN_AGE+' ans pour utiliser JBHAS',eSel:'Choisissez votre pays et votre sexe',ePhone:'Numéro de téléphone invalide',ok:'Profil enregistré ✅',lbl:'Langue'},
 en:{title:'Complete your profile',sub:'We need a few details before you continue.',last:'Last name',first:'First name',dob:'Date of birth',day:'Day',month:'Month',year:'Year',country:'Country',choose:'Choose',sex:'Sex',m:'Male',f:'Female',o:'Other',n:'Prefer not to say',phone:'Phone number',cont:'Continue',eName:'Enter your first and last name',eDob:'Invalid date of birth',eAge:'You must be at least '+MIN_AGE+' to use JBHAS',eSel:'Choose your country and sex',ePhone:'Invalid phone number',ok:'Profile saved ✅',lbl:'Language'},
 es:{title:'Completa tu perfil',sub:'Necesitamos algunos datos antes de continuar.',last:'Apellido',first:'Nombre',dob:'Fecha de nacimiento',day:'Día',month:'Mes',year:'Año',country:'País',choose:'Elegir',sex:'Sexo',m:'Hombre',f:'Mujer',o:'Otro',n:'Prefiero no decirlo',phone:'Número de teléfono',cont:'Continuar',eName:'Escribe tu nombre y apellido',eDob:'Fecha de nacimiento no válida',eAge:'Debes tener al menos '+MIN_AGE+' años para usar JBHAS',eSel:'Elige tu país y sexo',ePhone:'Número de teléfono no válido',ok:'Perfil guardado ✅',lbl:'Idioma'}
};

/* ---------- Tradiksyon pati prensipal sit la (Kreyòl → lòt lang). Ou ka ajoute plis liy. ---------- */
const DICT={
 fr:{'Akèy':'Accueil','Dekouvri':'Découvrir','Mesaj':'Messages','Mwen':'Moi','Swiv':'Abonnements','Pou ou':'Pour toi','Statu mwen':'Mon statut','Kado':'Cadeau','Sove':'Enregistrer','Etwal':'Étoile','Telechaje':'Télécharger','Pataje':'Partager','Voye':'Envoyer','Kòmantè':'Commentaires','Kreye':'Créer','Pwofil':'Profil','Pwofil mwen':'Mon profil','Abone':'Abonnés','Like':"J'aime",'Views':'Vues','Swiv ':'S\'abonner','Ou swiv ✓':'Abonné ✓','Konekte':'Se connecter','Kreye kont':'Créer un compte','🔐 Konekte / Kreye Kont':'🔐 Connexion / Inscription','Achte JB':'Acheter des JB','Retire lajan':"Retirer de l'argent",'Kòmand mwen yo':'Mes commandes','⚙️ Paramèt':'⚙️ Paramètres','Voye yon kado':'Envoyer un cadeau','Fini live':'Terminer le live','Nouvo mesaj':'Nouveau message','✏️ Nouvo mesaj':'✏️ Nouveau message','➕ Kreye yon gwoup':'➕ Créer un groupe','💬 Mesaj':'💬 Messages','Pa gen live kounye a.':'Aucun live pour le moment.','Poko gen kòmantè. Ekri premye a.':'Aucun commentaire. Écris le premier.','Ajoute yon kòmantè…':'Ajouter un commentaire…','Chache moun oswa #hashtag':'Chercher un compte ou #hashtag','Ekri yon mesaj…':'Écrire un message…','Kòmantè live…':'Commenter le live…','🚪 Dekonekte':'🚪 Se déconnecter','🔴 Ale Live':'🔴 Aller en live','Pa jwenn anyen.':'Aucun résultat.'},
 en:{'Akèy':'Home','Dekouvri':'Discover','Mesaj':'Inbox','Mwen':'Me','Swiv':'Following','Pou ou':'For you','Statu mwen':'My status','Kado':'Gift','Sove':'Save','Etwal':'Star','Telechaje':'Download','Pataje':'Share','Voye':'Send','Kòmantè':'Comments','Kreye':'Create','Pwofil':'Profile','Pwofil mwen':'My profile','Abone':'Followers','Like':'Likes','Views':'Views','Ou swiv ✓':'Following ✓','Konekte':'Log in','Kreye kont':'Sign up','🔐 Konekte / Kreye Kont':'🔐 Log in / Sign up','Achte JB':'Buy JB','Retire lajan':'Withdraw money','Kòmand mwen yo':'My orders','⚙️ Paramèt':'⚙️ Settings','Voye yon kado':'Send a gift','Fini live':'End live','Nouvo mesaj':'New message','✏️ Nouvo mesaj':'✏️ New message','➕ Kreye yon gwoup':'➕ Create a group','💬 Mesaj':'💬 Messages','Pa gen live kounye a.':'No live right now.','Poko gen kòmantè. Ekri premye a.':'No comments yet. Write the first one.','Ajoute yon kòmantè…':'Add a comment…','Chache moun oswa #hashtag':'Search people or #hashtag','Ekri yon mesaj…':'Write a message…','Kòmantè live…':'Comment on the live…','🚪 Dekonekte':'🚪 Log out','🔴 Ale Live':'🔴 Go Live','Pa jwenn anyen.':'Nothing found.'},
 es:{'Akèy':'Inicio','Dekouvri':'Descubrir','Mesaj':'Mensajes','Mwen':'Yo','Swiv':'Siguiendo','Pou ou':'Para ti','Statu mwen':'Mi estado','Kado':'Regalo','Sove':'Guardar','Etwal':'Estrella','Telechaje':'Descargar','Pataje':'Compartir','Voye':'Enviar','Kòmantè':'Comentarios','Kreye':'Crear','Pwofil':'Perfil','Pwofil mwen':'Mi perfil','Abone':'Seguidores','Like':'Me gusta','Views':'Vistas','Ou swiv ✓':'Siguiendo ✓','Konekte':'Iniciar sesión','Kreye kont':'Crear cuenta','🔐 Konekte / Kreye Kont':'🔐 Iniciar sesión / Registrarse','Achte JB':'Comprar JB','Retire lajan':'Retirar dinero','Kòmand mwen yo':'Mis pedidos','⚙️ Paramèt':'⚙️ Ajustes','Voye yon kado':'Enviar un regalo','Fini live':'Terminar directo','Nouvo mesaj':'Nuevo mensaje','✏️ Nouvo mesaj':'✏️ Nuevo mensaje','➕ Kreye yon gwoup':'➕ Crear un grupo','💬 Mesaj':'💬 Mensajes','Pa gen live kounye a.':'No hay directos ahora.','Poko gen kòmantè. Ekri premye a.':'Aún no hay comentarios. Escribe el primero.','Ajoute yon kòmantè…':'Añade un comentario…','Chache moun oswa #hashtag':'Buscar personas o #hashtag','Ekri yon mesaj…':'Escribe un mensaje…','Kòmantè live…':'Comenta el directo…','🚪 Dekonekte':'🚪 Cerrar sesión','🔴 Ale Live':'🔴 Ir en directo','Pa jwenn anyen.':'No se encontró nada.'}
};
let tm=0;
const obs=new MutationObserver(()=>{if(lang()==='ht'||tm)return;tm=setTimeout(()=>{tm=0;applyAll()},250)});
function applyNode(n,l){
  const o=n._jbo!==undefined?n._jbo:n.nodeValue,key=o.trim();if(!key)return;
  const t=l==='ht'?null:(DICT[l]||{})[key];
  if(t){if(n._jbo===undefined)n._jbo=o;const v=o.replace(key,t);if(n.nodeValue!==v)n.nodeValue=v}
  else if(n._jbo!==undefined&&n.nodeValue!==n._jbo)n.nodeValue=n._jbo;
}
function applyAll(){
  const l=lang();obs.disconnect();
  const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
  let n;while(n=w.nextNode())applyNode(n,l);
  document.querySelectorAll('[placeholder]').forEach(e=>{
    const o=e._jbp!==undefined?e._jbp:e.getAttribute('placeholder'),t=l==='ht'?null:(DICT[l]||{})[o];
    if(t){e._jbp=o;e.setAttribute('placeholder',t)}else if(e._jbp!==undefined)e.setAttribute('placeholder',e._jbp);
  });
  document.documentElement.lang=l;
  obs.observe(document.body,{childList:true,subtree:true,characterData:true});
}

/* ---------- Stil ---------- */
const css=`
@keyframes wlIn{from{opacity:0;transform:translateY(36px) scale(.96)}to{opacity:1;transform:none}}
@keyframes wlItem{from{opacity:0;transform:translateX(-24px)}to{opacity:1;transform:none}}
@keyframes wlBg{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
#jbWel{position:absolute;inset:0;z-index:120;display:flex;align-items:center;justify-content:center;padding:20px;overflow-y:auto;background:linear-gradient(135deg,#0e0a1f,#2a1450,#0b2a4a,#0e0a1f);background-size:300% 300%;animation:wlBg 12s ease infinite;transition:opacity .35s,transform .35s}
#jbWel.out{opacity:0;transform:scale(1.04)}
.wl-box{width:100%;max-width:380px;margin:auto;animation:wlIn .55s cubic-bezier(.2,1.1,.3,1)}
.wl-logo{text-align:center;font-size:40px;font-weight:900;letter-spacing:2px;margin-bottom:6px}.wl-logo b{color:var(--accent)}
.wl-t{text-align:center;font-size:20px;font-weight:800;margin:6px 0}
.wl-s{text-align:center;color:var(--muted);font-size:13px;margin-bottom:14px}
.wl-lang{display:flex;align-items:center;gap:14px;width:100%;padding:14px 18px;margin-top:10px;border-radius:16px;background:#ffffff14;border:1px solid #fff3;font-size:17px;font-weight:700;text-align:left;animation:wlItem .45s ease both;transition:transform .15s,background .2s}
.wl-lang:active{transform:scale(.97);background:#ffffff26}.wl-lang span{font-size:28px}
.wl-lang:nth-of-type(2){animation-delay:.07s}.wl-lang:nth-of-type(3){animation-delay:.14s}.wl-lang:nth-of-type(4){animation-delay:.21s}
.wl-l{font-size:12px;font-weight:700;color:var(--muted);margin-top:12px;text-transform:uppercase;letter-spacing:.5px}
.wl-r{display:flex;gap:8px}.wl-r select,.wl-r input{margin-top:6px;min-width:0}
.wl-e{color:#ff8da1;font-size:13px;min-height:18px;margin-top:10px;text-align:center}
.wl-x{position:absolute;top:calc(env(safe-area-inset-top,0px) + 12px);right:16px;font-size:30px;color:var(--muted)}
@media(prefers-reduced-motion:reduce){#jbWel{animation:none}}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* ---------- Ekran chwa lang ---------- */
function ov(html,closable){
  let o=$('#jbWel');if(o)o.remove();
  o=document.createElement('div');o.id='jbWel';
  o.innerHTML=(closable?'<button class="wl-x" aria-label="×" onclick="jbWel.close()">×</button>':'')+`<div class="wl-box"><div class="wl-logo">JB<b>HAS</b></div>${html}</div>`;
  $('#app').appendChild(o);return o;
}
function closeOv(){const o=$('#jbWel');if(o){o.classList.add('out');setTimeout(()=>o.remove(),380)}}
function showLang(first){
  ov(`<div class="wl-t">🌍 Chwazi lang ou</div><div class="wl-s">Choisissez votre langue · Choose your language · Elige tu idioma</div>`+
    LANGS.map(x=>`<button class="wl-lang" onclick="jbWel.lang('${x[0]}')"><span>${x[1]}</span>${x[2]}</button>`).join(''),!first);
}

/* ---------- Fòm enfòmasyon ---------- */
function countries(l){
  let dn=null;try{dn=new Intl.DisplayNames([l],{type:'region'})}catch{}
  return Object.keys(CO).map(c=>({c,n:dn?(dn.of(c)||c):c})).sort((a,b)=>a.c==='HT'?-1:b.c==='HT'?1:a.n.localeCompare(b.n,l));
}
function showForm(){
  const l=lang(),t=L[l],cy=new Date().getFullYear();
  const days=Array.from({length:31},(_,i)=>`<option value="${i+1}">${i+1}</option>`).join('');
  const months=Array.from({length:12},(_,i)=>`<option value="${i+1}">${new Intl.DateTimeFormat(l,{month:'long'}).format(new Date(2000,i,1))}</option>`).join('');
  let years='';for(let y=cy;y>=1920;y--)years+=`<option value="${y}">${y}</option>`;
  const cs=countries(l),dials=[...new Set(Object.values(CO))].sort((a,b)=>a-b);
  ov(`<div class="wl-t">👤 ${t.title}</div><div class="wl-s">${t.sub}</div>
    <input id="wlLast" placeholder="${t.last}" maxlength="40" autocomplete="family-name">
    <input id="wlFirst" placeholder="${t.first}" maxlength="40" autocomplete="given-name">
    <div class="wl-l">${t.dob}</div>
    <div class="wl-r"><select id="wlD"><option value="">${t.day}</option>${days}</select><select id="wlM"><option value="">${t.month}</option>${months}</select><select id="wlY"><option value="">${t.year}</option>${years}</select></div>
    <div class="wl-l">${t.country}</div>
    <select id="wlC" onchange="jbWel.dial()"><option value="">${t.choose}</option>${cs.map(x=>`<option value="${x.c}">${esc(x.n)}</option>`).join('')}</select>
    <div class="wl-l">${t.sex}</div>
    <select id="wlS"><option value="">${t.choose}</option><option value="m">${t.m}</option><option value="f">${t.f}</option><option value="o">${t.o}</option><option value="n">${t.n}</option></select>
    <div class="wl-l">${t.phone}</div>
    <div class="wl-r"><select id="wlP" style="flex:.9">${dials.map(d=>`<option value="${d}">+${d}</option>`).join('')}</select><input id="wlN" inputmode="tel" placeholder="${t.phone}" maxlength="15" style="flex:1.7"></div>
    <div class="wl-e" id="wlE"></div><button class="btn" onclick="jbWel.save()">${t.cont}</button>`,false);
}
function err(m){const e=$('#wlE');if(e)e.textContent=m}
async function saveForm(){
  const t=L[lang()],g=id=>($('#'+id)||{}).value||'';
  const last=g('wlLast').trim(),first=g('wlFirst').trim(),d=+g('wlD'),m=+g('wlM'),y=+g('wlY'),c=g('wlC'),s=g('wlS'),dial=g('wlP'),ph=g('wlN').replace(/[\s-]/g,'');
  if(last.length<2||first.length<2)return err(t.eName);
  const dt=new Date(y,m-1,d);
  if(!d||!m||!y||dt.getFullYear()!==y||dt.getMonth()!==m-1||dt.getDate()!==d||dt>new Date())return err(t.eDob);
  const now=new Date();let age=now.getFullYear()-y;if(now<new Date(now.getFullYear(),m-1,d))age--;
  if(age<MIN_AGE)return err(t.eAge);
  if(!c||!s)return err(t.eSel);
  if(!/^\d{6,14}$/.test(ph))return err(t.ePhone);
  const h=D.me.handle,dob=`${y}-${String(m).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
  D.info=D.info||{};D.info[h]={first,last,dob,country:c,sex:s,dial,phone:ph};
  D.me.name=first+' '+last;
  const acc=D.accounts.find(a=>a.handle===h);if(acc)acc.name=D.me.name;
  save();
  try{await syncAnyUserProfile(h)}catch{}
  pushRemote(h,D.info[h]);
  closeOv();renderAll();toast(t.ok);
}
const base=()=>SB_URL.replace(/\/+$/,'').replace(/\/rest\/v1$/,'');
const HD=()=>({'Content-Type':'application/json',apikey:SB_ANON_KEY,Authorization:'Bearer '+SB_ANON_KEY});
async function pushRemote(h,i){
  if(!(window.JBHAS_SB&&JBHAS_SB.isConfigured()))return;
  try{await fetch(`${base()}/rest/v1/profiles?handle=eq.${encodeURIComponent(h)}`,{method:'PATCH',headers:HD(),body:JSON.stringify({first_name:i.first,last_name:i.last,birth_date:i.dob,country:i.country,sex:i.sex,phone:'+'+i.dial+i.phone,lang:lang()})})}catch{}
}
async function remoteInfo(h){
  if(!(window.JBHAS_SB&&JBHAS_SB.isConfigured()))return false;
  try{
    const r=await fetch(`${base()}/rest/v1/profiles?select=first_name,last_name,birth_date,country,sex,phone&handle=eq.${encodeURIComponent(h)}`,{headers:HD()});
    const j=await r.json(),p=Array.isArray(j)&&j[0];
    if(p&&p.first_name&&p.birth_date){D.info=D.info||{};D.info[h]={first:p.first_name,last:p.last_name||'',dob:p.birth_date,country:p.country||'',sex:p.sex||'',dial:'',phone:p.phone||''};save();return true}
  }catch{}
  return false;
}

/* ---------- Kontwòl: ki ekran pou montre ---------- */
let busy=false;
async function check(){
  if(busy||$('#jbWel'))return;
  if(!D.lang){showLang(true);return}
  const h=D.me.handle;
  if(D.me.loggedIn&&!(D.info&&D.info[h])){
    busy=true;const ok=await remoteInfo(h);busy=false;
    if(!ok&&!$('#jbWel')&&D.me.loggedIn&&!(D.info&&D.info[h]))showForm();
  }
}
window.jbWel={
  lang(c){D.lang=c;save();applyAll();closeOv();if(window.renderAll)renderAll()},
  close:closeOv,save:saveForm,
  dial(){const c=($('#wlC')||{}).value;if(c&&CO[c])$('#wlP').value=CO[c]}
};

/* ---------- Bouton "Lang" nan Paramèt ---------- */
const oSetS=window.setS;
window.setS=function(){
  oSetS.apply(this,arguments);
  const sb=$('#sb');if(!sb)return;
  const cur=LANGS.find(x=>x[0]===lang());
  const b=document.createElement('button');b.className='r';
  b.innerHTML=`<div>🌍 ${L[lang()].lbl}<div class="muted">${cur[1]} ${cur[2]}</div></div><span>›</span>`;
  b.onclick=()=>showLang(false);sb.prepend(b);
};

applyAll();
setTimeout(check,500);setInterval(check,2500);
})();
