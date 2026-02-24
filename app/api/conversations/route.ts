import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "../../../lib/supabase-server";

export async function POST(request: Request) {
  const body = await request.json();
  const supabase = createServerSupabaseClient();

  const rows = Array.isArray(body) ? body : [body];

  const payload = rows.map((r) => ({
    agent_id: r.agentId,
    role: r.role ?? "agent",
    message: r.message,
    conversation_id: r.conversationId,
  }));

  const { error } = await supabase.from("conversations").insert(payload);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}

