import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "../../../lib/supabase-server";

export async function POST(request: Request) {
  const body = await request.json();
  const supabase = createServerSupabaseClient();

  const payload = {
    id: body.id,
    agent_id: body.agentId,
    title: body.title,
    summary: body.summary,
    status: body.status ?? "pending",
  };

  const { error } = await supabase.from("tasks").upsert(payload, {
    onConflict: "id",
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}

