/* JBHAS EFFECTS — efè ak filtè style TikTok (rekòdè + live). Yon sèl fichye, pa touche index.html */
(function(){
if(window.__jbfx)return;window.__jbfx=1;
const $=s=>document.querySelector(s),TAU=Math.PI*2;
const css=`
@keyframes jbfxGrad{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
@keyframes fxRise{from{opacity:0;transform:translateY(26px) scale(.78)}to{opacity:1;transform:none}}
@keyframes fxPop{0%{opacity:0;transform:translate(-50%,40px) scale(.6)}20%{opacity:1;transform:translate(-50%,0) scale(1.08)}75%{opacity:1;transform:translate(-50%,-14px) scale(1)}100%{opacity:0;transform:translate(-50%,-52px)}}
@keyframes fxRing{0%,100%{box-shadow:0 0 0 3px var(--accent2),0 0 8px var(--accent2)}50%{box-shadow:0 0 0 3px var(--accent2),0 0 22px var(--accent2)}}
#rfb,#fb{display:none!important}
#jbFxBtn{position:absolute;right:12px;top:calc(env(safe-area-inset-top,0px) + 104px);z-index:54;display:none;flex-direction:column;align-items:center;gap:3px;font-size:10px;font-weight:800;text-shadow:0 1px 4px #000}
#jbFxBtn.on{display:flex}
#jbFxBtn b{width:46px;height:46px;border-radius:50%;background:linear-gradient(135deg,#ff5c7a,#7b5cff,#3de0c5);background-size:200% 200%;animation:jbfxGrad 4s ease infinite;display:grid;place-items:center;font-size:22px;box-shadow:0 4px 16px #0009;transition:transform .15s}
#jbFxBtn:active b{transform:scale(.88)}
#jbFxCv{position:absolute;z-index:53;pointer-events:none;display:none}
#jbFxTray{position:absolute;left:0;right:0;bottom:0;z-index:60;background:linear-gradient(#1a1432f2,#0e0a1ffa);backdrop-filter:blur(14px);border-radius:22px 22px 0 0;padding:12px 0 calc(env(safe-area-inset-bottom,0px) + 14px);transform:translateY(112%);transition:transform .5s cubic-bezier(.2,1.1,.3,1);box-shadow:0 -12px 40px #000a}
#jbFxTray.open{transform:none}
.fxh{display:flex;align-items:center;gap:10px;padding:0 14px 8px 16px}
.fxcur{position:relative;width:44px;height:44px;border-radius:50%;overflow:hidden;border:2px solid #fff;display:grid;place-items:center;background:#222;flex:none}
.fxcur video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.fxcats{display:flex;gap:8px;overflow-x:auto;padding:4px 16px;scrollbar-width:none}.fxcats::-webkit-scrollbar,.fxlist::-webkit-scrollbar{display:none}
.fxcat{flex:none;padding:6px 14px;border-radius:99px;background:#fff1;font-size:13px;font-weight:700;transition:background .2s,transform .15s}
.fxcat:active{transform:scale(.92)}.fxcat.on{background:linear-gradient(90deg,var(--accent),#7b5cff)}
.fxlist{display:flex;gap:12px;overflow-x:auto;padding:12px 16px 4px;scrollbar-width:none}
.fxi{position:relative;flex:none;width:68px;display:flex;flex-direction:column;align-items:center;gap:5px;font-size:11px;font-weight:600;opacity:0;animation:fxRise .5s cubic-bezier(.2,1.2,.3,1) forwards;animation-delay:calc(var(--i)*45ms)}
.fxt{position:relative;width:62px;height:62px;border-radius:50%;overflow:hidden;border:2px solid #fff3;background:linear-gradient(160deg,#3a2a6a,#14102b);display:grid;place-items:center;font-size:26px;transition:transform .15s}
.fxi:active .fxt{transform:scale(.9)}
.fxt video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.fxt span{position:relative;text-shadow:0 1px 6px #000}
.fxi.on .fxt{border-color:#fff;animation:fxRing 1.6s ease infinite}
.tier{position:absolute;top:-3px;right:-2px;z-index:2;font-size:9px;font-weight:900;padding:2px 5px;border-radius:6px;letter-spacing:.3px}
.tier.k4{background:linear-gradient(90deg,#ffc84a,#ff9a3c);color:#2a1800}.tier.k8{background:linear-gradient(90deg,#ff5c7a,#7b5cff);color:#fff}
.fx-pop{position:absolute;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 250px);z-index:61;pointer-events:none;background:#000b;backdrop-filter:blur(6px);padding:8px 18px;border-radius:99px;font-weight:800;font-size:15px;display:flex;align-items:center;gap:8px;animation:fxPop 1.7s ease forwards;white-space:nowrap}
@media(prefers-reduced-motion:reduce){#jbFxBtn b,.fxi.on .fxt{animation:none}}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* ---------- ede pou desen overlay yo ---------- */
const vig=(c,w,h,a,col)=>{col=col||'0,0,0';const g=c.createRadialGradient(w/2,h/2,Math.min(w,h)*.3,w/2,h/2,Math.max(w,h)*.75);g.addColorStop(0,`rgba(${col},0)`);g.addColorStop(1,`rgba(${col},${a})`);c.fillStyle=g;c.fillRect(0,0,w,h)};
const scan=(c,w,h,a)=>{c.fillStyle=`rgba(0,0,0,${a})`;for(let y=0;y<h;y+=4)c.fillRect(0,y,w,1.5)};
const grain=(c,w,h,n)=>{for(let i=0;i<(n||260);i++){c.fillStyle=`rgba(255,255,255,${Math.random()*.12})`;c.fillRect(Math.random()*w,Math.random()*h,1.6,1.6)}};
const stars=(c,w,h,t,n,cols)=>{const k=w/360;for(let i=0;i<n;i++){const u=(i*.61803)%1,v=(i*.754877)%1;c.globalAlpha=.35+.65*Math.abs(Math.sin(t*.003+i));c.font=`${(10+u*14)*k}px serif`;c.fillStyle=cols[i%cols.length];c.fillText('✦',u*w,v*h)}c.globalAlpha=1};
const fall=(c,w,h,t,n,dir,spd,draw)=>{const k=w/360;for(let i=0;i<n;i++){const u=(i*.61803)%1,v=(i*.37+i*i*.013)%1,p=((t*spd*(.6+u*.8))+v)%1,y=(dir>0?p:1-p)*h*1.1-h*.05,x=u*w+Math.sin(t*.001+i)*w*.035;draw(x,y,i,k,u)}};
const COL=['#ff5c7a','#ffc84a','#3de0c5','#7b5cff','#4da3ff','#fff'];
const confetti=(c,w,h,t)=>fall(c,w,h,t,46,1,.00009,(x,y,i,k)=>{c.save();c.translate(x,y);c.rotate(t*.003+i);c.fillStyle=COL[i%6];c.fillRect(-4*k,-2*k,8*k,4*k);c.restore()});
const hearts=(c,w,h,t)=>fall(c,w,h,t,22,-1,.00007,(x,y,i,k,u)=>{c.globalAlpha=.85;c.font=`${(16+u*14)*k}px serif`;c.fillText(i%3?'💖':'❤️',x,y);c.globalAlpha=1});
const snow=(c,w,h,t)=>fall(c,w,h,t,60,1,.00006,(x,y,i,k,u)=>{c.fillStyle='rgba(255,255,255,.85)';c.beginPath();c.arc(x,y,(1.5+u*2.5)*k,0,TAU);c.fill()});
const fire=(c,w,h,t)=>{const g=c.createLinearGradient(0,h,0,h*.62);g.addColorStop(0,'rgba(255,90,20,.4)');g.addColorStop(1,'rgba(255,90,20,0)');c.fillStyle=g;c.fillRect(0,h*.62,w,h*.38);
  fall(c,w,h,t,50,-1,.00012,(x,y,i,k,u)=>{c.fillStyle=`rgba(255,${120+u*100|0},30,.75)`;c.beginPath();c.arc(x,y,(1.5+u*2.8)*k,0,TAU);c.fill()})};
const aurora=(c,w,h,t)=>{c.save();c.globalCompositeOperation='screen';[[.3,'0,255,160'],[.7,'160,80,255']].forEach(([p,col],i)=>{const x=w*(p+.2*Math.sin(t*.0007+i*2)),y=h*(.35+.12*Math.cos(t*.0009+i)),g=c.createRadialGradient(x,y,0,x,y,w*.7);g.addColorStop(0,`rgba(${col},.35)`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.fillRect(0,0,w,h)});c.restore()};
const glitch=(c,w,h,t)=>{if(Math.floor(t/90)%6<2){const k=w/360;for(let i=0;i<4;i++){const y=Math.random()*h,bh=(4+Math.random()*30)*k,o=(Math.random()-.5)*30*k;c.fillStyle=i%2?'rgba(0,255,255,.28)':'rgba(255,0,140,.28)';c.fillRect(o,y,w,bh)}}scan(c,w,h,.08)};
const vhs=(c,w,h,t)=>{scan(c,w,h,.2);grain(c,w,h,200);c.fillStyle='rgba(255,255,255,.08)';c.fillRect(0,(t*.15)%h,w,h*.04);vig(c,w,h,.35)};

/* ---------- lis efè yo: n=non, i=ikòn, c=kategori, t=nivo, f=filtè CSS (oswa fonksyon anime), o=overlay ---------- */
const FX=[
 {n:'Glow',i:'✨',c:'Bèl',t:'HD',f:'brightness(1.12) contrast(1.05) saturate(1.25) blur(.35px)'},
 {n:'Soft Skin',i:'🌸',c:'Bèl',t:'HD',f:'brightness(1.18) contrast(.92) saturate(1.1) blur(.6px)'},
 {n:'Golden Hour',i:'🌇',c:'Bèl',t:'4K',f:'sepia(.35) saturate(1.5) brightness(1.1) hue-rotate(-10deg)',o:(c,w,h)=>vig(c,w,h,.35,'255,170,60')},
 {n:'Pastel Dream',i:'🦄',c:'Bèl',t:'4K',f:'saturate(.75) brightness(1.22) contrast(.9) hue-rotate(12deg)',o:(c,w,h,t)=>stars(c,w,h,t,18,['#ffd1f0','#d1e8ff','#fff3b0'])},
 {n:'Rose Gold',i:'🌹',c:'Bèl',t:'8K',f:'sepia(.25) saturate(1.7) hue-rotate(-18deg) brightness(1.12) contrast(1.05)',o:(c,w,h,t)=>{vig(c,w,h,.3,'255,120,150');stars(c,w,h,t,14,['#ffe1ea','#fff'])}},
 {n:'Noir',i:'🎞️',c:'Fim',t:'HD',f:'grayscale(1) contrast(1.3)'},
 {n:'Vintage 70',i:'📼',c:'Fim',t:'4K',f:'sepia(.6) contrast(1.15) saturate(1.3)',o:(c,w,h)=>{vig(c,w,h,.5);grain(c,w,h)}},
 {n:'Film Grain',i:'🎬',c:'Fim',t:'4K',f:'contrast(1.15) brightness(.92) sepia(.2)',o:(c,w,h)=>{grain(c,w,h,420);vig(c,w,h,.35)}},
 {n:'Cinema',i:'🍿',c:'Fim',t:'8K',f:'contrast(1.25) saturate(1.15) brightness(.95) sepia(.12) hue-rotate(-6deg)',o:(c,w,h)=>{c.fillStyle='#000';c.fillRect(0,0,w,h*.09);c.fillRect(0,h*.91,w,h*.09);vig(c,w,h,.4)}},
 {n:'Neon Pink',i:'💗',c:'Neon',t:'4K',f:'hue-rotate(300deg) saturate(2.4) contrast(1.2)',o:(c,w,h)=>{vig(c,w,h,.5,'255,40,140');scan(c,w,h,.1)}},
 {n:'Cyber',i:'🤖',c:'Neon',t:'8K',f:'hue-rotate(180deg) saturate(2.2) contrast(1.25)',o:(c,w,h)=>{vig(c,w,h,.5,'0,220,255');scan(c,w,h,.18)}},
 {n:'Aurora',i:'🌌',c:'Neon',t:'8K',f:t=>`hue-rotate(${(t*.03)%360}deg) saturate(1.8) contrast(1.1) brightness(1.05)`,o:aurora},
 {n:'Rainbow',i:'🌈',c:'Neon',t:'8K',f:t=>`hue-rotate(${(t*.08)%360}deg) saturate(${(1.6+.5*Math.sin(t*.004)).toFixed(2)}) brightness(${(1.05+.1*Math.sin(t*.006)).toFixed(2)})`},
 {n:'Confetti',i:'🎉',c:'Fèt',t:'4K',f:'saturate(1.3) brightness(1.08)',o:confetti},
 {n:'Kè',i:'💖',c:'Fèt',t:'4K',f:'saturate(1.3) hue-rotate(-12deg) brightness(1.08)',o:hearts},
 {n:'Etensèl',i:'⭐',c:'Fèt',t:'4K',f:'brightness(1.1) contrast(1.05) saturate(1.2)',o:(c,w,h,t)=>stars(c,w,h,t,34,['#fff','#ffe680','#bfe6ff'])},
 {n:'Nèj',i:'❄️',c:'Fèt',t:'HD',f:'brightness(1.1) saturate(.9) hue-rotate(10deg)',o:snow},
 {n:'Dife',i:'🔥',c:'Fèt',t:'8K',f:'sepia(.4) saturate(1.9) contrast(1.15) hue-rotate(-15deg)',o:fire},
 {n:'Glitch',i:'📺',c:'Glitch',t:'8K',f:'contrast(1.25) saturate(1.5)',o:glitch},
 {n:'VHS',i:'📹',c:'Glitch',t:'8K',f:'saturate(.9) contrast(1.1) blur(.3px) sepia(.15)',o:vhs},
 {n:'Dream Blur',i:'🫧',c:'Glitch',t:'4K',f:'blur(1.1px) brightness(1.2) saturate(1.4)'}
];
const fstr=(e,t)=>typeof e.f==='function'?e.f(t||0):e.f;
/* anrejistre yo nan FILTERS pou rekòdè a ak live la itilize yo */
const ORIG=FILTERS.length;
const NONE={n:'Nòmal',i:'⊘',c:'Tout',t:'HD',f:'none',idx:0};
FX.forEach(e=>{e.idx=FILTERS.length;FILTERS.push([e.n,fstr(e,0)])});
const CLASSIC=FILTERS.slice(1,ORIG).map((f,i)=>({n:f[0],i:'🎨',c:'Klasik',t:'HD',f:f[1],idx:i+1}));
const ALL=[NONE,...FX,...CLASSIC];
const CATS=['Tout','Bèl','Fim','Neon','Fèt','Glitch','Klasik'];
let active=NONE,cat='Tout',raf=0,tray=null,cv=null,btn=null;

/* ---------- kontèks: rekòdè oswa live ---------- */
const ctxNow=()=>$('#rec').classList.contains('on')?'rec':($('#lv').classList.contains('on')&&LV.stream&&LV.stream.getVideoTracks().length?'live':null);
const stream=()=>{const c=ctxNow();return c==='rec'?RC.st:c==='live'?LV.stream:null};
const targets=()=>{const c=ctxNow();return c==='rec'?[$('#rv')]:c==='live'?[...document.querySelectorAll('#stage video.cam')]:[]};

/* ---------- apèsi sou ekran (overlay canvas) ---------- */
function loop(t){
  raf=0;
  const c=ctxNow();
  if(!c||(!active.o&&typeof active.f!=='function')){if(cv)cv.style.display='none';return}
  if(typeof active.f==='function'){const s=active.f(t);FILTERS[active.idx][1]=s;targets().forEach(v=>{if(v)v.style.filter=s})}
  const v=targets()[0];
  if(active.o&&v){
    const ar=$('#app').getBoundingClientRect(),r=v.getBoundingClientRect(),w=Math.min(720,Math.round(r.width)),h=Math.round(w*r.height/Math.max(1,r.width));
    if(w>10&&h>10){
      if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
      cv.style.cssText=`display:block;left:${r.left-ar.left}px;top:${r.top-ar.top}px;width:${r.width}px;height:${r.height}px`;
      const x=cv.getContext('2d');x.clearRect(0,0,w,h);x.save();active.o(x,w,h,t);x.restore();
    }
  }else if(cv)cv.style.display='none';
  raf=requestAnimationFrame(loop);
}
const kick=()=>{if(!raf)raf=requestAnimationFrame(loop)};

/* overlay yo sou videyo ki anrejistre a tou (sèlman pandan anrejistreman an) */
const oW=window.drawWatermarkOnCanvas;
window.drawWatermarkOnCanvas=function(ctx,w,h){
  if(active.o&&RC.on){try{ctx.save();active.o(ctx,w,h,performance.now());ctx.restore()}catch{}}
  return oW.apply(this,arguments);
};

/* ---------- tablèt efè a ---------- */
function thumb(e,k,i){
  const hasV=!!stream();
  return `<button class="fxi ${active===e?'on':''}" data-k="${k}" style="--i:${i}" onclick="jbFx.pick(${k})">
    ${e.t==='HD'?'':`<span class="tier ${e.t==='4K'?'k4':'k8'}">${e.t}</span>`}
    <div class="fxt">${hasV?'<video muted playsinline autoplay></video>':''}<span>${e.i}</span></div>${esc(e.n)}</button>`;
}
function attach(){
  const s=stream();if(!s||!tray)return;
  const mirror=ctxNow()==='rec'&&RC.face==='user';
  tray.querySelectorAll('.fxi').forEach(b=>{
    const v=b.querySelector('video');if(!v)return;
    const e=ALL[+b.dataset.k];v.srcObject=s;v.style.filter=fstr(e,0);if(mirror)v.style.transform='scaleX(-1)';v.play().catch(()=>{});
  });
  updCur();
}
function updCur(){
  const c=document.getElementById('fxCur'),n=document.getElementById('fxCurN'),t=document.getElementById('fxCurT');
  if(!c)return;
  const s=stream();
  c.innerHTML=(s?'<video muted playsinline autoplay></video>':'')+`<span>${active.i}</span>`;
  const v=c.querySelector('video');if(v){v.srcObject=s;v.style.filter=fstr(active,0);if(ctxNow()==='rec'&&RC.face==='user')v.style.transform='scaleX(-1)';v.play().catch(()=>{})}
  n.textContent=active.n;t.textContent=active===NONE?'Pa gen efè':(active.t==='HD'?'Efè HD':'Efè '+active.t+' ⚡');
}
function render(){
  const list=[NONE,...ALL.filter(e=>e!==NONE&&(cat==='Tout'?e.c!=='Klasik':e.c===cat))];
  tray.innerHTML=`<div class="fxh"><div class="fxcur" id="fxCur"></div><div style="flex:1"><b id="fxCurN"></b><div class="muted" id="fxCurT"></div></div><button class="close" aria-label="Fèmen" onclick="jbFx.close()">×</button></div>
    <div class="fxcats">${CATS.map(c=>`<button class="fxcat ${c===cat?'on':''}" onclick="jbFx.cat('${c}')">${c}</button>`).join('')}</div>
    <div class="fxlist">${list.map((e,i)=>thumb(e,ALL.indexOf(e),i)).join('')}</div>`;
  attach();
}
function open(){
  if(!ctxNow())return;
  render();requestAnimationFrame(()=>requestAnimationFrame(()=>tray.classList.add('open')));
}
function close(){
  if(!tray)return;tray.classList.remove('open');
  setTimeout(()=>{if(!tray.classList.contains('open'))tray.innerHTML=''},520);
}
function pop(e){
  const p=document.createElement('div');p.className='fx-pop';
  p.innerHTML=`<span style="font-size:20px">${e.i}</span>${esc(e.n)}${e.t==='HD'?'':` <span class="tier ${e.t==='4K'?'k4':'k8'}" style="position:static">${e.t}</span>`}`;
  $('#app').appendChild(p);setTimeout(()=>p.remove(),1800);
}
function pick(k){
  const e=ALL[k],c=ctxNow();if(!c)return;
  active=e;
  if(c==='rec')recF(e.idx);else setF(e.idx);
  tray.querySelectorAll('.fxi').forEach(b=>b.classList.toggle('on',+b.dataset.k===k));
  updCur();pop(e);kick();
}
window.jbFx={close,pick,cat(c){cat=c;render()}};

/* ---------- bouton ✨ + kenbe tout bagay an sinkwonizasyon ---------- */
function sync(){
  const c=ctxNow();
  btn.classList.toggle('on',!!c);
  if(!c){close();if(cv)cv.style.display='none'}
}
function reset(){active=NONE;close();if(cv)cv.style.display='none';sync()}
function init(){
  const app=$('#app');
  cv=document.createElement('canvas');cv.id='jbFxCv';app.appendChild(cv);
  tray=document.createElement('div');tray.id='jbFxTray';app.appendChild(tray);
  btn=document.createElement('button');btn.id='jbFxBtn';btn.setAttribute('aria-label','Efè');
  btn.innerHTML='<b>✨</b>Efè';btn.onclick=()=>tray.classList.contains('open')?close():open();app.appendChild(btn);
  ['#rec','#lv'].forEach(s=>{
    let was=$(s).classList.contains('on');
    new MutationObserver(()=>{const now=$(s).classList.contains('on');if(now&&!was)reset();else sync();was=now}).observe($(s),{attributes:true,attributeFilter:['class']});
  });
  setInterval(sync,1500); /* pou live la, lè kamera a pare */
}
init();
})();
