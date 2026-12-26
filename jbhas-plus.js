/* JBHAS PLUS — animasyon, efè ak fonksyon an plis. Pa retire anyen nan index.html */
(function(){
const css=`
@keyframes aurora{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
@keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
@keyframes floatY{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
@keyframes pulseGlow{0%,100%{box-shadow:0 3px 12px #2563eb55,0 3px 12px #ef444455}50%{box-shadow:0 0 22px #2563eb99,0 0 26px #ef4444aa}}
@keyframes slideUp{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}
@keyframes popIn{0%{opacity:0;transform:scale(.4)}60%{opacity:1;transform:scale(1.15)}100%{opacity:1;transform:scale(1)}}
@keyframes riseHeart{0%{opacity:1;transform:translate(-50%,-50%) scale(.4) rotate(var(--r))}100%{opacity:0;transform:translate(calc(-50% + var(--dx)),-260px) scale(1.5) rotate(var(--r))}}
@keyframes ripple{to{transform:scale(4);opacity:0}}
@keyframes tapPop{0%{opacity:.95;transform:translate(-50%,-50%) scale(.6)}100%{opacity:0;transform:translate(-50%,-50%) scale(1.6)}}
@keyframes hint{0%,100%{opacity:.0;transform:translate(-50%,10px)}30%,70%{opacity:1;transform:translate(-50%,-6px)}}
@keyframes spinIn{from{opacity:0;transform:rotate(-12deg) scale(.7)}to{opacity:1;transform:none}}
.app::before{content:"";position:absolute;inset:0;z-index:0;pointer-events:none;background:linear-gradient(120deg,#ff5c7a22,#2563eb22,#3de0c522,#ff5c7a22);background-size:300% 300%;animation:aurora 14s ease infinite}
.logo{background:linear-gradient(90deg,#fff 0%,#ff5c7a 25%,#3de0c5 50%,#ff5c7a 75%,#fff 100%);background-size:200% auto;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:shimmer 5s linear infinite;filter:drop-shadow(0 0 8px #ff5c7a66)}
.logo b{-webkit-text-fill-color:transparent}
.tabs button{transition:color .25s,transform .2s}.tabs button:active{transform:scale(.92)}
.tabs .on{animation:popIn .35s ease}
.wal{animation:floatY 3s ease-in-out infinite;text-shadow:0 0 10px #ffc84a88}
nav button{transition:transform .2s,color .2s}nav button:active{transform:scale(.88)}
nav button:hover{color:var(--text)}nav button em{display:inline-block;transition:transform .25s}nav button:active em{transform:translateY(-3px) scale(1.2)}
nav .plus{animation:pulseGlow 2.6s ease-in-out infinite;transition:transform .2s}nav .plus:active{transform:scale(.9) rotate(90deg)}
.side .av{box-shadow:0 0 0 0 #3de0c588;animation:pulseRing 2.4s infinite}
@keyframes pulseRing{0%{box-shadow:0 0 0 0 #3de0c588}70%{box-shadow:0 0 0 12px #3de0c500}100%{box-shadow:0 0 0 0 #3de0c500}}
.side .lk.on em{animation:popIn .4s ease}
.live{animation:pulseGlow 1.6s infinite}
.ring{background-size:200% 200%;animation:aurora 4s ease infinite}
.sheet{box-shadow:0 -10px 40px #000a;transition:transform .35s cubic-bezier(.2,.9,.25,1)}
.btn,.r,.chip,.outro-btn{position:relative;overflow:hidden;transition:transform .15s,filter .2s}
.btn:active,.chip:active,.outro-btn:active{transform:scale(.96)}.r:active{background:#fff1}
.btn:hover{filter:brightness(1.12)}
.gg button{transition:transform .2s,box-shadow .2s}.gg button:active{transform:scale(.9)}
.gg button:hover{transform:translateY(-3px);box-shadow:0 6px 16px #0006}
.card{transition:transform .2s}.card:active{transform:scale(.99)}
.tl{transition:transform .2s}.tl:active{transform:scale(.95)}
.pst b{background:linear-gradient(90deg,#fff,#3de0c5);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.ph .ava,.ph-av-wrap .ava{box-shadow:0 0 0 3px #0e0a1f,0 0 0 5px #ff5c7a,0 0 24px #ff5c7a66;animation:spinIn .6s ease}
.toast{box-shadow:0 8px 24px #0007}
.rip{position:absolute;border-radius:50%;background:#ffffff55;width:40px;height:40px;margin:-20px 0 0 -20px;transform:scale(0);animation:ripple .6s ease-out;pointer-events:none}
.jb-heart{position:absolute;z-index:80;font-size:44px;pointer-events:none;animation:riseHeart 1.1s ease-out forwards}
.jb-tap{position:absolute;z-index:40;font-size:64px;pointer-events:none;animation:tapPop .6s ease-out forwards;filter:drop-shadow(0 2px 10px #000a)}
.jb-prog{position:absolute;left:0;right:0;bottom:calc(env(safe-area-inset-bottom,0px) + 58px);height:3px;background:#fff2;z-index:4;pointer-events:none}
.jb-prog i{display:block;height:100%;width:0;background:linear-gradient(90deg,var(--accent),var(--accent2));box-shadow:0 0 8px var(--accent2)}
.jb-hint{position:absolute;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 120px);z-index:60;background:#000a;padding:8px 16px;border-radius:20px;font-size:13px;font-weight:700;pointer-events:none;animation:hint 3.2s ease 1.2s both;opacity:0}
.jb-top{position:absolute;right:14px;bottom:calc(env(safe-area-inset-bottom,0px) + 70px);z-index:7;width:40px;height:40px;border-radius:50%;background:#000a;border:1px solid #fff3;display:none;place-items:center;font-size:18px;animation:popIn .3s ease}
.jb-top.on{display:grid}
.dl-link{display:block;word-break:break-all;text-align:center;color:var(--accent2);font-weight:700;text-decoration:none;padding:6px}

@keyframes bump{0%{transform:scale(1)}40%{transform:scale(1.35) rotate(-8deg)}100%{transform:scale(1)}}
@keyframes bumpI{0%{transform:translateX(-50%) scale(1)}40%{transform:translateX(-50%) scale(1.55)}100%{transform:translateX(-50%) scale(1)}}
.jb-bump em{display:inline-block;animation:bump .45s ease}.tabs .jb-bump{animation:bump .4s ease}.av i.jb-bump{animation:bumpI .45s ease}
.side{gap:7px}.side button{min-width:40px;font-size:11px}.side button em{font-size:22px}
.av{width:40px;height:40px;margin-bottom:6px}.av i{width:17px;height:17px;line-height:17px;font-size:12px;bottom:-8px}
nav button{font-size:10px}nav button em{font-size:19px}nav .plus{width:48px;height:32px;font-size:22px}.wal{font-size:12px}
.jb-top{left:14px;right:auto;bottom:calc(env(safe-area-inset-bottom,0px) + 112px)}
.jb-seek{position:absolute;left:14px;right:14px;bottom:calc(env(safe-area-inset-bottom,0px) + 68px);z-index:6;display:none;align-items:center;gap:8px;font-size:11px;font-weight:700;font-variant-numeric:tabular-nums;background:#000a;padding:6px 12px;border-radius:14px;backdrop-filter:blur(6px)}
.jb-seek.show{display:flex;animation:popIn .25s ease}
.jb-seek input{flex:1;margin:0;padding:0;height:20px;background:none;border:0;accent-color:var(--accent);touch-action:none}
.jb-seek span{min-width:34px;text-align:center}
@media(prefers-reduced-motion:reduce){.app::before,.logo,.wal,nav .plus,.live,.ring,.side .av{animation:none!important}}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const app=()=>document.getElementById('app');

/* Ripple sou bouton yo */
document.addEventListener('pointerdown',e=>{
  const b=e.target.closest('.btn,.r,.chip,.outro-btn');if(!b)return;
  const r=b.getBoundingClientRect(),s=document.createElement('span');
  s.className='rip';s.style.left=(e.clientX-r.left)+'px';s.style.top=(e.clientY-r.top)+'px';
  b.appendChild(s);setTimeout(()=>s.remove(),650);
},true);

/* Kè k ap monte lè w double-tap */
function hearts(x,y){
  const a=app(),ar=a.getBoundingClientRect();
  ['❤️','💖','💗','✨','💕'].forEach((h,i)=>{
    const el=document.createElement('div');el.className='jb-heart';el.textContent=h;
    el.style.left=(x-ar.left)+'px';el.style.top=(y-ar.top)+'px';
    el.style.setProperty('--dx',(Math.random()*120-60)+'px');
    el.style.setProperty('--r',(Math.random()*50-25)+'deg');
    el.style.animationDelay=(i*70)+'ms';
    a.appendChild(el);setTimeout(()=>el.remove(),1500);
  });
}
document.addEventListener('dblclick',e=>{if(e.target.closest('.post')&&!e.target.closest('.side,.info a'))hearts(e.clientX,e.clientY)});

/* Ikòn play/pause lè w tape sou videyo */
document.addEventListener('click',e=>{
  const p=e.target.closest('.post');if(!p||e.target.closest('.side,.user,.ad-cta,.outro'))return;
  const v=p.querySelector('video');if(!v)return;
  setTimeout(()=>{
    const el=document.createElement('div'),ar=app().getBoundingClientRect();
    el.className='jb-tap';el.textContent=v.paused?'⏸️':'▶️';
    el.style.left=(e.clientX-ar.left)+'px';el.style.top=(e.clientY-ar.top)+'px';
    app().appendChild(el);setTimeout(()=>el.remove(),650);
  },60);
});

/* Ba pwogrè videyo */
document.addEventListener('timeupdate',e=>{
  const v=e.target;if(v.tagName!=='VIDEO')return;
  const p=v.closest('.post');if(!p)return;
  let b=p.querySelector('.jb-prog');
  if(!b){b=document.createElement('div');b.className='jb-prog';b.innerHTML='<i></i>';p.appendChild(b)}
  if(v.duration)b.firstChild.style.width=(v.currentTime/v.duration*100)+'%';
},true);

/* Bouton tounen anwo */
function topBtn(){
  const f=document.getElementById('feed');if(!f)return;
  const b=document.createElement('button');b.className='jb-top';b.setAttribute('aria-label','Tounen anwo');b.textContent='⬆️';
  b.onclick=()=>f.scrollTo({top:0,behavior:'smooth'});app().appendChild(b);
  f.addEventListener('scroll',()=>b.classList.toggle('on',f.scrollTop>f.clientHeight*1.5),{passive:true});
}

/* Endikasyon "glise anlè" yon sèl fwa */
function hint(){
  if(localStorage.getItem('jb_hint'))return;
  const h=document.createElement('div');h.className='jb-hint';h.textContent='👆 Glise anlè pou wè lòt videyo';
  app().appendChild(h);setTimeout(()=>h.remove(),5000);
  try{localStorage.setItem('jb_hint','1')}catch{}
}

/* Konfeti bonjan pou kado chè (an plis efè yo ki egziste deja) */
window.jbConfetti=function(n=40){
  const a=app();for(let i=0;i<n;i++){
    const c=document.createElement('div');c.className='jb-heart';
    c.textContent=['🎉','✨','⭐','💎','🎊'][i%5];c.style.fontSize=(16+Math.random()*18)+'px';
    c.style.left=Math.random()*100+'%';c.style.top='80%';
    c.style.setProperty('--dx',(Math.random()*160-80)+'px');c.style.setProperty('--r',(Math.random()*360)+'deg');
    c.style.animationDelay=(Math.random()*500)+'ms';a.appendChild(c);setTimeout(()=>c.remove(),1900);
  }
};

/* Paj Download App: sèlman lyen + bouton */
let deferred=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e});
function installOverride(){
  window.installJbhasApp=async function(){
    if(deferred){
      deferred.prompt();
      try{const c=await deferred.userChoice;if(c&&c.outcome==='accepted'&&window.toast)toast('JBHAS enstale ✅')}catch{}
      deferred=null;return;
    }
    const url=location.origin+location.pathname;
    window.sheet('📲 Download App',`
      <div class="card"><a class="dl-link" href="${url}" target="_blank" rel="noopener">${url}</a></div>
      <button class="btn ads-btn" id="jbDl">📲 Download App</button>`);
    document.getElementById('jbDl').onclick=()=>{
      if(navigator.clipboard)navigator.clipboard.writeText(url).then(()=>{toast('Lyen kopye ✅');if(window.jbConfetti)jbConfetti(18)});
      else toast(url);
    };
  };
}

/* Followers -> Supabase (rezoud id yo an uuid anvan ensèsyon an) */
function patchFollowers(){
  const X=window.JBHAS_SB;if(!X||X._fp)return;X._fp=true;
  const base=SB_URL.replace(/\/+$/,'').replace(/\/rest\/v1$/,'');
  const HD={'Content-Type':'application/json',apikey:SB_ANON_KEY,Authorization:'Bearer '+SB_ANON_KEY};
  const isId=s=>/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(String(s));
  const fail=m=>{toast(m);try{X.state.lastError='[followers] '+m}catch{}return{ok:false,errorMsg:m}};
  async function toId(x){
    if(isId(x))return x;
    const h=String(x);
    const l=(D.profiles||[]).find(p=>String(p.handle).toLowerCase()===h.toLowerCase());
    if(l&&l.id)return l.id;
    try{
      const r=await fetch(`${base}/rest/v1/profiles?select=id,handle&handle=eq.${encodeURIComponent(h)}`,{headers:HD});
      const j=await r.json();if(Array.isArray(j)&&j[0]&&j[0].id)return j[0].id;
    }catch{}
    return null;
  }
  const doFollow=async(a,b)=>{
    const f=await toId(a),t=await toId(b);
    if(!f)return fail('Konekte sou yon kont reyèl anvan ou swiv moun');
    if(!t)return{ok:false,errorMsg:'demo'};
    const ex=await fetch(`${base}/rest/v1/followers?select=id&follower_id=eq.${f}&following_id=eq.${t}`,{headers:HD}).then(r=>r.json()).catch(()=>[]);
    if(Array.isArray(ex)&&ex.length)return{ok:true,dup:true};
    const r=await fetch(`${base}/rest/v1/followers`,{method:'POST',headers:Object.assign({Prefer:'return=representation'},HD),body:JSON.stringify({follower_id:f,following_id:t})});
    if(!r.ok){const e=await r.text();return fail('Followers Supabase: '+e.slice(0,140))}
    toast('✅ Followers sove sou Supabase');return{ok:true};
  };
  const fl={};
  X.followUser=(a,b)=>{X._last=Date.now();const k=a+'|'+b;return fl[k]||(fl[k]=doFollow(a,b).finally(()=>setTimeout(()=>{delete fl[k]},4000)))};
  X.unfollowUser=async(a,b)=>{X._last=Date.now();
    const f=await toId(a),t=await toId(b);if(!f||!t)return{ok:false};
    const r=await fetch(`${base}/rest/v1/followers?follower_id=eq.${f}&following_id=eq.${t}`,{method:'DELETE',headers:HD});
    return{ok:r.ok};
  };
}


function smart(){
  const RA=window.renderAll;let lastSig=null;
  const sig=()=>{try{return JSON.stringify([TAB,D.me.handle,(D.me.avatar||'').length,D.set,all().map(p=>[p.id,p.likes,!!D.liked[p.id],!!D.saved[p.id],(D.com[p.id]||[]).length,!!D.follow[p.user]]),D.status.map(s=>s.id),Object.keys(D.sseen).length,D.stars])}catch{return Math.random()}};
  /* Pa re-rann tout feed la si anyen pa chanje (videyo a pa kanpe ankò) */
  window.renderAll=function(){
    const s=sig();
    if(s===lastSig&&document.querySelector('#feed .post')){const w=document.getElementById('wal');if(w)w.textContent='💎 '+num(D.wallet);badge();return}
    lastSig=s;
    const pv=[...document.querySelectorAll('#feed .post')].map(p=>[p.dataset.id,p.querySelector('video')]).find(x=>x[1]&&!x[1].paused);
    const id=pv&&pv[0],t=pv?pv[1].currentTime:0;
    RA();
    if(id){const nv=document.querySelector(`#feed .post[data-id="${id}"] video`);if(nv){const go=()=>{try{nv.currentTime=t}catch{}};nv.readyState>0?go():nv.addEventListener('loadedmetadata',go,{once:true})}}
  };
  const quiet=fn=>(...a)=>{const o=window.renderAll;window.renderAll=function(){const w=document.getElementById('wal');if(w)w.textContent='💎 '+num(D.wallet);badge()};try{return fn(...a)}finally{window.renderAll=o}};
  /* Ti + a: chanje sèlman ti kòb la, pa tout ekran an */
  const ofol=window.fol;
  window.fol=function(u){
    const t0=Date.now(),was=!!D.follow[u];
    quiet(ofol)(u);
    const now=!!D.follow[u];
    document.querySelectorAll('#feed .post').forEach(p=>{if((p.querySelector('.user span')||{}).textContent===u){const i=p.querySelector('.av i');if(i)i.textContent=now?'✓':'+'}});
    lastSig=sig();
    const X=window.JBHAS_SB;
    if(was!==now&&X&&X.isConfigured()&&!isFake(u)&&u!==D.me.handle){
      if(!D.me.loggedIn)toast('Konekte sou yon kont pou followers yo sove sou Supabase');
      else setTimeout(()=>{if(!(X._last>=t0))(now?X.followUser:X.unfollowUser)(D.me.handle,u)},1200);
    }
  };
  const osv=window.sv;
  window.sv=function(id){
    quiet(osv)(id);
    const b=document.querySelector(`#feed .post[data-id="${id}"] button[onclick="sv('${id}')"]`);
    if(b){b.classList.toggle('on',!!D.saved[id]);const em=b.querySelector('em');if(em)em.textContent=D.saved[id]?'🔖':'📑'}
    lastSig=sig();
  };
  /* Se sèlman bouton ou klike a ki anime */
  document.addEventListener('click',e=>{
    const b=e.target.closest('.side button,nav button:not(.plus),.tabs button,.av i');if(!b)return;
    b.classList.remove('jb-bump');void b.offsetWidth;b.classList.add('jb-bump');setTimeout(()=>b.classList.remove('jb-bump'),500);
  });
  /* Ba pou avanse / retounen videyo: yon klik parèt, yon klik disparèt */
  const mm=t=>{t=Math.max(0,Math.floor(t||0));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')};
  function upd(p){
    const b=p.querySelector('.jb-seek'),v=p.querySelector('video');if(!b||!v||!v.duration)return;
    if(!b._drag)b.querySelector('input').value=v.currentTime/v.duration*1000;
    b.querySelector('.a').textContent=mm(v.currentTime);b.querySelector('.r').textContent='-'+mm(v.duration-v.currentTime);
  }
  function seekBar(p){
    let b=p.querySelector('.jb-seek');if(b)return b;
    b=document.createElement('div');b.className='jb-seek';
    b.innerHTML='<span class="a">0:00</span><input type="range" min="0" max="1000" value="0" aria-label="Avanse videyo"><span class="r">-0:00</span>';
    const v=p.querySelector('video'),rg=b.querySelector('input');
    rg.addEventListener('input',()=>{if(v.duration){v.currentTime=rg.value/1000*v.duration;upd(p)}});
    rg.addEventListener('pointerdown',()=>{b._drag=1});
    ['pointerup','pointercancel','change'].forEach(ev=>rg.addEventListener(ev,()=>{b._drag=0}));
    p.appendChild(b);return b;
  }
  document.addEventListener('click',e=>{if(e.target.closest('.jb-seek'))e.stopPropagation()},true);
  document.addEventListener('click',e=>{
    const p=e.target.closest('.post');if(!p||e.target.closest('.side,.user,.ad-cta,.outro,.jb-seek')||!p.querySelector('video'))return;
    seekBar(p).classList.toggle('show');upd(p);
  });
  document.addEventListener('timeupdate',e=>{const p=e.target.closest&&e.target.closest('.post');if(p)upd(p)},true);
  /* Stori: tout stori yon moun nan yon sèl dosye, epi li kontinye ak stori zanmi yo */
  const oOpen=window.openSt;
  window.openSt=function(u){
    const by={};active().forEach(s=>(by[s.user]=by[s.user]||[]).push(s));
    const me=D.me.handle,seen=x=>by[x].every(s=>D.sseen[s.id]);
    const others=Object.keys(by).filter(x=>x!==u&&x!==me).sort((x,y)=>seen(x)-seen(y));
    SV.q=[u,...others];SV.qi=0;oOpen(u);
  };
  const load=u=>{SV.l=active().filter(s=>s.user===u).sort((a,b)=>a.ts-b.ts)};
  window.stNext=function(){
    SV.i++;if(SV.i<SV.l.length)return showSt();
    if(SV.q&&SV.qi+1<SV.q.length){SV.qi++;load(SV.q[SV.qi]);const f=SV.l.findIndex(s=>!D.sseen[s.id]);SV.i=f<0?0:f;return showSt()}
    closeSt();
  };
  window.stPrev=function(){
    if(SV.i>0){SV.i--;return showSt()}
    if(SV.q&&SV.qi>0){SV.qi--;load(SV.q[SV.qi]);SV.i=Math.max(0,SV.l.length-1)}
    showSt();
  };
}

/* Stori ak foto: sove foto a nan Storage, epi repare stori ki gen imaj vid */
function fixStatus(){
  const X=window.JBHAS_SB;if(!X||X._fs)return;X._fs=true;
  const ols=X.listStatuses;
  X.listStatuses=async function(){
    const r=await ols.apply(X,arguments);
    try{
      if(r&&r.ok&&Array.isArray(r.data)){
        r.data.forEach(x=>{const s=D.status.find(y=>String(y.id)===String(x.id));if(s&&!s.src&&x.media_url)s.src=x.media_url});
        D.status=D.status.filter(s=>s.kind==='text'||s.src);
      }
    }catch{}
    return r;
  };
  const oAdd=window.stAdd;
  window.stAdd=async function(o){
    try{
      if(o&&o.kind==='img'&&String(o.src||'').startsWith('data:')&&X.isConfigured()){
        toast('Ap voye foto statu a…');
        const blob=await (await fetch(o.src)).blob();
        const up=await X.uploadMedia(blob,'statuses');
        if(up.ok&&up.publicUrl)o.src=up.publicUrl;
      }
    }catch{}
    return oAdd(o);
  };
}

function init(){installOverride();topBtn();hint();patchFollowers();smart();fixStatus()}
/* Script defer yo (camera-filters.js, followers.js) mache anvan DOMContentLoaded, kidonk nou pase dènye */
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
window.addEventListener('load',installOverride);
})();
