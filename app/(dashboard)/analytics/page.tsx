"use client";

import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useQuery } from "@tanstack/react-query";
import { createBrowserClient } from "../../../lib/supabase-browser";

export default function AnalyticsPage() {
  const supabase = createBrowserClient();

  const { data } = useQuery({
    queryKey: ["analytics"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("agent_metrics")
        .select("*")
        .order("bucket_start", { ascending: true });
      if (error) throw error;
      return data ?? [];
    },
    refetchInterval: 5000,
  });

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight">Analytics</h1>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        Token usage and cost trends across all agents.
      </p>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="h-72 rounded-2xl bg-white p-4 shadow-sm dark:bg-zinc-900">
          <h2 className="mb-2 text-sm font-semibold">Tokens over time</h2>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <XAxis
                dataKey="bucket_start"
                tickFormatter={(v) =>
                  new Date(v as string).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })
                }
                tickMargin={8}
              />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="total_tokens"
                stroke="#22c55e"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </section>

        <section className="h-72 rounded-2xl bg-white p-4 shadow-sm dark:bg-zinc-900">
          <h2 className="mb-2 text-sm font-semibold">Cost (USD) over time</h2>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <XAxis
                dataKey="bucket_start"
                tickFormatter={(v) =>
                  new Date(v as string).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })
                }
                tickMargin={8}
              />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="total_cost_usd"
                stroke="#0ea5e9"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </section>
      </div>
    </div>
  );
}

