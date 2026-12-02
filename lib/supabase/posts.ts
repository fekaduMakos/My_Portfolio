import { createClient } from "@supabase/supabase-js";
import fs from "fs/promises";
import path from "path";

export interface BlogPostItem {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  cover_image?: string | null;
  tags: string[];
  is_published: boolean;
  published_at?: string | null;
  created_at: string;
  updated_at?: string;
}

const LOCAL_POSTS_PATH = path.join(process.cwd(), "data", "posts.json");

export async function readLocalPosts(): Promise<BlogPostItem[]> {
  try {
    const raw = await fs.readFile(LOCAL_POSTS_PATH, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function writeLocalPosts(posts: BlogPostItem[]): Promise<void> {
  await fs.mkdir(path.dirname(LOCAL_POSTS_PATH), { recursive: true });
  await fs.writeFile(LOCAL_POSTS_PATH, JSON.stringify(posts, null, 2), "utf-8");
}

export function getSupabaseClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key, {
    global: {
      fetch: (input, init) => fetch(input, { ...init, cache: "no-store" }),
    },
  });
}

export async function getAllPosts(publishedOnly = false): Promise<BlogPostItem[]> {
  const local = await readLocalPosts();
  let merged = local;

  try {
    const supabase = getSupabaseClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("posts")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data) {
        const remote = data as BlogPostItem[];
        const seen = new Set(remote.map((p) => p.slug));
        merged = [...remote, ...local.filter((p) => !seen.has(p.slug))];
      }
    }
  } catch {
    // fallback to local
  }

  if (publishedOnly) {
    return merged.filter((p) => p.is_published);
  }
  return merged;
}

export async function getPostBySlug(slug: string): Promise<BlogPostItem | null> {
  try {
    const supabase = getSupabaseClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("posts")
        .select("*")
        .eq("slug", slug)
        .single();
      if (!error && data) return data as BlogPostItem;
    }
  } catch {
    // fallback to local
  }

  const local = await readLocalPosts();
  return local.find((p) => p.slug === slug) || null;
}
