/* ============ SUPABASE KONFIGIRASYON POU BAYS / JBHAS ============ */
(function () {
  const SUPABASE_URL = 'https://umfkdvhkptbttntvbpku.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_BYOY9IRk3-NS3L9jtF3rGQ_lACmG2j5';

  function initClient() {
    if (!window.supabase || !window.supabase.createClient) return;
    window.SBC = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

    // Senkwonize sesyon itilizatè a otomatikman ak JBHAS
    window.SBC.auth.getSession().then(({ data }) => {
      const user = data?.session?.user;
      if (user && window.D && window.D.me) {
        window.D.me.email = user.email || '';
        if (user.user_metadata?.handle) {
          window.D.me.handle = user.user_metadata.handle;
        }
        if (typeof window.save === 'function') window.save();
        if (typeof window.renderAll === 'function') window.renderAll();
      }
    }).catch(() => {});

    window.dispatchEvent(new Event('jbhas:sbc-ready'));
  }

  if (window.supabase && window.supabase.createClient) {
    initClient();
  } else {
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';
    s.async = true;
    s.onload = initClient;
    document.head.appendChild(s);
  }
})();
