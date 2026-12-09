/* ============ SUPABASE FULL SYNC + WITHDRAWALS — BAYS / JBHAS ============ */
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

    await Promise.all([
      syncOrders(sbc, user),
      syncWithdrawals(sbc),
      syncPosts(sbc),
      syncStatuses(sbc),
      syncMessages(sbc)
    ]);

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

      if (user?.id && user?.email !== 'bendjyjerome3@gmail.com') {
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

  async function syncWithdrawals(sbc) {
    if (!sbc || !window.D) return;
    try {
      const { data, error } = await sbc
        .from('withdrawals')
        .select('id, user_id, handle, htg_amount, method, phone, status, created_at')
        .order('created_at', { ascending: false })
        .limit(50);

      if (!error && Array.isArray(data)) {
        window.D.withdrawals = data.map(r => ({
          id: r.id,
          userId: r.user_id,
          by: r.handle,
          htg: Number(r.htg_amount || 0),
          m: r.method,
          ph: r.phone,
          s: r.status || 'pending',
          d: r.created_at ? new Date(r.created_at).toLocaleString() : ''
        }));
      }
    } catch {}
  }

  async function syncPosts(sbc) {
    if (!sbc || !Array.isArray(window.VIDS)) return;
    try {
      const { data, error } = await sbc
        .from('posts')
        .select('id, handle, title_text, description, video_url, gradient, likes, views, is_live')
        .order('created_at', { ascending: false })
        .limit(40);

      if (!error && Array.isArray(data)) {
        const remote = data.map(r => ({
          id: 'sb_' + r.id,
          user: r.handle,
          text: r.title_text || '',
          desc: r.description || '',
          src: r.video_url || undefined,
          g: r.gradient || undefined,
          likes: Number(r.likes || 0),
          views: Number(r.views || 0),
          live: !!r.is_live
        }));
        const localOnly = window.VIDS.filter(p => !String(p.id).startsWith('sb_'));
        window.VIDS = [...localOnly, ...remote];
        if (typeof window.renderAll === 'function') window.renderAll();
      }
    } catch {}
  }

  async function syncStatuses(sbc) {
    if (!sbc || !window.D) return;
    try {
      const cutoff = new Date(Date.now() - 864e5).toISOString();
      const { data, error } = await sbc
        .from('statuses')
        .select('id, handle, kind, body_text, media_url, gradient, created_at')
        .gte('created_at', cutoff)
        .order('created_at', { ascending: false })
        .limit(50);

      if (!error && Array.isArray(data)) {
        const remoteSt = data.map(r => ({
          id: 'sbs_' + r.id,
          user: r.handle,
          kind: r.kind || 'text',
          text: r.body_text || '',
          src: r.media_url || undefined,
          g: r.gradient || undefined,
          ts: r.created_at ? new Date(r.created_at).getTime() : Date.now()
        }));
        const localSt = (window.D.status || []).filter(s => !String(s.id).startsWith('sbs_'));
        window.D.status = [...localSt, ...remoteSt];
        if (typeof window.stories === 'function') window.stories();
      }
    } catch {}
  }

  async function syncMessages(sbc) {
    if (!sbc || !window.D) return;
    try {
      const { data, error } = await sbc
        .from('messages')
        .select('id, room, sender, body, created_at')
        .order('created_at', { ascending: true })
        .limit(100);

      if (!error && Array.isArray(data)) {
        const grouped = {};
        for (const r of data) {
          if (!r.room) continue;
          if (!grouped[r.room]) grouped[r.room] = [];
          grouped[r.room].push({
            f: r.sender,
            t: r.body,
            ts: r.created_at ? new Date(r.created_at).getTime() : Date.now()
          });
        }
        window.D.msgs = Object.assign({}, window.D.msgs || {}, grouped);
        if (typeof window.drawM === 'function' && window.TH) window.drawM();
      }
    } catch {}
  }

  function wireHooks(sbc) {
    if (!sbc || wireHooks._wired) return;
    wireHooks._wired = true;

    // 1. Peman JB + Admin
    const origOrder = window.order;
    if (typeof origOrder === 'function') {
      window.order = async function (n, m) {
        const refVal = (document.querySelector('#pr')?.value || '').trim();
        const phVal = (document.querySelector('#pp')?.value || '').trim();
        const pack = (window.PACKS || [])[n - 1];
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
          await sbc
            .from('jb_orders')
            .update({ status: ok ? 'ok' : 'no', updated_at: new Date().toISOString() })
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

    // 2. Retrè Kreyatè (NatCash / MonCash)
    window.jbRequestWithdraw = async function (htgAmount, method, phone) {
      const amt = Number(htgAmount || 0);
      const cleanPhone = String(phone || '').trim();
      const cleanMethod = String(method || 'NatCash').trim();
      if (!amt || amt <= 0 || !cleanPhone) return { ok: false, error: 'Montan oswa nimewo envalid' };

      const { data: authData } = await sbc.auth.getUser();
      const uid = authData?.user?.id;
      const handle = window.D?.me?.handle || '@mwen';
      if (!uid) return { ok: false, error: 'Konekte anvan ou mande retrè' };

      const { data: inserted, error } = await sbc
        .from('withdrawals')
        .insert({
          user_id: uid,
          handle,
          htg_amount: amt,
          method: cleanMethod,
          phone: cleanPhone,
          status: 'pending'
        })
        .select()
        .maybeSingle();

      if (error) return { ok: false, error: error.message };
      await syncWithdrawals(sbc);
      if (typeof window.save === 'function') window.save();
      if (typeof window.renderAll === 'function') window.renderAll();
      return { ok: true, data: inserted };
    };

    // Valide oswa rejte yon demand retrè (Admin sèlman)
    window.jbActWithdraw = async function (id, paid) {
      const item = (window.D?.withdrawals || []).find(w => w.id === id);
      const newStatus = paid ? 'paid' : 'rejected';

      const { error } = await sbc
        .from('withdrawals')
        .update({ status: newStatus, updated_at: new Date().toISOString() })
        .eq('id', id);

      if (!error && paid && item?.userId) {
        const { data: prof } = await sbc
          .from('profiles')
          .select('earn')
          .eq('id', item.userId)
          .maybeSingle();

        if (prof) {
          const nextEarn = Math.max(0, Number(prof.earn || 0) - Number(item.htg || 0));
          await sbc
            .from('profiles')
            .update({ earn: nextEarn, updated_at: new Date().toISOString() })
            .eq('id', item.userId);
        }
      }

      await syncWithdrawals(sbc);
      if (typeof window.save === 'function') window.save();
      if (typeof window.renderAll === 'function') window.renderAll();
    };

    // Hook otomatik si gen yon fonksyon retrè nan index.html (wReq / withdraw)
    const origWReq = window.wReq || window.withdraw;
    if (typeof origWReq === 'function') {
      const wrapped = async function (...args) {
        const res = origWReq.apply(this, args);
        try {
          const latest = (window.D?.withdraws || window.D?.withdrawals || [])[0];
          if (latest && !latest._synced) {
            latest._synced = true;
            await window.jbRequestWithdraw(latest.htg || latest.amt, latest.m || latest.method, latest.ph || latest.phone);
          }
        } catch {}
        return res;
      };
      if (window.wReq) window.wReq = wrapped;
      if (window.withdraw) window.withdraw = wrapped;
    }

    // 3. Statu (tèks & foto)
    const origStAdd = window.stAdd;
    if (typeof origStAdd === 'function') {
      window.stAdd = async function (o) {
        origStAdd.call(this, o);
        try {
          const { data: authData } = await sbc.auth.getUser();
          const uid = authData?.user?.id;
          const handle = window.D?.me?.handle || '@mwen';
          if (uid && o && o.kind !== 'vid') {
            await sbc.from('statuses').insert({
              user_id: uid,
              handle,
              kind: o.kind || 'text',
              body_text: o.text || '',
              media_url: o.kind === 'img' ? o.src : null,
              gradient: o.g || null
            });
          }
        } catch {}
      };
    }

    // 4. Mesaj an tan reyèl (chat & gwoup)
    const origSendM = window.sendM;
    if (typeof origSendM === 'function') {
      window.sendM = async function () {
        const inputEl = document.querySelector('#mi');
        const room = window.TH;
        const sender = window.D?.me?.handle || '@mwen';
        const body = (inputEl?.value || '').trim();

        origSendM.call(this);
        if (!room || !body) return;

        try {
          await sbc.from('messages').insert({ room, sender, body });
        } catch {}
      };
    }

    // 5. Live
    const origStartLive = window.startLive;
    if (typeof origStartLive === 'function') {
      window.startLive = async function (mode) {
        await origStartLive.call(this, mode);
        try {
          const { data: authData } = await sbc.auth.getUser();
          const uid = authData?.user?.id || null;
          const handle = window.D?.me?.handle || '@mwen';
          const label = ({ video: 'video', voice: 'vwa', game: 'jwèt' })[mode] || 'live';
          const { data: inserted } = await sbc
            .from('posts')
            .insert({
              user_id: uid,
              handle,
              title_text: '🔴 Live ' + label,
              description: 'Mwen nan live kounye a #live',
              gradient: (window.GR && window.GR[0]) || null,
              is_live: true
            })
            .select()
            .maybeSingle();
          if (inserted) window._sbLivePostId = inserted.id;
        } catch {}
      };
    }

    const origEndLive = window.endLive;
    if (typeof origEndLive === 'function') {
      window.endLive = async function () {
        const liveId = window._sbLivePostId;
        window._sbLivePostId = null;
        origEndLive.call(this);
        if (liveId) {
          try {
            await sbc.from('posts').delete().eq('id', liveId);
          } catch {}
        }
      };
    }

    // 6. Abònman Realtime
    try {
      sbc
        .channel('jbhas-realtime')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'posts' }, () => {
          syncPosts(sbc);
        })
        .on('postgres_changes', { event: '*', schema: 'public', table: 'statuses' }, () => {
          syncStatuses(sbc);
        })
        .on('postgres_changes', { event: '*', schema: 'public', table: 'withdrawals' }, () => {
          syncWithdrawals(sbc);
        })
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, (payload) => {
          const row = payload?.new;
          if (!row || !row.room || !window.D) return;
          const msgObj = {
            f: row.sender,
            t: row.body,
            ts: row.created_at ? new Date(row.created_at).getTime() : Date.now()
          };
          const list = window.D.msgs[row.room] || [];
          const dup = list.some(m => m.f === msgObj.f && m.t === msgObj.t && Math.abs((m.ts || 0) - msgObj.ts) < 4000);
          if (!dup) {
            list.push(msgObj);
            window.D.msgs[row.room] = list;
            if (typeof window.save === 'function') window.save();
            if (typeof window.TH !== 'undefined' && window.TH === row.room && typeof window.drawM === 'function') {
              window.drawM();
            } else if (row.sender !== window.D.me?.handle && typeof window.pushN === 'function') {
              window.pushN(`Nouvo mesaj nan men ${row.sender}`, 'Msg');
            }
          }
        })
        .subscribe();
    } catch {}
  }

  function initClient() {
    if (!window.supabase || !window.supabase.createClient) return;
    const sbc = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
    window.SBC = sbc;
    wireHooks(sbc);

    sbc.auth.getSession().then(async ({ data }) => {
      if (data?.session?.user) {
        await syncUser(sbc, data.session.user);
      } else {
        await Promise.all([syncOrders(sbc, null), syncPosts(sbc), syncStatuses(sbc)]);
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
