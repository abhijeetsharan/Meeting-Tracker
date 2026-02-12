import { NextResponse } from "next/server";
import { model } from "@/lib/gemini";
import { supabase } from "@/lib/supabase";
import { ActionItemArraySchema } from "@/lib/validators";

export async function POST(req: Request) {
  try {
    const { transcript } = await req.json();

    if (!transcript || transcript.trim() === "") {
      return NextResponse.json(
        { error: "Transcript is empty" },
        { status: 400 }
      );
    }

    // Save transcript
    const { data: transcriptData } = await supabase
      .from("transcripts")
      .insert({ content: transcript })
      .select()
      .single();

    const prompt = `
Extract action items from the meeting transcript.

Return ONLY valid JSON array:
[
  {
    "task": string,
    "owner": string | null,
    "due_date": "YYYY-MM-DD" | null
  }
]

If owner or due date not found, return null.

Transcript:
${transcript}
`;

    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: "application/json" },
    });

    const raw = result.response.text();

    const parsed = JSON.parse(raw);

    const validated = ActionItemArraySchema.parse(parsed);

    const itemsToInsert = validated.map((item) => ({
      ...item,
      transcript_id: transcriptData.id,
    }));

    await supabase.from("action_items").insert(itemsToInsert);

    return NextResponse.json(validated);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Extraction failed" },
      { status: 500 }
    );
  }
}