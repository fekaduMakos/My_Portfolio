import { createClient } from "@supabase/supabase-js";
import fs from "fs/promises";
import path from "path";

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  start_date: string;
  end_date?: string | null;
  is_current: boolean;
  description: string[];
  technologies: string[];
  sort_order: number;
  created_at: string;
}

const LOCAL_EXPERIENCES_PATH = path.join(process.cwd(), "data", "experiences.json");

export async function readLocalExperiences(): Promise<ExperienceItem[]> {
  try {
    const raw = await fs.readFile(LOCAL_EXPERIENCES_PATH, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function writeLocalExperiences(items: ExperienceItem[]): Promise<void> {
  await fs.mkdir(path.dirname(LOCAL_EXPERIENCES_PATH), { recursive: true });
  await fs.writeFile(
    LOCAL_EXPERIENCES_PATH,
    JSON.stringify(items, null, 2),
    "utf-8"
  );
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

export async function getAllExperiences(): Promise<ExperienceItem[]> {
  const local = await readLocalExperiences();
  try {
    const supabase = getSupabaseClient();
    if (!supabase) return local;

    const { data, error } = await supabase
      .from("experiences")
      .select("*")
      .order("is_current", { ascending: false })
      .order("start_date", { ascending: false });

    if (error || !data) return local;

    const remote = data as ExperienceItem[];
    const seen = new Set(remote.map((e) => e.id));
    return [...remote, ...local.filter((e) => !seen.has(e.id))];
  } catch {
    return local;
  }
}
