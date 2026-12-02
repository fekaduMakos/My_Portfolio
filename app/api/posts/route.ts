import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import {
  getAllPosts,
  getSupabaseClient,
  readLocalPosts,
  writeLocalPosts,
  type BlogPostItem,
} from "@/lib/supabase/posts";

export async function GET() {
  try {
    const posts = await getAllPosts(false);
    return NextResponse.json({ posts });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Failed to fetch posts." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, slug, summary, content, tags, is_published } = body;

    if (!title || !summary || !content) {
      return NextResponse.json(
        { error: "Title, summary, and content are required." },
        { status: 400 }
      );
    }

    const baseSlug =
      (slug || title)
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") || `post-${Date.now()}`;

    const parsedTags = Array.isArray(tags)
      ? tags
      : typeof tags === "string"
      ? tags
          .split(",")
          .map((t: string) => t.trim())
          .filter(Boolean)
      : [];

    const now = new Date().toISOString();
    const payload = {
      title: title.trim(),
      slug: baseSlug,
      summary: summary.trim(),
      content: content.trim(),
      cover_image: null,
      tags: parsedTags,
      is_published: Boolean(is_published),
      published_at: is_published ? now : null,
    };

    let saved: BlogPostItem | null = null;
    const supabase = getSupabaseClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("posts")
        .insert([payload])
        .select()
        .single();
      if (!error && data) {
        saved = data as BlogPostItem;
      }
    }

    if (!saved) {
      const existing = await readLocalPosts();
      const uniqueSlug = existing.some((p) => p.slug === baseSlug)
        ? `${baseSlug}-${Date.now().toString().slice(-4)}`
        : baseSlug;
      saved = {
        id: `post-${Date.now()}`,
        ...payload,
        slug: uniqueSlug,
        created_at: now,
        updated_at: now,
      };
      await writeLocalPosts([saved, ...existing]);
    }

    revalidatePath("/blog");
    revalidatePath(`/blog/${saved.slug}`);
    revalidatePath("/admin");
    revalidatePath("/admin/blog");

    return NextResponse.json({ success: true, post: saved });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Failed to publish article." },
      { status: 500 }
    );
  }
}
