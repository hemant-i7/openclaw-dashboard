"use client";

import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { createBrowserClient } from "../../../lib/supabase-browser";

const AGENT_IDS = [
  "agent1-marketing",
  "agent2-research",
  "agent3-repurpose",
  "agent4-humanizer",
  "agent5-optimizer",
  "agent6-outreach",
  "agent7-ops",
];

export function AgentsOverview() {
  const supabase = createBrowserClient();

  const { data, refetch } = useQuery({
    queryKey: ["agents"],
    queryFn: async () => {
      const { data, error } = await supabase.from("agents").select("*");
      if (error) throw error;
      return data ?? [];
    },
    refetchInterval: 5000,
  });

  useEffect(() => {
    const channel = supabase
      .channel("agents-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "agents" },
        () => {
          void refetch();
        },
      )
      .subscribe();

    return () => {
      void supabase.removeChannel(channel);
    };
  }, [supabase, refetch]);

  const agents = data ?? [];

  return (
    <section className="space-y-4">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-2xl bg-white p-4 shadow-sm dark:bg-zinc-900">
          <p className="text-xs text-zinc-500">Sources Tracked</p>
          <p className="mt-2 text-2xl font-semibold">21</p>
        </div>
        <div className="rounded-2xl bg-white p-4 shadow-sm dark:bg-zinc-900">
          <p className="text-xs text-zinc-500">Packs Generated</p>
          <p className="mt-2 text-2xl font-semibold">5</p>
        </div>
        <div className="rounded-2xl bg-white p-4 shadow-sm dark:bg-zinc-900">
          <p className="text-xs text-zinc-500">Tasks Active</p>
          <p className="mt-2 text-2xl font-semibold">12</p>
        </div>
        <div className="rounded-2xl bg-white p-4 shadow-sm dark:bg-zinc-900">
          <p className="text-xs text-zinc-500">Unread Emails</p>
          <p className="mt-2 text-2xl font-semibold">3</p>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-4 shadow-sm dark:bg-zinc-900">
        <div className="flex items-center justify-between pb-3">
          <h2 className="text-sm font-semibold">AI Workforce</h2>
          <p className="text-xs text-zinc-500">7 agents</p>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {AGENT_IDS.map((id) => {
            const agent = agents.find((a: any) => a.id === id);
            const status = agent?.status ?? "active";
            const name = agent?.name ?? id.split("-")[1] ?? "Agent";
            const summary = agent?.last_action ?? "Monitoring sources";

            return (
              <div
                key={id}
                className="flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div>
                  <div className="font-medium">{name}</div>
                  <div className="text-[11px] text-zinc-500">{summary}</div>
                </div>
                <span
                  className="inline-flex items-center rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-200"
                  data-status={status}
                >
                  ● {status === "error" ? "Error" : "Active"}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

