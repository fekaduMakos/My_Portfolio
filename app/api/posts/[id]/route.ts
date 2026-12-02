import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import {
  getSupabaseClient,
  readLocalPosts,
  writeLocalPosts,
} from "@/lib/supabase/posts";

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;

    if (id.startsWith("post-")) {
      const existing = await readLocalPosts();
      await writeLocalPosts(existing.filter((p) => p.id !== id));
      revalidatePath("/blog");
      revalidatePath("/admin/blog");
      return NextResponse.json({ success: true });
    }

    const supabase = getSupabaseClient();
    if (!supabase) {
      return NextResponse.json({ error: "Supabase not configured." }, { status: 500 });
    }

    const { error } = await supabase.from("posts").delete().eq("id", id);
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    revalidatePath("/blog");
    revalidatePath("/admin/blog");
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Failed to delete post." },
      { status: 500 }
    );
  }
}
