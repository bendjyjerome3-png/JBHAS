/* JBHAS MONETIZE v2 — aplikasyon an plizyè etap, kondisyon sevè, peryòd verifikasyon ak Boost vizibilite */
(function(){
/* ===== REGLAJ: chanje chif sa yo si ou vle ===== */
const RULES={days:7,posts:20,activeDays:5,views:10000,likes:500,comments:200,followers:1000,bio:30};
const SEND_PHONE=true;   /* mete false si ou pa vle nimewo peman an ale nan Supabase */
const BOOST_RATIO=2;     /* 2 videyo kreyatè Boost pou chak 1 videyo nòmal nan feed la */
/* ============================================== */

const css=`
.mz-row{margin-top:12px}
.mz-h{display:flex;justify-content:space-between;gap:8px;font-size:14px}.mz-h b{color:var(--gold);white-space:nowrap}
.mz-bar{height:8px;border-radius:99px;background:#fff2;margin-top:6px;overflow:hidden}
.mz-bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--blue),var(--accent2));transition:width .6s ease}
.mz-step{display:inline-block;background:linear-gradient(90deg,var(--blue),var(--accent));padding:2px 10px;border-radius:99px;font-size:11px;font-weight:800;margin-bottom:6px}
.mz-list{margin:6px 0 0 18px;font-size:13px;line-height:1.55;color:#e4defa}
.boost-badge{background:linear-gradient(90deg,#ff9a3c,#ff5c7a);color:#fff;font-size:10px;padding:2px 6px;border-radius:5px;font-weight:800;letter-spacing:.3px}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

D.mz=D.mz||{};D.mz.form=D.mz.form||{};D.mz.rules=D.mz.rules||[];
const RULES_TXT=[
 'Mwen se moun ki kreye videyo ak kontni mwen pibliye yo (yo orijinal, mwen pa kopye lòt moun).',
 'Mwen pa pral achte fo abone, fo views, fo like oswa itilize bot.',
 'Mwen pral respekte lwa yo ak règ kominote a: pa gen kontni ilegal, vyolan, ofansif oswa ki move pou timoun.',
 'Mwen konprann ke JBHAS ka retire Monetization ak Boost si mwen vyole règ yo.',
 'Tout enfòmasyon mwen bay yo vre, epi nimewo peman an se pa m.'
];
const baseUrl=()=>SB_URL.replace(/\/+$/,'').replace(/\/rest\/v1$/,'');
const HD=()=>({apikey:SB_ANON_KEY,Authorization:'Bearer '+SB_ANON_KEY});
const phoneOk=v=>/^(\+?509)?[2-5]\d{7}$/.test(String(v||'').replace(/[\s-]/g,''));
const nameOk=v=>{const t=String(v||'').trim();return t.length>=5&&t.split(/\s+/).length>=2};

async function profId(){
  let id=D.me.id||((D.profiles||[]).find(p=>p.handle===D.me.handle)||{}).id;
  if(!id){const r=await fetch(`${baseUrl()}/rest/v1/profiles?select=id&handle=eq.${encodeURIComponent(D.me.handle)}`,{headers:HD()});const j=await r.json();id=j[0]&&j[0].id}
  return id;
}
async function fans(){
  let n=D.myFans||0;
  try{
    if(window.JBHAS_SB&&JBHAS_SB.isConfigured()&&D.me.loggedIn){
      const id=await profId();
      if(id){
        const r=await fetch(`${baseUrl()}/rest/v1/followers?select=id&following_id=eq.${id}`,{headers:Object.assign({Prefer:'count=exact',Range:'0-0'},HD())});
        const c=parseInt((r.headers.get('content-range')||'').split('/')[1],10);
        if(c>=0)n=Math.max(n,c);
      }
    }
  }catch{}
  return n;
}
async function ageDays(){
  const me=D.me.handle;D.mzSince=D.mzSince||{};
  if(!D.mzSince[me]){D.mzSince[me]=Date.now();save()}
  let t=D.mzSince[me];
  try{
    if(window.JBHAS_SB&&JBHAS_SB.isConfigured()&&D.me.loggedIn){
      const r=await fetch(`${baseUrl()}/rest/v1/profiles?select=created_at&handle=eq.${encodeURIComponent(me)}`,{headers:HD()});
      const j=await r.json(),v=j[0]&&j[0].created_at,n=Number(v)||Date.parse(v);
      if(n>0&&n<t)t=n;
    }
  }catch{}
  return (Date.now()-t)/864e5;
}
async function stats(){
  const me=D.me.handle,mine=all().filter(p=>p.user===me&&p.src&&!p.isAd);
  return{logged:!!D.me.loggedIn,pro:isPro(me),avatar:!!D.me.avatar,bio:(D.set.bio||'').length,contact:!!((D.me.email&&D.me.email.trim())||(D.info&&D.info[me]&&D.info[me].phone)),
    age:await ageDays(),posts:mine.length,
    activeDays:new Set(mine.map(p=>new Date(Number(p.id)||0).toDateString())).size,
    views:mine.reduce((s,p)=>s+views(p),0),likes:mine.reduce((s,p)=>s+(p.likes||0),0),
    comments:mine.reduce((s,p)=>s+(D.com[p.id]||[]).length,0),fans:await fans()};
}
const checks=s=>[
  {t:'Kont konekte',ok:s.logged,bool:1},
  {t:'Kont Pwofesyonèl aktive',ok:s.pro,bool:1},
  {t:'Foto pwofil',ok:s.avatar,bool:1},
  {t:`Bio (omwen ${RULES.bio} karaktè)`,cur:s.bio,need:RULES.bio},
  {t:'Imèl oswa telefòn sou kont lan',ok:s.contact,bool:1},
  {t:'Laj kont (jou)',cur:Math.floor(s.age),need:RULES.days},
  {t:'Videyo pibliye',cur:s.posts,need:RULES.posts},
  {t:'Jou diferan ou pibliye',cur:s.activeDays,need:RULES.activeDays},
  {t:'Views total',cur:s.views,need:RULES.views},
  {t:'Like total',cur:s.likes,need:RULES.likes},
  {t:'Kòmantè resevwa',cur:s.comments,need:RULES.comments},
  {t:'Abone',cur:s.fans,need:RULES.followers}
].map(x=>Object.assign(x,{ok:x.bool?x.ok:x.cur>=x.need}));
function fstate(){
  const f=D.mz.form,r=D.mz.rules;
  const items=[nameOk(f.name),phoneOk(f.phone),!!f.method,!!f.age18,...RULES_TXT.map((_,i)=>!!r[i])];
  return{done:items.filter(Boolean).length,total:items.length};
}


/* ---------- Tablo monetization_requests ---------- */
async function rq(method,query,body){
  try{
    const r=await fetch(`${baseUrl()}/rest/v1/monetization_requests${query||''}`,{method,headers:Object.assign({'Content-Type':'application/json',Prefer:'return=representation'},HD()),body:body?JSON.stringify(body):null});
    const t=await r.text();let d=null;try{d=t?JSON.parse(t):null}catch{d=t}
    return r.ok?{ok:true,data:d}:{ok:false,err:(d&&d.message)||t||('HTTP '+r.status)};
  }catch(e){return{ok:false,err:String(e)}}
}
/* stat yon kont tankou admin wè yo depi Supabase (pa sa moun nan di) */
async function statsFor(h){
  const lc=String(h).toLowerCase();
  const p=(D.profiles||[]).find(x=>String(x.handle).toLowerCase()===lc)||{};
  const mine=VIDS.filter(v=>String(v.user).toLowerCase()===lc&&v.src&&!String(v.src).startsWith('blob:')&&!v.isAd);
  let fansN=0,age=0;
  try{
    if(p.id){
      const r=await fetch(`${baseUrl()}/rest/v1/followers?select=id&following_id=eq.${p.id}`,{headers:Object.assign({Prefer:'count=exact',Range:'0-0'},HD())});
      const c=parseInt((r.headers.get('content-range')||'').split('/')[1],10);if(c>=0)fansN=c;
    }
    const r2=await fetch(`${baseUrl()}/rest/v1/profiles?select=created_at&handle=eq.${encodeURIComponent(h)}`,{headers:HD()});
    const j=await r2.json(),v=j[0]&&j[0].created_at,n=Number(v)||Date.parse(v);
    if(n>0)age=(Date.now()-n)/864e5;
  }catch{}
  let hasPhone=false;
  try{const r3=await fetch(`${baseUrl()}/rest/v1/profiles?select=phone&handle=eq.${encodeURIComponent(h)}`,{headers:HD()});const j3=await r3.json();hasPhone=!!(Array.isArray(j3)&&j3[0]&&String(j3[0].phone||'').trim())}catch{}
  return{logged:true,pro:!!(p.pro||D.pro[h]),avatar:!!p.avatar,bio:(p.bio||'').length,contact:!!String(p.email||'').trim()||hasPhone,age,
    posts:mine.length,activeDays:new Set(mine.map(v=>new Date(Number(v.id)||0).toDateString())).size,
    views:mine.reduce((a,v)=>a+views(v),0),likes:mine.reduce((a,v)=>a+(v.likes||0),0),
    comments:mine.reduce((a,v)=>a+(D.com[v.id]||[]).length,0),fans:fansN};
}

/* ---------- Paj Monetization ---------- */
let LAST=null;
function refresh(){
  if(!LAST)return;
  const c=checks(LAST),f=fstate(),done=c.filter(x=>x.ok).length+f.done,total=c.length+f.total;
  const sum=document.getElementById('mzSum'),bar=document.getElementById('mzTot'),btn=document.getElementById('mzBtn');
  if(sum)sum.innerHTML=`<b>${done} / ${total}</b> etap fini`;
  if(bar)bar.style.width=(done/total*100)+'%';
  if(btn)btn.disabled=done!==total;
}
function draw(s,replace){
  const me=D.me.handle,c=checks(s),mon=!!D.monetize[me],app=D.mz.app&&D.mz.app.by===me?D.mz.app:null,F=D.mz.form;
  const rows=c.map(x=>`<div class="mz-row"><div class="mz-h"><span>${x.ok?'✅':'⏳'} ${x.t}</span><b>${x.bool?(x.ok?'Fèt':'Poko'):num(x.cur)+' / '+num(x.need)}</b></div>${x.bool?'':`<div class="mz-bar"><i style="width:${Math.min(100,x.cur/x.need*100)}%"></i></div>`}</div>`).join('');
  const sw=(on,fn,l)=>`<button class="sw ${on?'on':''}" onclick="${fn}"><span>${l}</span><i></i></button>`;
  const rej=D.mz.rej;
  const status=mon?`<div class="ok-box">🚀 <b>Monetization aktif + Boost vizibilite aktif!</b><br>Videyo ou yo parèt pi souvan nan feed tout moun, ak yon badge 🚀 BOOST.</div>`
    :app?`<div class="warn-box">⏳ <b>Demann ou an ap tann apwobasyon admin lan.</b><br>Ou pral wè rezilta a isit la. Pa efase videyo ou yo pandan tan sa a.</div>`
    :rej?`<div class="warn-box">❌ <b>Demann anvan an te rejte.</b>${rej.note?'<br>Rezon: '+esc(rej.note):''}<br>Ou ka korije epi soumèt ankò.</div>`:'';
  sheet('💰 Monetization',`
    <div class="card"><b>📜 Règleman Monetization JBHAS</b><br>Monetization se pou kreyatè ki serye. Pou aktive l ou dwe pase nan <b>4 etap</b> epi ranpli <b>tout</b> kondisyon yo. Apre ou fin soumèt, admin lan verifye demann ou epi li deside.</div>
    <div class="card"><div id="mzSum"></div><div class="mz-bar"><i id="mzTot" style="width:0"></i></div></div>
    ${status}
    <div class="card"><span class="mz-step">ETAP 1</span><br><b>📊 Kondisyon kont ou</b>${rows}</div>
    ${mon||app?'':`
    <div class="card"><span class="mz-step">ETAP 2</span><br><b>📝 Enfòmasyon peman ou</b>
      <input placeholder="Non konplè lejal ou (non + siyati)" maxlength="50" value="${esc(F.name||'')}" oninput="mzF('name',this.value)">
      <input placeholder="Nimewo NatCash / MonCash ou (ex: 3xxxxxxx)" inputmode="tel" maxlength="16" value="${esc(F.phone||'')}" oninput="mzF('phone',this.value)">
      <select onchange="mzF('method',this.value)"><option value="">Metòd peman ou prefere</option><option value="natcash" ${F.method==='natcash'?'selected':''}>NatCash</option><option value="moncash" ${F.method==='moncash'?'selected':''}>MonCash</option></select>
      ${sw(F.age18,"mzTog(this,'age')",'Mwen gen 18 an oswa plis')}</div>
    <div class="card"><span class="mz-step">ETAP 3</span><br><b>📜 Règ pou aksepte</b><span class="muted"> (aksepte yo tout)</span>
      ${RULES_TXT.map((t,i)=>sw(D.mz.rules[i],`mzTog(this,'r',${i})`,t)).join('')}</div>
    <div class="card"><span class="mz-step">ETAP 4</span><br><b>🔐 Konfime ak modpas ou</b>
      ${(D.accounts.find(a=>a.handle===me)||{}).pass?'<input id="mzPw" type="password" placeholder="Modpas kont ou" maxlength="40">':'<div class="muted">✅ Kont ou verifye ak imèl / Google.</div>'}</div>
    <button class="btn" id="mzBtn" disabled onclick="mzSubmit()">📨 Soumèt demann Monetization</button>`}
    <div class="card"><b>🚀 Vizibilite (Boost)</b><br>Lè Monetization ou aktif, sistèm nan pataje videyo ou yo bay plis moun:
      <ul class="mz-list"><li>Videyo ou yo monte pi wo nan feed <b>Pou ou</b>.</li><li>Pou chak videyo nòmal, ${BOOST_RATIO} videyo kreyatè Boost parèt.</li><li>Ou jwenn yon badge 🚀 BOOST.</li></ul></div>
    <div class="card"><b>💎 Retrè lajan</b><ul class="mz-list"><li>Retrè minimòm: <b>${htg(CFG.MIN_WD)}</b> (NatCash / MonCash).</li></ul></div>
    ${s.pro?'':`<button class="btn ads-btn" onclick="activatePro()">🚀 Aktive Kont Pwofesyonèl</button>`}
    <button class="btn alt" onclick="monetizeSheet(true)">🔄 Verifye ankò</button>`,replace===true);
  refresh();
}
window.monetizeSheet=async function(replace){toast('Ap verifye kondisyon yo…');await checkMine();LAST=await stats();draw(LAST,replace===true)};
window.mzF=(k,v)=>{D.mz.form[k]=v;save();refresh()};
window.mzTog=(el,kind,i)=>{
  if(kind==='age')D.mz.form.age18=!D.mz.form.age18;else D.mz.rules[i]=!D.mz.rules[i];
  el.classList.toggle('on');save();refresh();
};
window.mzSubmit=async function(){
  const me=D.me.handle,s=await stats(),c=checks(s),f=fstate(),F=D.mz.form;
  if(!c.every(x=>x.ok)||f.done!==f.total)return toast('Ou poko fini tout etap yo');
  const pw=(document.getElementById('mzPw')||{}).value||'',acc=D.accounts.find(a=>a.handle===me);
  if(!acc)return toast('Kont pa jwenn');
  if(acc.pass){if(!pw)return toast('Antre modpas ou pou konfime');if(acc.pass!==pw)return toast('Modpas la pa kòrèk')}
  const body={id:Date.now(),by_handle:me,full_name:F.name.trim(),phone:SEND_PHONE?String(F.phone||'').trim():'',method:F.method,status:'pending',created_at:Date.now()};
  const r=await rq('POST','',body);
  if(!r.ok)return toast('Erè demann lan: '+String(r.err).slice(0,110));
  D.mz.app={id:body.id,by:me};D.mz.rej=null;save();
  toast('📨 Demann voye bay admin lan!');
  window.monetizeSheet(true);
};
window.acceptMonetize=window.mzSubmit;

/* tcheke repons admin lan sou demann pa m */
async function checkMine(){
  if(!D.me.loggedIn||!(window.JBHAS_SB&&JBHAS_SB.isConfigured()))return;
  const me=D.me.handle,r=await rq('GET',`?by_handle=eq.${encodeURIComponent(me)}&order=id.desc&limit=1`);
  if(!r.ok||!r.data||!r.data[0])return;
  const q=r.data[0];
  if(q.status==='pending'){D.mz.app={id:q.id,by:me};D.mz.rej=null}
  else if(q.status==='approved'){
    D.mz.app=null;D.mz.rej=null;
    if(!D.monetize[me]){D.monetize[me]=true;save();await syncAnyUserProfile(me);window.renderAll();toast('🎉 Monetization aktive! Boost la kòmanse')}
  }else if(q.status==='rejected'){D.mz.app=null;D.mz.rej={id:q.id,note:q.note||''}}
  else if(q.status==='revoked'){
    D.mz.app=null;
    if(D.monetize[me]){D.monetize[me]=false;save();syncAnyUserProfile(me);window.renderAll();toast('Monetization ou retire pa admin lan')}
  }
  save();
}
setTimeout(checkMine,5000);setInterval(checkMine,30000);

/* ---------- Paj Admin: valide demann yo ---------- */
const LBL={pending:'⏳ Ap tann',approved:'✅ Apwouve',rejected:'❌ Rejte',revoked:'🚫 Retire'};
window.mzAdmin=async function(replace){
  toast('Ap chaje demann yo…');
  try{await syncFromSupabase(false)}catch{}
  const r=await rq('GET','?order=id.desc&limit=40');
  if(!r.ok)return sheet('💰 Demann Monetization',`<div class="warn-box">Pa ka li tablo <b>monetization_requests</b>. Kreye l ak SQL la nan Supabase.<br><span class="muted">${esc(r.err)}</span></div>`,replace===true);
  const L=(r.data||[]).sort((a,b)=>(a.status==='pending'?0:1)-(b.status==='pending'?0:1)||Number(b.id)-Number(a.id));
  const ss=await Promise.all(L.map(x=>statsFor(x.by_handle)));
  window.__mzReq={};L.forEach(x=>{window.__mzReq[x.id]=x});
  const html=L.map((x,i)=>{
    const c=checks(ss[i]),n=c.filter(k=>k.ok).length,full=n===c.length;
    const lines=c.map(k=>`<div>${k.ok?'✅':'❌'} ${k.t}: <b>${k.bool?(k.ok?'Wi':'Non'):num(k.cur)+' / '+num(k.need)}</b></div>`).join('');
    const btn=x.status==='pending'?`<div class="row"><button class="btn" onclick="mzDecide('${x.id}','approved')">✅ Apwouve</button><button class="btn alt" onclick="mzDecide('${x.id}','rejected')">❌ Rejte</button></div>`
      :x.status==='approved'?`<button class="btn alt" onclick="mzDecide('${x.id}','revoked')">🚫 Retire Monetization</button>`:'';
    return `<div class="card"><b>${esc(x.by_handle)}</b> · ${esc(x.full_name||'')}<br><span class="muted">${esc(x.method||'')} ${esc(x.phone||'')} · ${new Date(Number(x.created_at)||0).toLocaleString()}</span><br>${LBL[x.status]||esc(x.status)}${x.note?` · <span class="muted">${esc(x.note)}</span>`:''}
      <div style="margin-top:6px">${full?'🟢 <b>ELIJIB</b>':'🔴 <b>POKO ELIJIB</b>'} (${n}/${c.length} kondisyon)</div>
      <details style="margin-top:6px"><summary class="muted">Gade detay kondisyon yo</summary><div class="muted" style="line-height:1.6;margin-top:4px">${lines}</div></details>${btn}</div>`;
  }).join('')||'<p class="muted" style="text-align:center;margin-top:30px">Pa gen demann ankò.</p>';
  sheet('💰 Demann Monetization',`<div class="ok-box">Kondisyon yo verifye <b>dirèkteman depi done Supabase</b>, pa sa moun nan di.</div>${html}`,replace===true);
};
window.mzDecide=async function(id,act){
  const x=window.__mzReq&&window.__mzReq[id];if(!x)return;const h=x.by_handle;
  if(act==='approved'){
    const c=checks(await statsFor(h));
    if(!c.every(k=>k.ok)&&!confirm('Kont sa a poko ranpli tout kondisyon yo. Apwouve kanmenm?'))return;
  }
  let note='';
  if(act!=='approved'){
    const n=prompt(act==='rejected'?'Rezon rejè a (opsyonèl)':'Rezon ou retire Monetization an (opsyonèl)');
    if(n===null)return;note=n.trim().slice(0,120);
  }
  const r=await rq('PATCH',`?id=eq.${encodeURIComponent(id)}`,{status:act,note,decided_at:Date.now()});
  if(!r.ok)return toast('Erè: '+String(r.err).slice(0,110));
  if(act==='approved'||act==='revoked'){
    const on=act==='approved';
    await JBHAS_SB.updateProfileFields(h,{monetize:on});
    D.monetize[h]=on;const p=(D.profiles||[]).find(z=>String(z.handle).toLowerCase()===String(h).toLowerCase());if(p)p.monetize=on;save();
  }
  toast(act==='approved'?'✅ Kont lan monetize kounye a':act==='rejected'?'❌ Demann rejte':'🚫 Monetization retire');
  window.mzAdmin(true);
};
/* bouton nan paj Admin lan */
const oAdmin=window.admin;
window.admin=function(){
  oAdmin.apply(this,arguments);
  const sb=document.getElementById('sb');if(!sb||!sb.children.length)return;
  const b=document.createElement('button');b.className='btn ads-btn';b.textContent='💰 Demann Monetization';b.onclick=()=>window.mzAdmin();
  sb.children[0].after(b);
  rq('GET','?status=eq.pending&select=id').then(r=>{if(r.ok&&r.data&&r.data.length)b.textContent=`💰 Demann Monetization (${r.data.length} ap tann)`});
};

/* ---------- Boost: kreyatè elijib parèt pi souvan nan feed ---------- */
function rank(){
  const t=v=>Number(v.id)||0,hot=v=>isEligible(v.user)||Date.now()-t(v)<120000;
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
new MutationObserver(()=>document.querySelectorAll('.post .user').forEach(u=>{
  if(u.querySelector('.boost-badge'))return;
  const h=(u.querySelector('span')||{}).textContent;
  if(h&&isEligible(h)){const b=document.createElement('span');b.className='boost-badge';b.textContent='🚀 BOOST';u.appendChild(b)}
})).observe(document.getElementById('feed'),{childList:true});
})();
