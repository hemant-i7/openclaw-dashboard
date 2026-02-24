"use client";

import { useQuery } from "@tanstack/react-query";
import { createBrowserClient } from "../../../lib/supabase-browser";

export function RecentActivity() {
  const supabase = createBrowserClient();

  const { data } = useQuery({
    queryKey: ["activities"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("agent_logs")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(10);
      if (error) throw error;
      return data ?? [];
    },
    refetchInterval: 5000,
  });

  const activities = data ?? [];

  return (
    <section className="rounded-2xl bg-white p-4 shadow-sm dark:bg-zinc-900">
      <h2 className="mb-3 text-sm font-semibold">Recent Activity</h2>
      <div className="space-y-2 text-xs">
        {activities.map((log: any) => (
          <div
            key={log.id}
            className="flex items-center justify-between rounded-lg px-2 py-1.5 hover:bg-zinc-50 dark:hover:bg-zinc-800/60"
          >
            <div>
              <p className="font-medium">{log.title}</p>
              <p className="text-[11px] text-zinc-500">{log.description}</p>
            </div>
            <span className="text-[11px] text-zinc-400">
              {new Date(log.created_at).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </div>
        ))}
        {activities.length === 0 && (
          <p className="text-xs text-zinc-500">
            No activity yet. Once your OpenClaw agents start working, events
            will appear here in real time.
          </p>
        )}
      </div>
    </section>
  );
}

