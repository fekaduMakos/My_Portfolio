import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No file provided." }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Sanitize filename
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const fileName = `${Date.now()}-${safeName}`;

    // 1. Try uploading to Supabase Storage (required in production on Vercel)
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey =
      process.env.SUPABASE_SERVICE_ROLE_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (supabaseUrl && supabaseKey) {
      try {
        const supabase = createClient(supabaseUrl, supabaseKey);
        const { error: uploadError } = await supabase.storage
          .from("media")
          .upload(`projects/${fileName}`, buffer, {
            contentType: file.type || "image/png",
            upsert: true,
          });

        if (!uploadError) {
          const { data: publicData } = supabase.storage
            .from("media")
            .getPublicUrl(`projects/${fileName}`);
          if (publicData?.publicUrl) {
            return NextResponse.json({ url: publicData.publicUrl, storage: "supabase" });
          }
        } else {
          console.warn("Supabase Storage upload failed, falling back to local:", uploadError.message);
        }
      } catch (storageErr: any) {
        console.warn("Supabase Storage exception, falling back to local:", storageErr?.message);
      }
    }

    // 2. Local fallback (works during local dev)
    const uploadDir = path.join(process.cwd(), "public", "images", "projects");
    await mkdir(uploadDir, { recursive: true });
    await writeFile(path.join(uploadDir, fileName), buffer);

    return NextResponse.json({ url: `/images/projects/${fileName}`, storage: "local" });
  } catch (err: any) {
    console.error("Upload error:", err);
    return NextResponse.json(
      { error: err?.message || "Failed to upload image." },
      { status: 500 }
    );
  }
}
