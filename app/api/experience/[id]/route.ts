import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import {
  getSupabaseClient,
  readLocalExperiences,
  writeLocalExperiences,
} from "@/lib/supabase/experiences";

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;

    if (id.startsWith("exp-")) {
      const existing = await readLocalExperiences();
      await writeLocalExperiences(existing.filter((e) => e.id !== id));
      revalidatePath("/experience");
      revalidatePath("/admin/experience");
      return NextResponse.json({ success: true });
    }

    const supabase = getSupabaseClient();
    if (!supabase) {
      return NextResponse.json({ error: "Supabase not configured." }, { status: 500 });
    }

    const { error } = await supabase.from("experiences").delete().eq("id", id);
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    revalidatePath("/experience");
    revalidatePath("/admin/experience");
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Failed to delete experience." },
      { status: 500 }
    );
  }
}
