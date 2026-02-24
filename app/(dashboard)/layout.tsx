import type { ReactNode } from "react";
import Link from "next/link";
import { Sidebar } from "../components/sidebar";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#fbf4e8] text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
      <div className="flex h-screen max-w-7xl mx-auto">
        <Sidebar />
        <main className="flex-1 overflow-y-auto px-8 py-6">
          {children}
        </main>
      </div>
    </div>
  );
}

