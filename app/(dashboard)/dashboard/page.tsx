import { AgentsOverview } from "../../components/sections/agents-overview";
import { RecentActivity } from "../../components/sections/recent-activity";

export const dynamic = "force-dynamic";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Welcome back, Prajwal
          </h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Saturday, February 21, 2026
          </p>
        </div>
        <div className="flex gap-2 text-xs text-zinc-500">
          <span className="rounded-full bg-white/70 px-3 py-1 shadow-sm dark:bg-zinc-900/70">
            7 agents · Realtime
          </span>
        </div>
      </header>

      <AgentsOverview />
      <RecentActivity />
    </div>
  );
}

