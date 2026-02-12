import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const transcriptId = searchParams.get("transcriptId");

  const { data } = await supabase
    .from("action_items")
    .select("*")
    .eq("transcript_id", transcriptId)
    .order("created_at", { ascending: true });

  return NextResponse.json(data);
}

export async function POST(req: Request) {
  const body = await req.json();

  const { data } = await supabase
    .from("action_items")
    .insert(body)
    .select()
    .single();

  return NextResponse.json(data);
}

export async function PATCH(req: Request) {
  const body = await req.json();
  const { id, ...updates } = body;

  const { data } = await supabase
    .from("action_items")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  return NextResponse.json(data);
}

export async function DELETE(req: Request) {
  const { id } = await req.json();

  await supabase.from("action_items").delete().eq("id", id);

  return NextResponse.json({ success: true });
}
