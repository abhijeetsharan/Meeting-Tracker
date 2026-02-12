import { NextResponse } from "next/server";
import { model } from "@/lib/gemini";
import { supabase } from "@/lib/supabase";

export async function GET() {
  const status = {
    backend: "ok",
    database: "ok",
    llm: "ok",
  };

  try {
    await supabase.from("transcripts").select("id").limit(1);
  } catch {
    status.database = "error";
  }

  try {
    await model.generateContent("Reply with OK");
  } catch {
    status.llm = "error";
  }

  return NextResponse.json(status);
}