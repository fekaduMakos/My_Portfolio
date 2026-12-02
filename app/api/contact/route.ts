import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { saveMessage } from "@/lib/supabase/messages";

export async function POST(request: Request) {
  try {
    const { name, email, subject, message } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const { saved, storage } = await saveMessage({
      name,
      email,
      subject,
      message,
    });

    revalidatePath("/admin");
    revalidatePath("/admin/inbox");

    return NextResponse.json({
      success: true,
      storage,
      id: saved.id,
    });
  } catch (err: any) {
    console.error("API contact error:", err);
    return NextResponse.json(
      { error: "Internal server error occurred." },
      { status: 500 }
    );
  }
}
