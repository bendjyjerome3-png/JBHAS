
import React from "react";
import ReactDOM from "react-dom/client";
import { createClient } from "@supabase/supabase-js";
import "./style.css";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase =
  supabaseUrl && supabaseKey
    ? createClient(supabaseUrl, supabaseKey)
    : null;

function App() {
  const [tab, setTab] = React.useState("For You");
  const [liked, setLiked] = React.useState(false);

  return (
    <div className="app">
      <header className="topbar">
        <h1>JB<span>HAS</span></h1>
        <button className="search">⌕</button>
      </header>

      <nav className="tabs">
        {["Following", "For You", "Live"].map((item) => (
          <button
            key={item}
            className={tab === item ? "active" : ""}
            onClick={() => setTab(item)}
          >
            {item}
          </button>
        ))}
      </nav>

      <main>
        {tab === "Live" ? (
          <section className="welcome">
            <div className="live-icon">LIVE</div>
            <h2>JBHAS Live</h2>
            <p>Byento, w ap kapab lanse live epi resevwa kado JB.</p>
          </section>
        ) : (
          <article className="video">
            <div className="video-placeholder">
              <div className="play">▶</div>
              <p>Videyo JBHAS</p>
              <small>Kontni kominote a ap parèt isit la.</small>
            </div>

            <div className="video-info">
              <h3>@jbhas_official</h3>
              <p>Byenveni sou JBHAS! Konekte, pataje epi fè kominote a grandi. 🚀</p>
              <span>#JBHAS #Ayiti #PouOu</span>
            </div>

            <div className="actions">
              <button onClick={() => setLiked(!liked)}>
                <strong>{liked ? "❤️" : "🤍"}</strong>
                {liked ? "1" : "Like"}
              </button>
              <button onClick={() => alert("Kòmantè ap disponib pita.")}>
                <strong>💬</strong> Kòmante
              </button>
              <button onClick={() => alert("Pataje ap disponib pita.")}>
                <strong>↗</strong> Pataje
              </button>
              <button onClick={() => alert("Kado JB ap disponib pita.")}>
                <strong>🎁</strong> Kado
              </button>
            </div>
          </article>
        )}
      </main>

      <footer>
        {[
          ["⌂", "Akèy"],
          ["⌕", "Dekouvri"],
          ["＋", "Kreye"],
          ["✉", "Mesaj"],
          ["◉", "Profil"]
        ].map(([icon, label]) => (
          <button key={label} onClick={() => alert(label + " ap devlope.")}>
            <strong>{icon}</strong>
            <small>{label}</small>
          </button>
        ))}
      </footer>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
