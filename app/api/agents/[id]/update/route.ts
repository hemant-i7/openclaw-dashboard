import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "../../../../../lib/supabase-server";

export async function POST(
  request: Request,
  { params }: { params: { id: string } },
) {
  const body = await request.json();
  const {
    status,
    tokensUsed,
    cost,
    output,
    lastAction,
    memoryFile,
    model,
    logs,
  } = body;

  const supabase = createServerSupabaseClient();

  const agentPayload = {
    id: params.id,
    name: body.name ?? params.id,
    status,
    model,
    tokens_used: tokensUsed,
    cost_usd: cost,
    last_output: output,
    last_action: lastAction,
    memory_path: memoryFile,
  };

  const { error: upsertError } = await supabase
    .from("agents")
    .upsert(agentPayload, { onConflict: "id" });

  if (upsertError) {
    return NextResponse.json(
      { error: upsertError.message },
      { status: 500 },
    );
  }

  if (memoryFile) {
    await supabase.from("agent_memories").upsert(
      {
        agent_id: params.id,
        memory_path: memoryFile,
      },
      { onConflict: "agent_id" },
    );
  }

  if (logs && Array.isArray(logs)) {
    const rows = logs.map((l: any) => ({
      agent_id: params.id,
      level: l.level ?? "info",
      title: l.title ?? "Log",
      description: l.message ?? "",
      message: l.message ?? "",
    }));
    await supabase.from("agent_logs").insert(rows);
  }

  return NextResponse.json({ ok: true });
}

