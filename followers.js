async function toggleFollow(supabase, currentUserId, targetUserId) {
  if (!supabase || !currentUserId || !targetUserId) {
    console.error("Missing params:", { currentUserId, targetUserId });
    return null;
  }

  const { data: existing, error: selectError } = await supabase
    .from("followers")
    .select("id")
    .eq("follower_id", currentUserId)
    .eq("following_id", targetUserId)
    .maybeSingle();

  if (selectError) {
    console.error("Select follower error:", selectError);
    return null;
  }

  if (existing) {
    const { error: deleteError } = await supabase
      .from("followers")
      .delete()
      .eq("id", existing.id);

    if (deleteError) {
      console.error("Delete follower error:", deleteError);
      return null;
    }
    return false;
  } else {
    const { error: insertError } = await supabase
      .from("followers")
      .insert({
        follower_id: currentUserId,
        following_id: targetUserId
      });

    if (insertError) {
      console.error("Insert follower error:", insertError);
      return null;
    }
    return true;
  }
}
