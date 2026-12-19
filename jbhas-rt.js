/* JBHAS RT — live reyèl ant plizyè moun (WebRTC pou videyo, Supabase Realtime pou siyal, chat, like, kado) */
(function(){
const ICE=[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun1.l.google.com:19302'}]; /* ajoute yon sèvè TURN isit la si koneksyon an pa pase sou kèk rezo */
const MAX_VIEWERS=6;
const SBJS='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js';
const css=`
@keyframes jbPulse{0%,100%{box-shadow:0 6px 24px #0009,0 0 0 0 #ef444488}70%{box-shadow:0 6px 24px #0009,0 0 0 16px #ef444400}}
.jb-watch{position:absolute;left:50%;top:62%;transform:translateX(-50%);z-index:5;background:linear-gradient(90deg,var(--blue),var(--red));color:#fff;padding:12px 26px;border-radius:999px;font-weight:800;font-size:15px;animation:jbPulse 1.6s infinite}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

let sb=null,lobby=null,host=null,view=null;
const lives=new Map(),rtPosts=new Map();
const $=s=>document.querySelector(s),L=()=>document.getElementById('lv');
const send=(ch,p)=>{try{ch&&ch.send({type:'broadcast',event:'m',payload:p})}catch{}};
const room=()=>host?host.ch:view?view.ch:null;

function loadLib(){return new Promise(r=>{if(window.supabase)return r();const s=document.createElement('script');s.src=SBJS;s.onload=r;s.onerror=r;document.head.appendChild(s)})}

/* ---------- Lobby: ki moun ap fè live ---------- */
function joinLobby(){
  lobby=sb.channel('jbhas-lobby',{config:{broadcast:{self:false}}});
  lobby.on('broadcast',{event:'m'},({payload:p})=>{
    if(p.t==='live')onLive(p);else if(p.t==='end')dropLive(p.id);else if(p.t==='ask'&&host)beat();
  }).subscribe(s=>{if(s==='SUBSCRIBED')send(lobby,{t:'ask'})});
  setInterval(()=>{const n=Date.now();[...lives.keys()].forEach(id=>{if(n-lives.get(id).ts>15000)dropLive(id)})},4000);
}
function onLive(p){
  if(p.host===D.me.handle)return;
  const known=lives.has(p.id);lives.set(p.id,{host:p.host,ts:Date.now()});
  if(known)return;
  const post={id:'ad_live_'+p.id,user:p.host,text:'🔴 '+p.host+' ap fè live',desc:'Antre pou gade live la #live',g:GR[0],likes:0,views:0,live:true,rtId:p.id};
  rtPosts.set(post.id,post);VIDS.unshift(post);window.renderAll();
}
function dropLive(id){
  lives.delete(id);const pid='ad_live_'+id;rtPosts.delete(pid);
  VIDS=VIDS.filter(v=>v.id!==pid);
  if(view&&view.pid===pid)leave('Live la fini');else window.renderAll();
}
const beat=()=>{if(host)send(lobby,{t:'live',id:host.id,host:D.me.handle})};

/* ---------- WebRTC ---------- */
function mkPc(onIce){
  const pc=new RTCPeerConnection({iceServers:ICE});pc._q=[];
  pc.onicecandidate=e=>{if(e.candidate)onIce(e.candidate)};
  return pc;
}
const addIce=(pc,c)=>{if(!pc)return;pc.remoteDescription?pc.addIceCandidate(c).catch(()=>{}):pc._q.push(c)};
const flush=pc=>{pc._q.forEach(c=>pc.addIceCandidate(c).catch(()=>{}));pc._q=[]};

/* ---------- Mesaj komen (chat, like, kado) ---------- */
function addChat(u,x){
  const lc=$('#lc');if(!lc)return;
  const d=document.createElement('div');d.innerHTML='<b></b> <span></span>';
  d.firstChild.textContent=u;d.lastChild.textContent=x;lc.append(d);lc.scrollTop=1e5;
}
function common(m){
  if(m.t==='chat')addChat(m.u,m.x);
  else if(m.t==='like'&&window.JBLV){const r=L().getBoundingClientRect();JBLV.remoteLike(r.right-50,r.bottom-260)}
  else if(m.t==='gift'&&GIFTS[m.i]){fx(GIFTS[m.i],m.u);if(window.JBLV)JBLV.remoteGift();addChat('🎁',m.u+' voye '+GIFTS[m.i].e+' '+GIFTS[m.i].n)}
}

/* ---------- HOST ---------- */
function outStream(){
  const o=new MediaStream();
  const v=(LV.scr&&LV.scr.getVideoTracks()[0])||(LV.stream&&LV.stream.getVideoTracks()[0]);
  const a=(LV.stream&&LV.stream.getAudioTracks()[0])||(LV.scr&&LV.scr.getAudioTracks()[0]);
  if(v)o.addTrack(v);if(a)o.addTrack(a);return o;
}
function count(){const g=document.getElementById('lvg');if(g&&host)g.textContent='👁 '+host.pcs.size}
function hostStart(){
  if(host||!sb)return;
  const id=LV.post;host={id,pcs:new Map(),ch:null,timer:0};
  const p=find(id);if(p)rtPosts.set(p.id,p);
  host.ch=sb.channel('live-'+id,{config:{broadcast:{self:false}}});
  host.ch.on('broadcast',{event:'m'},({payload:m})=>hostMsg(m)).subscribe();
  beat();host.timer=setInterval(beat,5000);
}
async function hostMsg(m){
  if(!host)return;
  if(m.t==='join'){
    if(host.pcs.size>=MAX_VIEWERS)return send(host.ch,{t:'full',to:m.vid});
    try{host.pcs.get(m.vid)?.close()}catch{}
    const pc=mkPc(c=>send(host.ch,{t:'ice',to:m.vid,from:'host',c}));
    host.pcs.set(m.vid,pc);
    pc.onconnectionstatechange=()=>{if(['failed','closed','disconnected'].includes(pc.connectionState)){host&&host.pcs.delete(m.vid);count()}};
    const o=outStream();o.getTracks().forEach(t=>pc.addTrack(t,o));
    const off=await pc.createOffer();await pc.setLocalDescription(off);
    send(host.ch,{t:'offer',to:m.vid,sdp:pc.localDescription});count();
  }else if(m.t==='answer'){
    const pc=host.pcs.get(m.from);if(pc){await pc.setRemoteDescription(m.sdp);flush(pc)}
  }else if(m.t==='ice'&&m.to==='host'){addIce(host.pcs.get(m.from),m.c)}
  else if(m.t==='leave'){try{host.pcs.get(m.vid)?.close()}catch{}host.pcs.delete(m.vid);count()}
  else common(m);
}
function hostStop(){
  if(!host)return;const h=host;host=null;
  send(h.ch,{t:'end'});send(lobby,{t:'end',id:h.id});
  clearInterval(h.timer);h.pcs.forEach(pc=>{try{pc.close()}catch{}});
  try{sb.removeChannel(h.ch)}catch{}rtPosts.delete(h.id);
}

/* ---------- VIEWER ---------- */
function watch(pid){
  const post=rtPosts.get(pid);if(!post||view)return;
  if(!sb)return toast('Live an tan reyèl pa disponib (Supabase Realtime)');
  if(!D.me.loggedIn)toast('Konekte pou kòmante ak voye kado');
  const rid=post.rtId,vid='v'+Math.random().toString(36).slice(2,9);
  view={rid,vid,pid,ch:null,pc:null};LV.post=pid;
  const stage=document.getElementById('stage');stage.className='c1';
  stage.innerHTML='<div class="tile span"><video id="jbRv" autoplay playsinline></video><span class="tn" id="jbRs">Ap konekte…</span></div>';
  $('#lvl').textContent='🔴 LIVE · '+post.user;$('#lc').innerHTML='';
  const lg=document.getElementById('lvg');if(lg)lg.textContent='';
  L().querySelector('.ctl').style.display='none';document.getElementById('fb').style.display='none';
  L().classList.add('on');
  view.ch=sb.channel('live-'+rid,{config:{broadcast:{self:false}}});
  view.ch.on('broadcast',{event:'m'},({payload:m})=>viewMsg(m)).subscribe(s=>{if(s==='SUBSCRIBED')send(view.ch,{t:'join',vid,u:D.me.handle})});
  view.to=setTimeout(()=>{if(view&&!view.pc)leave('Pa ka konekte ak live la')},15000);
}
async function viewMsg(m){
  if(!view)return;
  if(m.t==='offer'&&m.to===view.vid){
    clearTimeout(view.to);
    const pc=view.pc=mkPc(c=>send(view.ch,{t:'ice',to:'host',from:view.vid,c}));
    pc.ontrack=e=>{const v=document.getElementById('jbRv');if(v){v.srcObject=e.streams[0];v.play().catch(()=>{})}const s=document.getElementById('jbRs');if(s)s.textContent=view?lives.get(view.rid)?.host||'':''};
    await pc.setRemoteDescription(m.sdp);flush(pc);
    const ans=await pc.createAnswer();await pc.setLocalDescription(ans);
    send(view.ch,{t:'answer',from:view.vid,sdp:pc.localDescription});
  }else if(m.t==='ice'&&m.to===view.vid){addIce(view.pc,m.c)}
  else if(m.t==='end')leave('Live la fini');
  else if(m.t==='full'&&m.to===view.vid)leave('Live la plen (maksimòm '+MAX_VIEWERS+' moun)');
  else common(m);
}
function leave(msg){
  if(!view)return;const v=view;view=null;clearTimeout(v.to);
  send(v.ch,{t:'leave',vid:v.vid});
  try{v.pc&&v.pc.close()}catch{}
  try{sb.removeChannel(v.ch)}catch{}
  const lv=L();lv.classList.remove('on');document.getElementById('stage').innerHTML='';
  lv.querySelector('.ctl').style.display='';document.getElementById('fb').style.display='';
  LV.post=0;if(msg)toast(msg);window.renderAll();
}

/* ---------- Konekte ak rès aplikasyon an ---------- */
function hook(){
  const oRA=window.renderAll;
  window.renderAll=function(){rtPosts.forEach(p=>{if(!VIDS.some(v=>v.id===p.id))VIDS.unshift(p)});return oRA.apply(this,arguments)};

  const oStart=window.startLive;
  window.startLive=async function(){
    await oStart.apply(this,arguments);
    if(LV.post&&L().classList.contains('on')&&!view)hostStart();
  };
  const oEnd=window.endLive;
  window.endLive=function(){if(view)return leave();hostStop();return oEnd.apply(this,arguments)};

  const oSay=window.liveSay;
  window.liveSay=function(){
    const i=document.getElementById('li'),t=i?i.value.trim():'';
    oSay.apply(this,arguments);
    if(t)send(room(),{t:'chat',u:D.me.handle,x:t});
  };
  const oSend=window.send;
  window.send=function(i){
    const b=D.wallet,r=oSend.apply(this,arguments);
    if((host||view)&&D.wallet<b)send(room(),{t:'gift',i:+i,u:D.me.handle});
    return r;
  };
  window.watchLive=watch;
  window.JBRT={
    like(){send(room(),{t:'like',u:D.me.handle})},
    refresh(){if(!host)return;host.pcs.forEach(pc=>{const o=outStream();pc.getSenders().forEach(s=>{const t=o.getTracks().find(x=>s.track&&x.kind===s.track.kind);if(t)s.replaceTrack(t)})})}
  };
  new MutationObserver(()=>document.querySelectorAll('.post[data-id^="ad_live_"]').forEach(el=>{
    if(el.querySelector('.jb-watch'))return;
    const b=document.createElement('button');b.className='jb-watch';b.textContent='▶ Gade live la';
    b.onclick=ev=>{ev.stopPropagation();watch(el.dataset.id)};el.appendChild(b);
  })).observe(document.getElementById('feed'),{childList:true});
}

(async function init(){
  hook();
  await loadLib();
  if(!window.supabase||!window.JBHAS_SB||!JBHAS_SB.isConfigured()||!window.RTCPeerConnection)return;
  const base=SB_URL.replace(/\/+$/,'').replace(/\/rest\/v1$/,'');
  sb=supabase.createClient(base,SB_ANON_KEY,{realtime:{params:{eventsPerSecond:20}}});
  joinLobby();
})();
})();
