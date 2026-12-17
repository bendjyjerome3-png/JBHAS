async function toggleFollow(supabase, currentUserId, targetUserId) {
  const { data: existing } = await supabase
    .from("followers")
    .select("id")
    .eq("follower_id", currentUserId)
    .eq("following_id", targetUserId)
    .maybeSingle();

  if (existing) {
    await supabase.from("followers").delete().eq("id", existing.id);
    return false;
  } else {
    await supabase.from("followers").insert({
      follower_id: currentUserId,
      following_id: targetUserId
    });
    return true;
  }
}
