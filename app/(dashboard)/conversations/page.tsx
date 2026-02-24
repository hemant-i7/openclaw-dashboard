import { createServerSupabaseClient } from "../../../lib/supabase-server";

export const dynamic = "force-dynamic";

export default async function ConversationsPage() {
  const supabase = createServerSupabaseClient();
  const { data } = await supabase
    .from("conversations")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(100);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight">
        Agent Conversations
      </h1>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        Chronological feed of all agent-to-agent and agent-to-user chats.
      </p>
      <div className="mt-4 space-y-2 rounded-2xl bg-white p-4 shadow-sm dark:bg-zinc-900">
        {data?.map((c) => (
          <div
            key={c.id}
            className="flex items-start justify-between border-b border-zinc-100 py-2 last:border-0 dark:border-zinc-800"
          >
            <div className="text-xs">
              <div className="font-medium">
                {c.agent_id} · {c.role}
              </div>
              <p className="text-zinc-600 dark:text-zinc-300">{c.message}</p>
            </div>
            <span className="ml-4 text-[11px] text-zinc-400">
              {new Date(c.created_at).toLocaleTimeString()}
            </span>
          </div>
        ))}
        {!data?.length && (
          <p className="text-xs text-zinc-500">
            No conversations yet. Log chats from OpenClaw with
            POST&nbsp;/api/conversations.
          </p>
        )}
      </div>
    </div>
  );
}

