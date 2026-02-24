const routes = [
  {
    method: "POST",
    path: "/api/agents/:id/update",
    description: "Update an agent's status, tokens, cost, and last action.",
  },
  {
    method: "POST",
    path: "/api/tasks",
    description: "Create or update a task bound to an agent.",
  },
  {
    method: "POST",
    path: "/api/conversations",
    description: "Log a chat message between agents or with a user.",
  },
  {
    method: "GET",
    path: "/api/agents",
    description: "Fetch all agents for the dashboard overview.",
  },
];

export default function ApiDocsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight">API Docs</h1>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        REST endpoints that OpenClaw should call to keep this dashboard in sync.
      </p>
      <div className="rounded-2xl bg-white p-4 text-xs shadow-sm dark:bg-zinc-900">
        <table className="w-full table-fixed border-collapse">
          <thead className="text-left text-[11px] uppercase tracking-wide text-zinc-500">
            <tr>
              <th className="py-2">Method</th>
              <th>Path</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {routes.map((r) => (
              <tr key={r.path} className="border-t border-zinc-100 dark:border-zinc-800">
                <td className="py-2 font-mono">{r.method}</td>
                <td className="font-mono">{r.path}</td>
                <td>{r.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

