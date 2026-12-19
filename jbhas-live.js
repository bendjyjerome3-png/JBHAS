/* JBHAS LIVE — tout fonksyon sal live la nan yon sèl fichye (pa touche index.html) */
(function(){
const css=`
@keyframes lvRise{0%{opacity:1;transform:translate(0,0) scale(.5) rotate(var(--r))}100%{opacity:0;transform:translate(var(--dx),-300px) scale(1.4) rotate(var(--r))}}
@keyframes lvPulse{0%,100%{box-shadow:0 0 0 0 #ff5c7a88}70%{box-shadow:0 0 0 12px #ff5c7a00}}
@keyframes lvIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
#jbLvPill{position:absolute;top:calc(env(safe-area-inset-top,0px) + 58px);left:10px;z-index:8;background:#000a;backdrop-filter:blur(6px);padding:5px 12px;border-radius:14px;font-size:12px;font-weight:800;font-variant-numeric:tabular-nums;animation:lvIn .4s ease}
#jbLvPanel{position:absolute;right:10px;top:36%;z-index:8;display:flex;flex-direction:column;gap:10px;animation:lvIn .4s ease}
#jbLvPanel button{width:42px;height:42px;border-radius:50%;background:#000a;border:1px solid #fff3;font-size:20px;display:grid;place-items:center;backdrop-filter:blur(6px);transition:transform .15s}
#jbLvPanel button:active{transform:scale(.8)}
#jbLike{animation:lvPulse 1.8s infinite}
#jbLvQ{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding-bottom:6px}#jbLvQ::-webkit-scrollbar{display:none}
#jbLvQ button{flex:none;display:flex;align-items:center;gap:4px;padding:4px 10px;border-radius:16px;background:#fff1;border:1px solid #ffc84a55;font-size:12px;transition:transform .15s}
#jbLvQ button:active{transform:scale(.88)}
#jbLvQ em{font-style:normal;font-size:18px}#jbLvQ b{color:var(--gold)}
#lc div{background:#ffffff12;border-radius:12px;padding:3px 10px;margin:3px 0;width:fit-content;max-width:100%}
.jbLvH{position:absolute;z-index:9;font-size:30px;pointer-events:none;animation:lvRise 1.2s ease-out forwards}
@media(prefers-reduced-motion:reduce){#jbLike,#jbLvPanel,#jbLvPill{animation:none}}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

const mm=t=>Math.floor(t/60)+':'+String(t%60).padStart(2,'0');
let T=0,sec=0,likes=0,gifts=0,face='user',running=false;
const L=()=>document.getElementById('lv');
const pill=()=>{const p=document.getElementById('jbLvPill');if(p)p.textContent=`⏱ ${mm(sec)} · ❤️ ${likes} · 🎁 ${gifts}`};

function burst(x,y,n){
  const lv=L(),r=lv.getBoundingClientRect();
  for(let i=0;i<(n||3);i++){
    const h=document.createElement('div');h.className='jbLvH';h.textContent=['❤️','💖','💗','✨','💕'][Math.random()*5|0];
    h.style.left=(x-r.left-15)+'px';h.style.top=(y-r.top-15)+'px';
    h.style.setProperty('--dx',(Math.random()*90-70)+'px');h.style.setProperty('--r',(Math.random()*40-20)+'deg');
    h.style.animationDelay=(i*90)+'ms';lv.appendChild(h);setTimeout(()=>h.remove(),1500);
  }
}
function doLike(x,y,n){
  likes++;pill();window.JBRT&&JBRT.like();
  const p=find(LV.post);if(p)p.likes=(p.likes||0)+1;
  burst(x,y,n);
}

async function flip(){
  const md=navigator.mediaDevices;
  if(!LV.stream||!LV.stream.getVideoTracks().length)return toast('Pa gen kamera pou chanje');
  face=face==='user'?'environment':'user';
  try{
    const ns=await md.getUserMedia({video:{facingMode:face},audio:true});
    LV.stream.getTracks().forEach(t=>t.stop());
    LV.stream=ns;stage();meter();window.JBRT&&JBRT.refresh();toast('Kamera chanje 🔄');
  }catch{face=face==='user'?'environment':'user';toast('Pa ka chanje kamera a')}
}

function build(){
  const lv=L();if(!lv||document.getElementById('jbLvPanel'))return;
  lv.insertAdjacentHTML('beforeend',`<div id="jbLvPill"></div><div id="jbLvPanel">
    <button id="jbLike" aria-label="Like">❤️</button>
    <button id="jbGift" aria-label="Kado">🎁</button>
    <button id="jbFlip" aria-label="Chanje kamera">🔄</button>
    <button id="jbShare" aria-label="Pataje">↗️</button></div>`);
  const q=document.createElement('div');q.id='jbLvQ';
  q.innerHTML=[0,2,3,4,5,11].map(i=>`<button data-i="${i}" aria-label="${GIFTS[i].n}"><em>${GIFTS[i].e}</em><b>💎${GIFTS[i].p}</b></button>`).join('');
  lv.querySelector('.ct').insertBefore(q,document.getElementById('fb'));
  q.onclick=e=>{const b=e.target.closest('button');if(!b)return;window.cur=LV.post;cur=LV.post;window.send(+b.dataset.i)};
  document.getElementById('jbLike').onclick=e=>{const r=e.currentTarget.getBoundingClientRect();doLike(r.left+r.width/2,r.top,3)};
  document.getElementById('jbGift').onclick=()=>window.gift(LV.post);
  document.getElementById('jbFlip').onclick=flip;
  document.getElementById('jbShare').onclick=()=>window.shr();
  document.getElementById('stage').addEventListener('dblclick',e=>doLike(e.clientX,e.clientY,4));
}

window.JBLV={burst,remoteLike:(x,y)=>{likes++;pill();burst(x,y,2)},remoteGift:()=>{gifts++;pill()}};
/* konte kado ki voye pandan live la */
const os=window.send;
window.send=function(){const b=D.wallet;const r=os.apply(this,arguments);if(running&&D.wallet<b){gifts++;pill()}return r};

/* demare / kanpe lè sal live la louvri / fèmen */
new MutationObserver(()=>{
  const on=L().classList.contains('on');
  if(on&&!running){running=true;sec=0;likes=0;gifts=0;face='user';build();pill();T=setInterval(()=>{sec++;pill()},1000)}
  else if(!on&&running){running=false;clearInterval(T)}
}).observe(L(),{attributes:true,attributeFilter:['class']});
})();
