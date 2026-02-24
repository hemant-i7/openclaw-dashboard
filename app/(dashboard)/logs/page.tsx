import { createServerSupabaseClient } from "../../../lib/supabase-server";

export const dynamic = "force-dynamic";

export default async function LogsPage() {
  const supabase = createServerSupabaseClient();
  const { data } = await supabase
    .from("agent_logs")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(200);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight">Logs</h1>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        System and agent logs for debugging and audits.
      </p>
      <div className="rounded-2xl bg-black text-[11px] text-zinc-100 shadow-sm">
        <div className="max-h-[480px] overflow-y-auto px-4 py-3 font-mono">
          {data?.map((l) => (
            <div key={l.id} className="whitespace-pre-wrap">
              <span className="text-zinc-500">
                {new Date(l.created_at).toISOString()}
              </span>{" "}
              <span className="text-emerald-400">{l.level ?? "info"}</span>{" "}
              <span className="text-zinc-400">{l.agent_id}</span> {l.message}
            </div>
          ))}
          {!data?.length && (
            <p className="text-zinc-500">
              No logs yet. Send structured logs from OpenClaw to POST&nbsp;/api/agents/:id/update
              or a dedicated logs endpoint if you add one.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

