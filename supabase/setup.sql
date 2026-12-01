create table if not exists public.admins(user_id uuid primary key references auth.users(id) on delete cascade);
create table if not exists public.site_content(id integer primary key check(id=1), content jsonb not null);
alter table public.admins enable row level security;
alter table public.site_content enable row level security;
create policy "read own admin membership" on public.admins for select to authenticated using (user_id=auth.uid());
create policy "public content read" on public.site_content for select to anon,authenticated using (true);
create policy "admin insert" on public.site_content for insert to authenticated with check (exists(select 1 from public.admins where user_id=auth.uid()));
create policy "admin update" on public.site_content for update to authenticated using (exists(select 1 from public.admins where user_id=auth.uid())) with check (exists(select 1 from public.admins where user_id=auth.uid()));
grant select on public.admins to authenticated;
grant select on public.site_content to anon,authenticated;
grant insert,update on public.site_content to authenticated;
-- Create a user in Authentication > Users, then run with that user's UUID:
-- insert into public.admins(user_id) values ('YOUR-USER-UUID');
