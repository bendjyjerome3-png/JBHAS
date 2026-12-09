/* ============ SUPABASE.JS — BAYS / JBHAS ============ */
(function () {
  const SUPABASE_URL = 'https://umfkdvhkptbttntvbpku.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_BYOY9IRk3-NS3L9jtF3rGQ_lACmG2j5';

  async function syncUser(sbc, user) {
    if (!sbc || !user || !window.D || !window.D.me) return;

    window.D.me.email = user.email || '';
    if (user.user_metadata?.handle) {
      const h = String(user.user_metadata.handle).replace(/[^\w]/g, '').slice(0, 20);
      if (h) window.D.me.handle = '@' + h;
    }

    try {
      const { data, error } = await sbc
        .from('profiles')
        .select('handle, bio, wallet, earn')
        .eq('id', user.id)
        .maybeSingle();

      if (!error && data) {
        if (data.handle) window.D.me.handle = data.handle;
        if (typeof data.wallet === 'number') window.D.wallet = data.wallet;
        if (window.D.set && data.bio) window.D.set.bio = data.bio;
        if (typeof data.earn === 'number') {
          window.D.earn = window.D.earn || {};
          window.D.earn[window.D.me.handle] = data.earn;
        }
      } else if (!error && !data) {
        await sbc.from('profiles').upsert({
          id: user.id,
          handle: window.D.me.handle,
          email: user.email || '',
          bio: window.D.set?.bio || '',
          wallet: Number(window.D.wallet || 0),
          earn: Number(window.D.earn?.[window.D.me.handle] || 0)
        }, { onConflict: 'id' });
      }
    } catch {}

    if (typeof window.save === 'function') window.save();
    if (typeof window.renderAll === 'function') window.renderAll();
  }

  function initClient() {
    if (!window.supabase || !window.supabase.createClient) return;
    const sbc = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
    window.SBC = sbc;

    sbc.auth.getSession().then(({ data }) => {
      if (data?.session?.user) syncUser(sbc, data.session.user);
    }).catch(() => {});

    sbc.auth.onAuthStateChange((_event, session) => {
      if (session?.user) syncUser(sbc, session.user);
    });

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
