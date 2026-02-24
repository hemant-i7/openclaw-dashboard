import Link from "next/link";
import { Home, MessageSquare, Users, ListTodo, LineChart, Database, FileText, Settings, Globe2 } from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Home", icon: Home },
  { href: "/content-board", label: "Content Board", icon: FileText },
  { href: "/team", label: "The Team", icon: Users },
  { href: "/conversations", label: "Squad Feed", icon: MessageSquare },
  { href: "/tasks", label: "Tasks", icon: ListTodo },
  { href: "/analytics", label: "Analytics", icon: LineChart },
  { href: "/memory", label: "Memory", icon: Database },
  { href: "/logs", label: "Logs", icon: FileText },
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "/api/docs", label: "API Docs", icon: Globe2 },
];

export function Sidebar() {
  return (
    <aside className="hidden md:flex w-64 flex-col border-r border-zinc-200 bg-[#f7efe2]/90 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-950/80">
      <div className="px-5 pt-6 pb-4">
        <div className="flex items-center gap-2 font-semibold text-lg">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-zinc-900 text-zinc-50 dark:bg-zinc-50 dark:text-zinc-900">
            OC
          </span>
          <span>OpenClaw Dashboard</span>
        </div>
      </div>
      <nav className="flex-1 space-y-1 px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-white hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-zinc-50"
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-zinc-200 px-4 py-4 text-xs text-zinc-500 dark:border-zinc-800">
        <div className="font-medium text-zinc-700 dark:text-zinc-200">Prajwal</div>
        <div>OpenClaw Admin</div>
      </div>
    </aside>
  );
}

