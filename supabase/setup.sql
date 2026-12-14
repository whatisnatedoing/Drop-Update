-- Drop Update database. Paste all of this into Supabase > SQL Editor and press Run.
-- To delete a fake or bad post later: Table Editor > updates > delete the row.

create table if not exists public.updates (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 3 and 80),
  type text not null check (type in ('Party','Festival','Concert','Wedding','Church / carol','Food fair','Giveaway','Other')),
  state text not null check (state in ('Abia','Adamawa','Akwa Ibom','Anambra','Bauchi','Bayelsa','Benue','Borno','Cross River','Delta','Ebonyi','Edo','Ekiti','Enugu','FCT (Abuja)','Gombe','Imo','Jigawa','Kaduna','Kano','Katsina','Kebbi','Kogi','Kwara','Lagos','Nasarawa','Niger','Ogun','Ondo','Osun','Oyo','Plateau','Rivers','Sokoto','Taraba','Yobe','Zamfara')),
  area text not null default '' check (char_length(area) <= 80),
  place text not null check (char_length(place) between 3 and 300),
  link text not null default '' check (link = '' or (link ~ '^https://' and char_length(link) <= 500)),
  starts date not null,
  ends date not null,
  start_time text not null default '' check (char_length(start_time) <= 5),
  food text not null check (food in ('food','drinks','paid')),
  entry text not null check (entry in ('free','ticket','invite')),
  note text not null default '' check (char_length(note) <= 280),
  device uuid not null,
  created_at timestamptz not null default now(),
  check (ends >= starts and ends - starts <= 31)
);

create table if not exists public.votes (
  update_id uuid not null references public.updates(id) on delete cascade,
  device uuid not null,
  kind text not null check (kind in ('dey','don')),
  at timestamptz not null default now(),
  primary key (update_id, device)
);

create table if not exists public.reports (
  update_id uuid not null references public.updates(id) on delete cascade,
  device uuid not null,
  primary key (update_id, device)
);

create table if not exists public.reactions (
  update_id uuid not null references public.updates(id) on delete cascade,
  device uuid not null,
  kind text not null check (kind in ('go','fire','food','dance','queue')),
  primary key (update_id, device, kind)
);

create table if not exists public.photos (
  id uuid primary key default gen_random_uuid(),
  update_id uuid not null references public.updates(id) on delete cascade,
  device uuid not null,
  file text not null unique check (file ~ '^[0-9a-f-]{36}\.jpg$'),
  at timestamptz not null default now()
);

create table if not exists public.photo_reports (
  photo_id uuid not null references public.photos(id) on delete cascade,
  device uuid not null,
  primary key (photo_id, device)
);

alter table public.reactions enable row level security;
alter table public.photos enable row level security;
alter table public.photo_reports enable row level security;

-- Nobody touches the tables directly. The app only uses the functions below.
alter table public.updates enable row level security;
alter table public.votes enable row level security;
alter table public.reports enable row level security;

-- A party day runs until 5am Nigeria time.
create or replace function public.party_day(t timestamptz default now())
returns date language sql stable set search_path = '' as
$$ select ((t at time zone 'Africa/Lagos') - interval '5 hours')::date $$;

create or replace function public.feed(p_device uuid)
returns setof jsonb language sql stable security definer set search_path = '' as $$
  select (to_jsonb(u) - 'device') || jsonb_build_object(
    'mine', u.device = p_device,
    'dey', (select count(*) from public.votes v where v.update_id = u.id and v.kind = 'dey' and public.party_day(v.at) = public.party_day()),
    'don', (select count(*) from public.votes v where v.update_id = u.id and v.kind = 'don' and public.party_day(v.at) = public.party_day()),
    'my_vote', (select v.kind from public.votes v where v.update_id = u.id and v.device = p_device and public.party_day(v.at) = public.party_day()),
    'r', (select coalesce(jsonb_object_agg(k.kind, k.n), '{}') from (select kind, count(*) as n from public.reactions x where x.update_id = u.id group by kind) k),
    'my_r', (select coalesce(jsonb_agg(x.kind), '[]') from public.reactions x where x.update_id = u.id and x.device = p_device),
    'photos', (select coalesce(jsonb_agg(jsonb_build_object('id', p.id, 'file', p.file, 'mine', p.device = p_device) order by p.at desc), '[]')
      from public.photos p where p.update_id = u.id
        and (select count(*) from public.photo_reports q where q.photo_id = p.id) < 2
        and not exists (select 1 from public.photo_reports q where q.photo_id = p.id and q.device = p_device))
  )
  from public.updates u
  where u.ends >= public.party_day()
    and (select count(*) from public.reports r where r.update_id = u.id) < 3
    and not exists (select 1 from public.reports r where r.update_id = u.id and r.device = p_device)
  order by u.starts, u.created_at desc
  limit 500
$$;

create or replace function public.add_update(p jsonb, p_device uuid)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if (select count(*) from public.updates where device = p_device and created_at > now() - interval '1 hour') >= 5 then
    raise exception 'You don post plenty. Try again in one hour.';
  end if;
  if (p->>'ends')::date < public.party_day() or (p->>'starts')::date > public.party_day() + 90 then
    raise exception 'Check the date.';
  end if;
  insert into public.updates (title,type,state,area,place,link,starts,ends,start_time,food,entry,note,device)
  values (p->>'title', p->>'type', p->>'state', coalesce(p->>'area',''), p->>'place', coalesce(p->>'link',''),
          (p->>'starts')::date, (p->>'ends')::date, coalesce(p->>'start_time',''), p->>'food', p->>'entry',
          coalesce(p->>'note',''), p_device);
end $$;

create or replace function public.vote(p_id uuid, p_device uuid, p_kind text)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not exists (select 1 from public.updates where id = p_id and public.party_day() between starts and ends) then
    raise exception 'This one is not on today.';
  end if;
  insert into public.votes (update_id, device, kind) values (p_id, p_device, p_kind)
  on conflict (update_id, device) do update set kind = excluded.kind, at = now();
end $$;

create or replace function public.report(p_id uuid, p_device uuid)
returns void language sql security definer set search_path = '' as $$
  insert into public.reports (update_id, device) values (p_id, p_device) on conflict do nothing
$$;

drop function if exists public.remove_update(uuid, uuid);
create function public.remove_update(p_id uuid, p_device uuid)
returns setof text language sql security definer set search_path = '' as $$
  with files as (
    select p.file from public.photos p join public.updates u on u.id = p.update_id
    where u.id = p_id and u.device = p_device
  ), gone as (delete from public.updates where id = p_id and device = p_device)
  select file from files
$$;

create or replace function public.react(p_id uuid, p_device uuid, p_kind text)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if p_kind <> 'go' and not exists (select 1 from public.updates where id = p_id and public.party_day() between starts and ends) then
    raise exception 'This one is not on today.';
  end if;
  delete from public.reactions where update_id = p_id and device = p_device and kind = p_kind;
  if not found then
    insert into public.reactions (update_id, device, kind) values (p_id, p_device, p_kind);
  end if;
end $$;

create or replace function public.add_photo(p_id uuid, p_device uuid, p_file text)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not exists (select 1 from public.updates where id = p_id and public.party_day() between starts and ends) then
    raise exception 'You can add photos while the event is on.';
  end if;
  if (select count(*) from public.photos where device = p_device and at > now() - interval '1 hour') >= 10 then
    raise exception 'You don post plenty photos. Try again in one hour.';
  end if;
  insert into public.photos (update_id, device, file) values (p_id, p_device, p_file);
end $$;

create or replace function public.report_photo(p_photo uuid, p_device uuid)
returns void language sql security definer set search_path = '' as $$
  insert into public.photo_reports (photo_id, device) values (p_photo, p_device) on conflict do nothing
$$;

drop function if exists public.remove_photo(uuid, uuid);
create function public.remove_photo(p_photo uuid, p_device uuid)
returns setof text language sql security definer set search_path = '' as $$
  delete from public.photos where id = p_photo and device = p_device returning file
$$;

-- Where the picture files live: small JPEGs only. Only the app's server can add them.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('photos', 'photos', true, 1000000, array['image/jpeg']) on conflict (id) do nothing;
drop policy if exists "decembizzy add photo" on storage.objects;

-- Only the Next.js server (secret key) may call these. Browsers cannot.
do $$
declare f regprocedure;
begin
  for f in select p.oid::regprocedure from pg_proc p join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public' and p.proname in ('party_day','feed','add_update','vote','report','remove_update','react','add_photo','report_photo','remove_photo')
  loop
    execute format('revoke all on function %s from public, anon, authenticated', f);
    execute format('grant execute on function %s to service_role', f);
  end loop;
end $$;
