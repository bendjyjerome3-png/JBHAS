import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { createClient } from "@supabase/supabase-js";
import { Home, Compass, PlusSquare, MessageCircle, UserRound, Search, Bell, Gift, Star, Wallet, Shield, Menu, Heart, MessageSquare, Share2, Play, X, LogIn, Video, Sparkles } from "lucide-react";
import "./style.css";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
export const supabase = supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

const demoPosts = [
  {id:1, user:"@jb_creator", name:"JB Creator", caption:"Byenvini sou JBHAS! Platfòm pa nou an. 🔥", song:"Son orijinal · JBHAS", likes:"12.8K", comments:"340", bg:"linear-gradient(145deg,#30206f,#f04e8a)", initials:"JB"},
  {id:2, user:"@mika_star", name:"Mika Star", caption:"Voye yon etwal pou sipòte kreyatè ou renmen an ⭐", song:"Mizik tandans · Haiti", likes:"8,421", comments:"205", bg:"linear-gradient(145deg,#073b4c,#06d6a0)", initials:"MS"},
  {id:3, user:"@dancehaiti", name:"Dance Haiti", caption:"Nou la! Ann fè kominote a grandi ansanm 🇭🇹", song:"Kompa vibes", likes:"5,902", comments:"118", bg:"linear-gradient(145deg,#5a189a,#ff7900)", initials:"DH"}
];

function App(){
  const [tab,setTab]=useState("Pou ou");
  const [admin,setAdmin]=useState(false);
  const [modal,setModal]=useState("");
  const [posts,setPosts]=useState(demoPosts);
  const [liked,setLiked]=useState({});
  const [toast,setToast]=useState("");
  const [stars,setStars]=useState(1);
  const [menu,setMenu]=useState(false);
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [session,setSession]=useState(null);
  const [userRole,setUserRole]=useState("user");
  const [showBalance,setShowBalance]=useState(true);
  const notify=(s)=>{setToast(s);setTimeout(()=>setToast(""),2600)};
  const login=async()=>{
    if(!supabase){notify("Ajoute kle Supabase yo nan fichye .env pou konekte.");return;}
    const {data,error}=await supabase.auth.signInWithPassword({email,password});
    if(error){notify(error.message);return;}
    setSession(data.session);
    const {data:profile}=await supabase.from("profiles").select("role").eq("id",data.user.id).single();
    setUserRole(profile?.role||"user"); notify("Ou konekte avèk siksè.");
  };
  const toggleLike=(id)=>setLiked(p=>({...p,[id]:!p[id]}));
  const sendStars=()=>{setModal("");notify(`${stars} etwal voye! Fonksyon peman an ap aktive apre konfigirasyon backend.`)};
  const createPost=()=>{setPosts(p=>[{id:Date.now(),user:"@ou",name:"Ou menm",caption:"Nouvo pòs mwen sou JBHAS ✨",song:"Son orijinal",likes:"0",comments:"0",bg:"linear-gradient(145deg,#17175a,#db2777)",initials:"OU"},...p]);setModal("");notify("Pòs demonstrasyon an ajoute.")};
  const navItems=[["Pou ou",Home],["Dekouvri",Compass],["Kreye",PlusSquare],["Mesaj",MessageCircle],["Pwofil",UserRound]];
  return <div className="app">
    <aside className="sidebar">
      <div className="brand"><span className="brandmark">JB</span><span>JBHAS</span></div>
      <div className="side-links">{navItems.map(([n,I])=><button className={tab===n?"active":""} onClick={()=>n==="Kreye"?setModal("create"):setTab(n)} key={n}><I size={21}/>{n}</button>)}</div>
      <div className="side-bottom"><button onClick={()=>setModal("wallet")}><Wallet/> Bous JB</button><button onClick={()=>setModal("login")}><Shield/> Admin / Konekte</button><p>© 2026 JBHAS</p></div>
    </aside>
    <header className="mobile-head"><div className="brand"><span className="brandmark">JB</span>JBHAS</div><button onClick={()=>setMenu(!menu)}><Menu/></button></header>
    <main className="main">
      <header className="topbar"><div className="search"><Search size={18}/><input placeholder="Chèche kreyatè, videyo..."/></div><div className="top-actions"><button onClick={()=>setModal("notifications")}><Bell/></button><button className="avatar small" onClick={()=>setModal("login")}>JB</button></div></header>
      <div className="content">
        <section className="feed">
          <div className="feed-tabs"><button className={tab==="Pou ou"?"selected":""} onClick={()=>setTab("Pou ou")}>Pou ou</button><button className={tab==="Ap swiv"?"selected":""} onClick={()=>setTab("Ap swiv")}>Ap swiv</button><button className={tab==="Live"?"selected":""} onClick={()=>setTab("Live")}>LIVE <span className="live-dot"/></button></div>
          {tab==="Live"&&<div className="live-panel"><div className="live-icon"><Video size={30}/></div><h2>Live JBHAS</h2><p>Rankontre kominote a an dirèk. Fonksyon live la bezwen entegrasyon sèvis videyo.</p><button className="primary" onClick={()=>notify("Live ap disponib apre koneksyon sèvis videyo.")}>Kòmanse yon Live</button></div>}
          {tab!=="Live"&&posts.map((p)=><article className="post" key={p.id}><div className="post-head"><div className="avatar">{p.initials}</div><div><b>{p.name}</b><small>{p.user} · {p.song}</small></div><button className="follow" onClick={()=>notify("Ou kòmanse swiv "+p.name)}>Swiv</button></div><div className="video" style={{background:p.bg}}><div className="video-watermark">JBHAS</div><div className="video-caption">{p.caption}</div><button className="play" onClick={()=>notify("Videyo demonstrasyon") }><Play fill="white" size={30}/></button><span className="video-tag">DEMO</span></div><div className="post-actions"><button onClick={()=>toggleLike(p.id)} className={liked[p.id]?"liked":""}><Heart fill={liked[p.id]?"currentColor":"none"}/><span>{p.likes}</span></button><button onClick={()=>setModal("comments")}><MessageSquare/><span>{p.comments}</span></button><button onClick={()=>setModal("gift")}><Gift/><span>Kado</span></button><button onClick={()=>notify("Lyen pòs la pare pou pataje.")}><Share2/><span>Pataje</span></button></div></article>)}
        </section>
        <aside className="right-rail">
          <div className="welcome-card"><div className="welcome-top"><span className="brandmark">JB</span><Sparkles color="#f7c948"/></div><h2>Byenvini sou JBHAS</h2><p>Kote kreyatè, fanatik ak kominote a rankontre.</p><button className="primary" onClick={()=>setModal("login")}>Kreye kont / Konekte</button></div>
          <div className="trending"><h3>Live k ap fèt <span className="live-dot"/></h3><div className="live-row"><div className="avatar pink">KM</div><div><b>@kompa_music</b><small>Live · Mizik</small></div><span className="viewers">● 1.2K</span></div><div className="live-row"><div className="avatar blue">HT</div><div><b>@haiti_trends</b><small>Live · Diskisyon</small></div><span className="viewers">● 840</span></div></div>
          <div className="money-card"><div className="money-title"><span className="coin">JB</span><b>Lajan JB</b></div><p>Monnen dijital platfòm nan</p><button onClick={()=>setModal("wallet")}>Gade opsyon rechaj</button></div>
          <p className="fineprint">Kondisyon · Konfidansyalite · Règ kominote</p>
        </aside>
      </div>
    </main>
    <nav className="mobile-nav">{navItems.map(([n,I])=><button onClick={()=>n==="Kreye"?setModal("create"):setTab(n)} key={n}><I size={21}/><small>{n}</small></button>)}</nav>
    {toast&&<div className="toast">{toast}</div>}
    {modal&&<div className="overlay" onClick={()=>setModal("")}><div className="modal" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setModal("")}><X/></button>
      {modal==="wallet"&&<><span className="coin large">JB</span><h2>Bous JB</h2><p className="muted">Rechaje kont ou atravè metòd sa yo. Apre peman, voye prèv la pou administratè a verifye.</p><div className="payment"><b>MonCash</b><strong>34576669</strong><button onClick={()=>navigator.clipboard?.writeText("34576669")}>Kopye</button></div><div className="payment"><b>NatCash</b><strong>43387405</strong><button onClick={()=>navigator.clipboard?.writeText("43387405")}>Kopye</button></div><div className="payment disabled"><b>Visa Card</b><span>Poko disponib</span></div><button className="primary full" onClick={()=>notify("Voye prèv peman an bay ekip JBHAS pou verifikasyon.")}>Mwen fè peman</button></>}
      {modal==="gift"&&<><h2>Voye yon kado</h2><p className="muted">Chwazi valè kado a an JB.</p><div className="gift-grid">{[10,25,50,100,250,500].map(v=><button onClick={()=>setStars(v)} className={stars===v?"chosen":""} key={v}><Gift/>{v} JB</button>)}</div><p className="muted">Pataje revni kado live: 30% pou kreyatè a, 70% pou JBHAS.</p><button className="primary full" onClick={sendStars}>Voye kado</button></>}
      {modal==="create"&&<><h2>Kreye sou JBHAS</h2><p className="muted">Pataje yon moman ak kominote a.</p><div className="upload-box"><PlusSquare size={34}/><b>Ajoute videyo oswa foto</b><small>Upload reyèl ap aktive lè depo fichye konekte.</small></div><button className="primary full" onClick={createPost}>Kreye pòs demo</button></>}
      {modal==="login"&&<><h2>Konekte sou JBHAS</h2><p className="muted">Konekte pou jwenn kont ou oswa espas administrasyon an.</p><input className="field" type="email" placeholder="Imèl" value={email} onChange={e=>setEmail(e.target.value)}/><input className="field" type="password" placeholder="Modpas" value={password} onChange={e=>setPassword(e.target.value)}/><button className="primary full" onClick={login}>Konekte</button>{session&&<div className="success">Konekte: {session.user.email}</div>}{userRole==="admin"&&<button className="admin-btn" onClick={()=>{setAdmin(true);setModal("");}}>Louvri espas Admin</button>}<small className="muted">Pou kounye a, koneksyon bezwen pwojè Supabase ou.</small></>}
      {modal==="notifications"&&<><h2>Notifikasyon</h2><p className="muted">Ou pral wè nouvo like, kòmantè, kado ak mesaj isit la.</p></>}
      {modal==="comments"&&<><h2>Kòmantè</h2><p className="muted">Kòmantè yo ap parèt isit la lè bazdone a konekte.</p><input className="field" placeholder="Ekri yon kòmantè..."/></>}
    </div></div>}
    {admin&&<div className="overlay" onClick={()=>setAdmin(false)}><div className="modal admin-modal" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setAdmin(false)}><X/></button><h2><Shield/> Espas Admin JBHAS</h2><p className="muted">Rezime demonstrasyon — konekte Supabase ak règ sekirite yo pou wè done reyèl.</p><div className="admin-stats"><div><small>Itilizatè</small><b>—</b></div><div><small>Revni JB</small><b>—</b></div><div><small>Peman an atant</small><b>—</b></div></div><h3>Jesyon</h3><div className="admin-list"><button onClick={()=>notify("Lis itilizatè yo ap disponib ak bazdone a.")}>Itilizatè ak imèl</button><button onClick={()=>notify("Demann peman ap disponib ak bazdone a.")}>Valide / Refize peman</button><button onClick={()=>notify("Rapò revni ap disponib ak bazdone a.")}>Revni, kado ak etwal</button><button onClick={()=>notify("Jesyon piblisite ap disponib ak bazdone a.")}>Piblisite</button></div><p className="warning">Pa mete modpas admin ni kle sekrè nan kòd frontend lan.</p></div></div>}
  </div>
}
createRoot(document.getElementById("root")).render(<App/>);
