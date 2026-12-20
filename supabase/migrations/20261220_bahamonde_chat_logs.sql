-- Optional analytics table for BAHAMONDE AI Stylist Chat demand insights
-- Follows Supabase RLS security best practices (RLS enabled, no public read/write)

create table if not exists public.bahamonde_chat_logs (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  session_id text not null,
  user_message text not null,
  assistant_reply text not null,
  recommended_slugs text[] not null default '{}',
  current_path text
);

-- Enable RLS so anon/authenticated roles cannot read other shoppers' conversations
alter table public.bahamonde_chat_logs enable row level security;

-- Only service_role (used inside the Edge Function) inserts rows;
-- no public SELECT/INSERT/UPDATE/DELETE policies are granted to anon/authenticated.
create index if not exists idx_bahamonde_chat_logs_created_at
  on public.bahamonde_chat_logs (created_at desc);
