create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'user' check (role in ('user','admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.videos (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  category text,
  playback_url text,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.video_views (
  id bigint generated always as identity primary key,
  video_id uuid references public.videos(id) on delete cascade,
  viewed_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.videos enable row level security;
alter table public.video_views enable row level security;

create policy "Users can read own profile" on public.profiles
for select to authenticated using (auth.uid() = id);

create policy "Published videos are public" on public.videos
for select using (published = true);

create policy "Published videos can be read by everyone" on public.videos
for select to anon, authenticated using (published = true);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles (id, role) values (new.id, 'user');
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();
