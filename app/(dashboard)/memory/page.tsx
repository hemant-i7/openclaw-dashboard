import { createServerSupabaseClient } from "../../../lib/supabase-server";

export const dynamic = "force-dynamic";

export default async function MemoryPage() {
  const supabase = createServerSupabaseClient();
  const { data } = await supabase
    .from("agent_memories")
    .select("*")
    .order("updated_at", { ascending: false });

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight">Memory</h1>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        Browse memory files stored for each agent.
      </p>

      <div className="rounded-2xl bg-white p-4 text-xs shadow-sm dark:bg-zinc-900">
        <table className="w-full table-fixed border-collapse">
          <thead className="text-left text-[11px] uppercase tracking-wide text-zinc-500">
            <tr>
              <th className="py-2">Agent</th>
              <th>Path</th>
              <th>Tokens</th>
              <th>Updated</th>
            </tr>
          </thead>
          <tbody>
            {data?.map((m) => (
              <tr key={m.id} className="border-t border-zinc-100 dark:border-zinc-800">
                <td className="py-2">{m.agent_id}</td>
                <td className="truncate text-zinc-500">{m.memory_path}</td>
                <td>{m.tokens ?? 0}</td>
                <td>
                  {new Date(m.updated_at).toLocaleString(undefined, {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </td>
              </tr>
            ))}
            {!data?.length && (
              <tr>
                <td colSpan={4} className="py-4 text-center text-zinc-500">
                  No memory files logged yet. Point agents to POST&nbsp;/api/agents/:id/update
                  with a memoryFile path.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

