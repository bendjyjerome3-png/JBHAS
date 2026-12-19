/* JBHAS MONETIZE — règleman, kondisyon, pwogrè ak Boost vizibilite pou kreyatè elijib */
(function(){
/* ===== REGLAJ: chanje chif sa yo si ou vle ===== */
const RULES={followers:100,posts:5,views:1000};   /* kondisyon pou aktive monetization */
const BOOST_RATIO=2;                               /* 2 videyo kreyatè Boost pou chak 1 videyo nòmal nan feed la */
/* ============================================== */

const css=`
.mz-row{margin-top:12px}
.mz-h{display:flex;justify-content:space-between;gap:8px;font-size:14px}.mz-h b{color:var(--gold)}
.mz-bar{height:8px;border-radius:99px;background:#fff2;margin-top:6px;overflow:hidden}
.mz-bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--blue),var(--accent2));transition:width .6s ease}
.boost-badge{background:linear-gradient(90deg,#ff9a3c,#ff5c7a);color:#fff;font-size:10px;padding:2px 6px;border-radius:5px;font-weight:800;letter-spacing:.3px}
.mz-list{margin:6px 0 0 18px;font-size:13px;line-height:1.55;color:#e4defa}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

const baseUrl=()=>SB_URL.replace(/\/+$/,'').replace(/\/rest\/v1$/,'');
const HD=()=>({apikey:SB_ANON_KEY,Authorization:'Bearer '+SB_ANON_KEY});

/* konte abone reyèl nan Supabase (tablo followers) + abone tès lokal */
async function fans(){
  let n=D.myFans||0;
  try{
    if(window.JBHAS_SB&&JBHAS_SB.isConfigured()&&D.me.loggedIn){
      let id=D.me.id||((D.profiles||[]).find(p=>p.handle===D.me.handle)||{}).id;
      if(!id){
        const r=await fetch(`${baseUrl()}/rest/v1/profiles?select=id&handle=eq.${encodeURIComponent(D.me.handle)}`,{headers:HD()});
        const j=await r.json();id=j[0]&&j[0].id;
      }
      if(id){
        const r=await fetch(`${baseUrl()}/rest/v1/followers?select=id&following_id=eq.${id}`,{headers:Object.assign({Prefer:'count=exact',Range:'0-0'},HD())});
        const c=parseInt((r.headers.get('content-range')||'').split('/')[1],10);
        if(c>=0)n=Math.max(n,c);
      }
    }
  }catch{}
  return n;
}
async function stats(){
  const me=D.me.handle,mine=all().filter(p=>p.user===me&&p.src&&!p.isAd);
  return{logged:!!D.me.loggedIn,pro:isPro(me),profile:!!(D.me.avatar&&D.set.bio),
    posts:mine.length,views:mine.reduce((s,p)=>s+views(p),0),fans:await fans()};
}
const checks=s=>[
  {t:'Kont konekte',ok:s.logged,bool:1},
  {t:'Kont Pwofesyonèl aktive',ok:s.pro,bool:1},
  {t:'Pwofil konplè (foto + bio)',ok:s.profile,bool:1},
  {t:'Videyo pibliye',cur:s.posts,need:RULES.posts},
  {t:'Views total sou videyo ou yo',cur:s.views,need:RULES.views},
  {t:'Abone',cur:s.fans,need:RULES.followers}
].map(x=>Object.assign(x,{ok:x.bool?x.ok:x.cur>=x.need}));

/* ---------- Paj règleman + pwogrè ---------- */
window.monetizeSheet=async function(){
  toast('Ap verifye kondisyon yo…');
  const s=await stats(),c=checks(s),okAll=c.every(x=>x.ok),mon=!!D.monetize[D.me.handle];
  const rows=c.map(x=>`<div class="mz-row"><div class="mz-h"><span>${x.ok?'✅':'⏳'} ${x.t}</span><b>${x.bool?(x.ok?'Fèt':'Poko'):num(x.cur)+' / '+num(x.need)}</b></div>${x.bool?'':`<div class="mz-bar"><i style="width:${Math.min(100,x.cur/x.need*100)}%"></i></div>`}</div>`).join('');
  sheet('💰 Monetization',`
    <div class="card"><b>📜 Règleman Monetization JBHAS</b><br>
      Monetization pèmèt ou resevwa kado ak etwal, epi fè lajan ak videyo ou yo. Pou aktive l, ou dwe ranpli <b>tout</b> kondisyon yo anba a.</div>
    <div class="card"><b>✅ Kondisyon yo</b>${rows}</div>
    ${mon?`<div class="ok-box">🚀 <b>Monetization aktif + Boost vizibilite aktif!</b><br>Videyo ou yo parèt pi souvan nan feed tout moun, ak yon badge 🚀 BOOST.</div>`
         :okAll?`<div class="ok-box">🎉 Ou ranpli tout kondisyon yo! Ou ka aktive Monetization kounye a.</div>`
         :`<div class="warn-box">Kontinye pibliye videyo epi gen plis abone. Monetization ap debloke lè tout liy yo vin ✅.</div>`}
    <div class="card"><b>🚀 Vizibilite (Boost)</b><br>Lè Monetization ou aktif, sistèm nan pataje videyo ou yo bay plis moun:
      <ul class="mz-list"><li>Videyo ou yo monte pi wo nan feed <b>Pou ou</b>.</li><li>Pou chak videyo nòmal, ${BOOST_RATIO} videyo kreyatè Boost parèt.</li><li>Ou jwenn yon badge 🚀 BOOST sou non ou.</li></ul></div>
    <div class="card"><b>💎 Kijan ou touche</b>
      <ul class="mz-list"><li>Kado: <b>30%</b> pou ou.</li><li>Etwal: <b>50%</b> pou ou.</li><li>Retrè minimòm: <b>${htg(CFG.MIN_WD)}</b> (NatCash / MonCash).</li></ul></div>
    <div class="card"><b>⚠️ Règ pou rete elijib</b>
      <ul class="mz-list"><li>Pa pibliye videyo lòt moun kòm si se pa w.</li><li>Pa achte fo abone oswa fo views.</li><li>Pa pibliye kontni ilegal, vyolan oswa ki move pou timoun.</li></ul>
      <span class="muted">JBHAS ka retire Monetization ak Boost si règ yo pa respekte.</span></div>
    ${!s.pro?`<button class="btn ads-btn" onclick="activatePro()">🚀 Aktive Kont Pwofesyonèl</button>`:''}
    ${s.pro&&!mon?`<button class="btn" ${okAll?'':'disabled'} onclick="mzAccept()">✅ Mwen aksepte règleman yo epi aktive Monetization</button>`:''}
    <button class="btn alt" onclick="monetizeSheet()">🔄 Verifye ankò</button>`);
};
window.mzAccept=async function(){
  const c=checks(await stats());
  if(!c.every(x=>x.ok))return toast('Ou poko ranpli tout kondisyon yo');
  D.monetize[D.me.handle]=true;save();
  await syncAnyUserProfile(D.me.handle);
  window.renderAll();
  toast('Monetization aktive! 🚀 Videyo ou yo ap pataje bay plis moun');
  window.monetizeSheet();
};
window.acceptMonetize=window.mzAccept; /* ansyen bouton yo pase tou pa verifikasyon an */

/* ---------- Boost: kreyatè elijib parèt pi souvan nan feed ---------- */
function rank(){
  const t=v=>Number(v.id)||0,hot=v=>isEligible(v.user)||Date.now()-t(v)<120000; /* videyo ki fèk pibliye a rete anwo tou */
  const live=VIDS.filter(v=>v.live),rest=VIDS.filter(v=>!v.live).sort((a,b)=>t(b)-t(a));
  const B=rest.filter(hot),N=rest.filter(v=>!hot(v)),out=[];
  let bi=0,ni=0,c=0;
  while(bi<B.length||ni<N.length){
    if(bi<B.length&&(c%(BOOST_RATIO+1)<BOOST_RATIO||ni>=N.length))out.push(B[bi++]);else out.push(N[ni++]);
    c++;
  }
  VIDS=[...live,...out];
}
const oRA=window.renderAll;
window.renderAll=function(){try{rank()}catch{}return oRA.apply(this,arguments)};

/* badge 🚀 BOOST bò kote non kreyatè a */
new MutationObserver(()=>document.querySelectorAll('.post .user').forEach(u=>{
  if(u.querySelector('.boost-badge'))return;
  const h=(u.querySelector('span')||{}).textContent;
  if(h&&isEligible(h)){const b=document.createElement('span');b.className='boost-badge';b.textContent='🚀 BOOST';u.appendChild(b)}
})).observe(document.getElementById('feed'),{childList:true});
})();
