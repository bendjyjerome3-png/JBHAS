/* ============ SUPABASE SYNC + PEMAN JB — BAYS / JBHAS ============ */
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

    await syncOrders(sbc, user);

    if (typeof window.save === 'function') window.save();
    if (typeof window.renderAll === 'function') window.renderAll();
  }

  async function syncOrders(sbc, user) {
    if (!sbc || !window.D) return;
    try {
      let q = sbc
        .from('jb_orders')
        .select('id, user_id, handle, jb_amount, htg_amount, method, reference_code, phone, status, created_at')
        .order('created_at', { ascending: false })
        .limit(50);

      if (user?.id) {
        q = q.eq('user_id', user.id);
      }

      const { data, error } = await q;
      if (!error && Array.isArray(data)) {
        window.D.orders = data.map(r => ({
          id: r.id,
          userId: r.user_id,
          by: r.handle,
          jb: Number(r.jb_amount || 0),
          htg: Number(r.htg_amount || 0),
          m: r.method,
          r: r.reference_code,
          ph: r.phone,
          s: r.status || 'pending',
          d: r.created_at ? new Date(r.created_at).toLocaleString() : ''
        }));
      }
    } catch {}
  }

  // Hook sou order() ak oAct() si yo egziste nan index.html
  function wirePaymentHooks(sbc) {
    if (!sbc || wirePaymentHooks._wired) return;
    wirePaymentHooks._wired = true;

    const origOrder = window.order;
    if (typeof origOrder === 'function') {
      window.order = async function (n, m) {
        const refEl = document.querySelector('#pr');
        const phEl = document.querySelector('#pp');
        const refVal = (refEl?.value || '').trim();
        const phVal = (phEl?.value || '').trim();
        const packsArr = window.PACKS || [];
        const pack = packsArr[n - 1];
        const meObj = window.D?.me || { handle: '@mwen' };

        origOrder.call(this, n, m);

        if (!refVal || !phVal || !pack) return;
        try {
          const { data: authData } = await sbc.auth.getUser();
          const uid = authData?.user?.id;
          if (uid) {
            const { data: inserted, error } = await sbc
              .from('jb_orders')
              .insert({
                user_id: uid,
                handle: meObj.handle,
                jb_amount: pack.j,
                htg_amount: pack.h,
                method: m,
                reference_code: refVal,
                phone: phVal,
                status: 'pending'
              })
              .select()
              .maybeSingle();

            if (!error && inserted && window.D?.orders?.[0]) {
              window.D.orders[0].id = inserted.id;
              window.D.orders[0].userId = inserted.user_id;
              if (typeof window.save === 'function') window.save();
            }
          }
        } catch {}
      };
    }

    const origOAct = window.oAct;
    if (typeof origOAct === 'function') {
      window.oAct = async function (id, ok) {
        const orderItem = (window.D?.orders || []).find(x => x.id === id);
        origOAct.call(this, id, ok);
        if (!orderItem) return;
        try {
          const newStatus = ok ? 'ok' : 'no';
          await sbc
            .from('jb_orders')
            .update({ status: newStatus, updated_at: new Date().toISOString() })
            .eq('id', id);

          if (ok && orderItem.userId) {
            const { data: prof } = await sbc
              .from('profiles')
              .select('wallet')
              .eq('id', orderItem.userId)
              .maybeSingle();

            if (prof) {
              const updatedWallet = Number(prof.wallet || 0) + Number(orderItem.jb || 0);
              await sbc
                .from('profiles')
                .update({ wallet: updatedWallet, updated_at: new Date().toISOString() })
                .eq('id', orderItem.userId);
            }
          }
        } catch {}
      };
    }
  }

  function initClient() {
    if (!window.supabase || !window.supabase.createClient) return;
    const sbc = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
    window.SBC = sbc;
    wirePaymentHooks(sbc);

    sbc.auth.getSession().then(async ({ data }) => {
      if (data?.session?.user) {
        await syncUser(sbc, data.session.user);
      } else {
        await syncOrders(sbc, null);
      }
    }).catch(() => {});

    sbc.auth.onAuthStateChange(async (_event, session) => {
      if (session?.user) {
        await syncUser(sbc, session.user);
      }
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
