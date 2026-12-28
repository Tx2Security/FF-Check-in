create table officers (user_id uuid primary key references auth.users on delete cascade, name text not null, admin boolean not null default false);
create table records (kind text, id text, data jsonb not null, primary key (kind,id));
-- One open check-in per person, even if two gates tap at once.
create unique index one_open_visit on records ((data->>'pid')) where kind='log' and data->>'out' is null;

alter table officers enable row level security;
alter table records enable row level security;
create function is_officer() returns boolean language sql security definer set search_path=public as
  'select exists(select 1 from officers where user_id=auth.uid())';
create function is_admin() returns boolean language sql security definer set search_path=public as
  'select exists(select 1 from officers where user_id=auth.uid() and admin)';
create policy "officers read officers" on officers for select using (is_officer());
create policy "officers read" on records for select using (is_officer());
create policy "officers add" on records for insert with check (is_officer());
create policy "officers change" on records for update using (is_officer()) with check (is_officer());
create policy "supervisors delete" on records for delete using (is_admin());
alter publication supabase_realtime add table records;
