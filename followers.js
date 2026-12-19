async function toggleFollow(supabase, currentUserId, targetUserId) {
  if (!supabase || !currentUserId || !targetUserId) {
    console.error("Missing params:", { hasSupabase: Boolean(supabase), currentUserId, targetUserId });
    return { ok: false, error: "missing_params" };
  }

  if (currentUserId === targetUserId) {
    return { ok: false, error: "self_follow" };
  }

  // Verifye gen yon sesyon aktif pou auth.uid() matche ak follower_id
  const { data: { session }, error: sessionError } = await supabase.auth.getSession();
  if (sessionError || !session?.user) {
    console.error("No active Supabase session:", sessionError);
    return { ok: false, error: "no_session" };
  }

  const authUserId = session.user.id;
  if (authUserId !== currentUserId) {
    console.warn("User ID mismatch, using session user.id:", { currentUserId, authUserId });
  }

  const { data: existing, error: selectError } = await supabase
    .from("followers")
    .select("id")
    .eq("follower_id", authUserId)
    .eq("following_id", targetUserId)
    .maybeSingle();

  if (selectError) {
    console.error("Select follower error:", selectError);
    return { ok: false, error: selectError };
  }

  if (existing) {
    const { error: deleteError } = await supabase
      .from("followers")
      .delete()
      .eq("id", existing.id);

    if (deleteError) {
      console.error("Delete follower error:", deleteError);
      return { ok: false, error: deleteError };
    }
    return { ok: true, following: false };
  }

  const { data: inserted, error: insertError } = await supabase
    .from("followers")
    .insert({
      follower_id: authUserId,
      following_id: targetUserId
    })
    .select()
    .single();

  if (insertError) {
    console.error("Insert follower error:", insertError.code, insertError.message, insertError.details);
    return { ok: false, error: insertError };
  }

  return { ok: true, following: true, data: inserted };
}

if (typeof window !== "undefined") {
  window.toggleFollow = toggleFollow;
}
