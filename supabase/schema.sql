-- Woju Mods Gallery: Supabase schema
create extension if not exists pgcrypto;

create table if not exists public.mods (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  character_name text not null,
  description text not null default '',
  thumbnail_url text,
  youtube_url text not null,
  published_at timestamptz not null default now(),
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.mod_likes (
  mod_id uuid not null references public.mods(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (mod_id, user_id)
);

create table if not exists public.mod_download_clicks (
  mod_id uuid not null references public.mods(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  clicked_at timestamptz not null default now(),
  primary key (mod_id, user_id)
);

alter table public.mods enable row level security;
alter table public.mod_likes enable row level security;
alter table public.mod_download_clicks enable row level security;

create policy "Published mods are public" on public.mods
for select using (is_published = true);
create policy "Like counts are public" on public.mod_likes
for select using (true);
create policy "Users can add own likes" on public.mod_likes
for insert to authenticated with check (auth.uid() = user_id);
create policy "Users can remove own likes" on public.mod_likes
for delete to authenticated using (auth.uid() = user_id);
create policy "Download totals are public" on public.mod_download_clicks
for select using (true);

create or replace function public.record_mod_download(p_mod_id uuid)
returns boolean
language plpgsql
security invoker
set search_path = ''
as $$
declare inserted_count integer;
begin
  if auth.uid() is null then
    raise exception 'Authentication required';
  end if;
  insert into public.mod_download_clicks(mod_id, user_id)
  values (p_mod_id, auth.uid())
  on conflict (mod_id, user_id) do nothing;
  get diagnostics inserted_count = row_count;
  return inserted_count = 1;
end;
$$;
grant execute on function public.record_mod_download(uuid) to authenticated;

create or replace view public.mod_gallery_stats as
select
  m.id as mod_id,
  count(distinct l.user_id)::integer as like_count,
  count(distinct d.user_id)::integer as download_click_count,
  count(distinct l.user_id) filter (where l.created_at >= now() - interval '7 days')::integer as weekly_likes,
  count(distinct l.user_id) filter (where l.created_at >= date_trunc('month', now()))::integer as monthly_likes
from public.mods m
left join public.mod_likes l on l.mod_id = m.id
left join public.mod_download_clicks d on d.mod_id = m.id
where m.is_published = true
group by m.id;

grant select on public.mod_gallery_stats to anon, authenticated;
