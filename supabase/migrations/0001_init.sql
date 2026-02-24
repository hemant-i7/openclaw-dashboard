-- Plan Mode: Define core tables for agents, tasks, conversations, logs, memories, and metrics.

create table if not exists public.agents (
  id text primary key,
  name text not null,
  status text not null default 'idle',
  model text,
  tokens_used bigint default 0,
  cost_usd numeric(12,4) default 0,
  last_output text,
  last_action text,
  memory_path text,
  inserted_at timestamptz default timezone('utc'::text, now()) not null,
  updated_at timestamptz default timezone('utc'::text, now()) not null
);

create table if not exists public.tasks (
  id uuid default gen_random_uuid() primary key,
  agent_id text references public.agents(id) on delete set null,
  title text not null,
  summary text,
  status text not null default 'pending',
  created_at timestamptz default timezone('utc'::text, now()) not null
);

create table if not exists public.conversations (
  id uuid default gen_random_uuid() primary key,
  conversation_id text,
  agent_id text references public.agents(id) on delete set null,
  role text not null default 'agent',
  message text not null,
  created_at timestamptz default timezone('utc'::text, now()) not null
);

create table if not exists public.agent_logs (
  id uuid default gen_random_uuid() primary key,
  agent_id text references public.agents(id) on delete set null,
  level text default 'info',
  title text,
  description text,
  message text,
  created_at timestamptz default timezone('utc'::text, now()) not null
);

create table if not exists public.agent_memories (
  id uuid default gen_random_uuid() primary key,
  agent_id text unique references public.agents(id) on delete cascade,
  memory_path text not null,
  tokens bigint default 0,
  updated_at timestamptz default timezone('utc'::text, now()) not null
);

create table if not exists public.agent_metrics (
  id uuid default gen_random_uuid() primary key,
  bucket_start timestamptz not null,
  total_tokens bigint not null default 0,
  total_cost_usd numeric(12,4) not null default 0
);

-- Plan Mode: Enable Row Level Security and basic auth policies.

alter table public.agents enable row level security;
alter table public.tasks enable row level security;
alter table public.conversations enable row level security;
alter table public.agent_logs enable row level security;
alter table public.agent_memories enable row level security;
alter table public.agent_metrics enable row level security;

create policy "Allow authenticated full access"
  on public.agents
  for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Allow authenticated full access tasks"
  on public.tasks
  for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Allow authenticated full access conversations"
  on public.conversations
  for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Allow authenticated full access logs"
  on public.agent_logs
  for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Allow authenticated full access memories"
  on public.agent_memories
  for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Allow authenticated full access metrics"
  on public.agent_metrics
  for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

