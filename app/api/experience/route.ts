import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import {
  getAllExperiences,
  getSupabaseClient,
  readLocalExperiences,
  writeLocalExperiences,
  type ExperienceItem,
} from "@/lib/supabase/experiences";

export async function GET() {
  try {
    const experiences = await getAllExperiences();
    return NextResponse.json({ experiences });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Failed to fetch experiences." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      company,
      role,
      location,
      start_date,
      end_date,
      is_current,
      description,
      technologies,
    } = body;

    if (!company || !role || !start_date) {
      return NextResponse.json(
        { error: "Organization, role/title, and start date are required." },
        { status: 400 }
      );
    }

    const parsedDesc = Array.isArray(description)
      ? description
      : typeof description === "string"
      ? description
          .split("\n")
          .map((line: string) => line.trim())
          .filter(Boolean)
      : [];

    const parsedTech = Array.isArray(technologies)
      ? technologies
      : typeof technologies === "string"
      ? technologies
          .split(",")
          .map((t: string) => t.trim())
          .filter(Boolean)
      : [];

    const payload = {
      company: company.trim(),
      role: role.trim(),
      location: location?.trim() || "Remote",
      start_date,
      end_date: is_current ? null : end_date || null,
      is_current: Boolean(is_current),
      description: parsedDesc,
      technologies: parsedTech,
      sort_order: 0,
    };

    let saved: ExperienceItem | null = null;
    const supabase = getSupabaseClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("experiences")
        .insert([payload])
        .select()
        .single();
      if (!error && data) {
        saved = data as ExperienceItem;
      }
    }

    if (!saved) {
      const existing = await readLocalExperiences();
      saved = {
        id: `exp-${Date.now()}`,
        ...payload,
        created_at: new Date().toISOString(),
      };
      await writeLocalExperiences([saved, ...existing]);
    }

    revalidatePath("/experience");
    revalidatePath("/admin");
    revalidatePath("/admin/experience");

    return NextResponse.json({ success: true, experience: saved });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Failed to save experience." },
      { status: 500 }
    );
  }
}
