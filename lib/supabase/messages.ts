import { createClient } from "@supabase/supabase-js";
import fs from "fs/promises";
import path from "path";

export interface InboxMessage {
  id: string;
  name: string;
  email: string;
  subject?: string | null;
  message: string;
  is_read: boolean;
  created_at: string;
}

const LOCAL_MESSAGES_PATH = path.join(process.cwd(), "data", "messages.json");

export async function readLocalMessages(): Promise<InboxMessage[]> {
  try {
    const raw = await fs.readFile(LOCAL_MESSAGES_PATH, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function writeLocalMessages(messages: InboxMessage[]): Promise<void> {
  await fs.mkdir(path.dirname(LOCAL_MESSAGES_PATH), { recursive: true });
  await fs.writeFile(
    LOCAL_MESSAGES_PATH,
    JSON.stringify(messages, null, 2),
    "utf-8"
  );
}

function getSupabaseClient() {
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

export async function saveMessage(input: {
  name: string;
  email: string;
  subject?: string | null;
  message: string;
}): Promise<{ saved: InboxMessage; storage: "supabase" | "local" }> {
  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("messages")
        .insert([
          {
            name: input.name.trim(),
            email: input.email.trim(),
            subject: input.subject?.trim() || null,
            message: input.message.trim(),
            is_read: false,
          },
        ])
        .select()
        .single();

      if (!error && data) {
        return { saved: data as InboxMessage, storage: "supabase" };
      }
      if (error) {
        console.warn("Supabase messages insert failed, using local fallback:", error.message);
      }
    } catch (err: any) {
      console.warn("Supabase messages request error, using local fallback:", err?.message);
    }
  }

  // Fallback to local JSON store
  const existing = await readLocalMessages();
  const localMsg: InboxMessage = {
    id: `msg-${Date.now()}`,
    name: input.name.trim(),
    email: input.email.trim(),
    subject: input.subject?.trim() || null,
    message: input.message.trim(),
    is_read: false,
    created_at: new Date().toISOString(),
  };
  await writeLocalMessages([localMsg, ...existing]);
  return { saved: localMsg, storage: "local" };
}

export async function getAllMessages(): Promise<InboxMessage[]> {
  const localMessages = await readLocalMessages();

  try {
    const supabase = getSupabaseClient();
    if (!supabase) return localMessages;

    const { data, error } = await supabase
      .from("messages")
      .select("*")
      .order("created_at", { ascending: false });

    if (error || !data) {
      return localMessages;
    }

    const remote = data as InboxMessage[];
    const seenIds = new Set(remote.map((m) => m.id));
    return [...remote, ...localMessages.filter((m) => !seenIds.has(m.id))].sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
  } catch {
    return localMessages;
  }
}
