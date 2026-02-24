import { notFound } from "next/navigation";
import { createServerSupabaseClient } from "../../../../lib/supabase-server";

interface Props {
  params: { id: string };
}

export default async function AgentDetailPage({ params }: Props) {
  const supabase = createServerSupabaseClient();
  const { data: agent } = await supabase
    .from("agents")
    .select("*")
    .eq("id", params.id)
    .single();

  if (!agent) return notFound();

  const { data: conversations } = await supabase
    .from("conversations")
    .select("*")
    .eq("agent_id", params.id)
    .order("created_at", { ascending: false })
    .limit(50);

  const { data: tasks } = await supabase
    .from("tasks")
    .select("*")
    .eq("agent_id", params.id)
    .order("created_at", { ascending: false })
    .limit(20);

  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">{agent.name}</h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            {agent.model} · {agent.status}
          </p>
        </div>
      </header>

      <div className="grid gap-4 lg:grid-cols-3">
        <section className="lg:col-span-2 rounded-2xl bg-white p-4 shadow-sm dark:bg-zinc-900">
          <h2 className="mb-2 text-sm font-semibold">Live Chat Feed</h2>
          <div className="h-80 space-y-2 overflow-y-auto rounded-lg bg-zinc-50 p-3 text-xs dark:bg-zinc-950/40">
            {conversations?.map((c) => (
              <div key={c.id} className="space-y-0.5">
                <div className="font-medium text-zinc-700 dark:text-zinc-200">
                  {c.role === "agent" ? agent.name : "User"}
                </div>
                <div className="rounded-lg bg-white p-2 shadow-sm dark:bg-zinc-900">
                  {c.message}
                </div>
              </div>
            ))}
            {!conversations?.length && (
              <p className="text-zinc-500">
                No conversations yet. OpenClaw will stream chats here.
              </p>
            )}
          </div>
        </section>

        <section className="space-y-4">
          <div className="rounded-2xl bg-white p-4 text-sm shadow-sm dark:bg-zinc-900">
            <h2 className="mb-2 text-sm font-semibold">Tasks</h2>
            <div className="space-y-2 text-xs">
              {tasks?.map((t) => (
                <div
                  key={t.id}
                  className="flex items-center justify-between rounded-lg bg-zinc-50 px-2 py-1 dark:bg-zinc-950/40"
                >
                  <span>{t.title}</span>
                  <span className="text-[11px] text-zinc-500">{t.status}</span>
                </div>
              ))}
              {!tasks?.length && (
                <p className="text-xs text-zinc-500">
                  No tasks yet. Use OpenClaw to create tasks via the API.
                </p>
              )}
            </div>
          </div>

          <div className="rounded-2xl bg-white p-4 text-xs shadow-sm dark:bg-zinc-900">
            <h2 className="mb-2 text-sm font-semibold">Metadata</h2>
            <dl className="space-y-1">
              <div className="flex justify-between">
                <dt className="text-zinc-500">Tokens used</dt>
                <dd className="font-medium">{agent.tokens_used ?? 0}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-zinc-500">Cost (USD)</dt>
                <dd className="font-medium">${agent.cost_usd ?? 0}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-zinc-500">Last action</dt>
                <dd className="max-w-[160px] text-right">
                  {agent.last_action ?? "Idle"}
                </dd>
              </div>
            </dl>
          </div>
        </section>
      </div>
    </div>
  );
}

