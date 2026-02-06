-- Worry Window core schema
-- Run this in Supabase SQL editor

create table if not exists public.worries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  text text not null,
  tags text[] null,
  status text not null default 'open',
  created_at timestamptz not null default now()
);

create index if not exists worries_user_id_created_at_idx
  on public.worries (user_id, created_at desc);

create table if not exists public.window_settings (
  user_id uuid primary key references auth.users(id) on delete cascade,
  window_start_time time not null,
  timezone text not null default 'UTC',
  updated_at timestamptz not null default now()
);

create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger window_settings_set_updated_at
before update on public.window_settings
for each row execute function public.set_updated_at();

alter table public.worries enable row level security;
alter table public.window_settings enable row level security;

-- Worries policies
create policy "Users can read their worries"
  on public.worries for select
  using (auth.uid() = user_id);

create policy "Users can insert their worries"
  on public.worries for insert
  with check (auth.uid() = user_id);

create policy "Users can update their worries"
  on public.worries for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete their worries"
  on public.worries for delete
  using (auth.uid() = user_id);

-- Window settings policies
create policy "Users can read their window settings"
  on public.window_settings for select
  using (auth.uid() = user_id);

create policy "Users can insert their window settings"
  on public.window_settings for insert
  with check (auth.uid() = user_id);

create policy "Users can update their window settings"
  on public.window_settings for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete their window settings"
  on public.window_settings for delete
  using (auth.uid() = user_id);
