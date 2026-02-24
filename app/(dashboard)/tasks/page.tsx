import { createServerSupabaseClient } from "../../../lib/supabase-server";

export const dynamic = "force-dynamic";

export default async function TasksPage() {
  const supabase = createServerSupabaseClient();
  const { data } = await supabase
    .from("tasks")
    .select("*")
    .order("created_at", { ascending: false });

  const columns: { key: string; title: string }[] = [
    { key: "pending", title: "Pending" },
    { key: "in_progress", title: "In Progress" },
    { key: "done", title: "Done" },
  ];

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight">Tasks</h1>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        Kanban view of all tasks your agents are working on.
      </p>
      <div className="grid gap-4 md:grid-cols-3">
        {columns.map((col) => (
          <section
            key={col.key}
            className="rounded-2xl bg-white p-3 text-xs shadow-sm dark:bg-zinc-900"
          >
            <h2 className="mb-2 text-sm font-semibold">{col.title}</h2>
            <div className="space-y-2">
              {data
                ?.filter((t) => t.status === col.key)
                .map((t) => (
                  <div
                    key={t.id}
                    className="rounded-lg bg-zinc-50 p-2 dark:bg-zinc-950/40"
                  >
                    <div className="font-medium">{t.title}</div>
                    <p className="text-[11px] text-zinc-500">{t.summary}</p>
                  </div>
                ))}
              {!data?.some((t) => t.status === col.key) && (
                <p className="text-[11px] text-zinc-500">
                  No tasks in this column yet.
                </p>
              )}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

