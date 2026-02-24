export default function SettingsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        Manage API keys and OpenClaw cron schedules.
      </p>

      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-2xl bg-white p-4 text-sm shadow-sm dark:bg-zinc-900">
          <h2 className="mb-2 text-sm font-semibold">Supabase</h2>
          <p className="text-xs text-zinc-500">
            Set&nbsp;NEXT_PUBLIC_SUPABASE_URL&nbsp;and&nbsp;NEXT_PUBLIC_SUPABASE_ANON_KEY in
            your deployment provider. Service role keys must never be exposed in
            the browser.
          </p>
        </section>

        <section className="rounded-2xl bg-white p-4 text-sm shadow-sm dark:bg-zinc-900">
          <h2 className="mb-2 text-sm font-semibold">Cron jobs</h2>
          <p className="text-xs text-zinc-500">
            Use OpenClaw&apos;s scheduler to hit your Supabase REST endpoints
            on a schedule, or configure external crons to poll this API.
          </p>
        </section>
      </div>
    </div>
  );
}

