// Supabase Edge Function: send-push
// Voye notifikasyon push lè gen yon nouvo mesaj prive, kòmantè oswa abone.
import webpush from "npm:web-push@3.6.7";
import { createClient } from "npm:@supabase/supabase-js@2";

const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
webpush.setVapidDetails(
  Deno.env.get("VAPID_SUBJECT")!,
  Deno.env.get("VAPID_PUBLIC")!,
  Deno.env.get("VAPID_PRIVATE")!,
);

Deno.serve(async (req) => {
  if (req.headers.get("x-webhook-secret") !== Deno.env.get("WEBHOOK_SECRET")) {
    return new Response("forbidden", { status: 403 });
  }
  const p = await req.json();
  const r = p.record ?? {};
  let to: string | null = null;
  let from = "";
  let title = "JBHAS";
  let body = "";
  let tag = "jbhas";

  if (p.table === "messages") {
    const key = String(r.thread_key ?? "");
    from = String(r.sender_handle ?? "");
    body = String(r.body ?? "");
    if (key.startsWith("c:")) {
      const { data } = await sb.from("posts").select("user_handle").eq("id", key.slice(2)).maybeSingle();
      to = data?.user_handle ?? null;
      title = `${from} 💬`;
      tag = "c" + key;
    } else if (key.startsWith("g:")) {
      return new Response("group-skip");
    } else {
      to = key.split("|").find((x) => x !== from) ?? null;
      title = from;
      tag = "dm" + key;
    }
  } else if (p.table === "followers") {
    const { data: t } = await sb.from("profiles").select("handle").eq("id", r.following_id).maybeSingle();
    const { data: f } = await sb.from("profiles").select("handle").eq("id", r.follower_id).maybeSingle();
    to = t?.handle ?? null;
    from = f?.handle ?? "";
    title = "Nouvo abone 🎉";
    body = `${from || "Yon moun"} ap swiv ou kounye a`;
    tag = "fol" + r.follower_id;
  }

  if (!to || to === from) return new Response("no-target");

  const { data: subs } = await sb.from("push_subscriptions").select("*").eq("handle", to);
  await Promise.all((subs ?? []).map(async (s) => {
    try {
      await webpush.sendNotification(
        { endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } },
        JSON.stringify({ title, body: body.slice(0, 120), tag }),
      );
    } catch (e) {
      if (e.statusCode === 404 || e.statusCode === 410) {
        await sb.from("push_subscriptions").delete().eq("endpoint", s.endpoint);
      }
    }
  }));
  return new Response("ok");
});
