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

-- ---------------------------------------------------------------------------
-- Food sharing. People with an account post free food they have (or want).
-- Others ping them. The owner approves and the pickup spot is shown only to
-- the person they approved. "owner" and "from_user" are Supabase auth user ids.
-- ---------------------------------------------------------------------------
create table if not exists public.offers (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null,
  owner_name text not null check (char_length(owner_name) between 1 and 30),
  kind text not null check (kind in ('have','need')),
  what text not null check (char_length(what) between 2 and 60),
  note text not null default '' check (char_length(note) <= 200),
  state text not null check (state in ('Abia','Adamawa','Akwa Ibom','Anambra','Bauchi','Bayelsa','Benue','Borno','Cross River','Delta','Ebonyi','Edo','Ekiti','Enugu','FCT (Abuja)','Gombe','Imo','Jigawa','Kaduna','Kano','Katsina','Kebbi','Kogi','Kwara','Lagos','Nasarawa','Niger','Ogun','Ondo','Osun','Oyo','Plateau','Rivers','Sokoto','Taraba','Yobe','Zamfara')),
  area text not null check (char_length(area) between 2 and 80),
  place text not null default '' check (char_length(place) <= 300),
  status text not null default 'open' check (status in ('open','closed')),
  created_at timestamptz not null default now(),
  expires_at timestamptz not null
);
create index if not exists offers_open on public.offers (expires_at) where status = 'open';

create table if not exists public.pings (
  id uuid primary key default gen_random_uuid(),
  offer_id uuid not null references public.offers(id) on delete cascade,
  from_user uuid not null,
  from_name text not null check (char_length(from_name) between 1 and 30),
  message text not null default '' check (char_length(message) <= 200),
  place text not null default '' check (char_length(place) <= 300),
  status text not null default 'pending' check (status in ('pending','approved','declined','cancelled')),
  created_at timestamptz not null default now(),
  unique (offer_id, from_user)
);

create table if not exists public.offer_reports (
  offer_id uuid not null references public.offers(id) on delete cascade,
  user_id uuid not null,
  primary key (offer_id, user_id)
);

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  text text not null,
  offer_id uuid,
  read boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists notifications_user on public.notifications (user_id, created_at desc);

alter table public.offers enable row level security;
alter table public.pings enable row level security;
alter table public.offer_reports enable row level security;
alter table public.notifications enable row level security;

-- The pickup spot never leaves the database except to the owner and the person they approved.
create or replace function public.food_feed(p_user uuid)
returns setof jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'id', o.id, 'kind', o.kind, 'what', o.what, 'note', o.note, 'state', o.state, 'area', o.area,
    'owner_name', o.owner_name, 'created_at', o.created_at, 'expires_at', o.expires_at,
    'mine', o.owner = p_user,
    'place', case when o.owner = p_user then o.place else '' end,
    'my_ping', (select jsonb_build_object('id', g.id, 'status', g.status, 'place', g.place)
                from public.pings g where g.offer_id = o.id and g.from_user = p_user and g.status <> 'cancelled'),
    'pings', case when o.owner = p_user then
      (select coalesce(jsonb_agg(jsonb_build_object('id', g.id, 'from_name', g.from_name, 'message', g.message,
                'place', g.place, 'status', g.status, 'created_at', g.created_at) order by g.created_at), '[]'::jsonb)
       from public.pings g where g.offer_id = o.id and g.status <> 'cancelled')
      else '[]'::jsonb end
  )
  from public.offers o
  where o.status = 'open' and o.expires_at > now()
    and (select count(*) from public.offer_reports r where r.offer_id = o.id) < 3
    and not exists (select 1 from public.offer_reports r where r.offer_id = o.id and r.user_id = p_user)
  order by o.created_at desc
  limit 200
$$;

create or replace function public.add_offer(p jsonb, p_user uuid, p_name text)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if (p->>'hours')::int not in (1, 3, 6) then raise exception 'Choose how long it will last.'; end if;
  delete from public.offers where expires_at < now() - interval '1 day';
  if (select count(*) from public.offers where owner = p_user and created_at > now() - interval '1 hour') >= 5 then
    raise exception 'You don post plenty. Try again in one hour.';
  end if;
  if (select count(*) from public.offers where owner = p_user and status = 'open' and expires_at > now()) >= 3 then
    raise exception 'You get 3 posts running. Close one first.';
  end if;
  insert into public.offers (owner, owner_name, kind, what, note, state, area, place, expires_at)
  values (p_user, p_name, p->>'kind', p->>'what', coalesce(p->>'note', ''), p->>'state', p->>'area',
          coalesce(p->>'place', ''), now() + make_interval(hours => (p->>'hours')::int));
end $$;

create or replace function public.ping_offer(p_offer uuid, p_user uuid, p_name text, p_message text, p_place text)
returns void language plpgsql security definer set search_path = '' as $$
declare o public.offers; g public.pings;
begin
  select * into o from public.offers where id = p_offer and status = 'open' and expires_at > now();
  if not found then raise exception 'E don finish.'; end if;
  if o.owner = p_user then raise exception 'This one na your own post.'; end if;
  if o.kind = 'need' and char_length(trim(p_place)) < 3 then raise exception 'Add the pickup spot.'; end if;
  if (select count(*) from public.pings where from_user = p_user and created_at > now() - interval '1 hour') >= 20 then
    raise exception 'You don ping plenty. Try again in one hour.';
  end if;
  select * into g from public.pings where offer_id = p_offer and from_user = p_user;
  if found then
    if g.status in ('pending', 'approved') then raise exception 'You don ping this one already.'; end if;
    if g.status = 'declined' then raise exception 'This one no work out.'; end if;
    update public.pings set status = 'pending', from_name = p_name, message = p_message, created_at = now(),
      place = case when o.kind = 'need' then trim(p_place) else '' end where id = g.id;
  else
    insert into public.pings (offer_id, from_user, from_name, message, place)
    values (p_offer, p_user, p_name, p_message, case when o.kind = 'need' then trim(p_place) else '' end);
  end if;
  insert into public.notifications (user_id, text, offer_id) values (o.owner,
    case when o.kind = 'have' then p_name || ' wan collect your ' || o.what
         else p_name || ' get ' || o.what || ' for you' end, o.id);
end $$;

create or replace function public.answer_ping(p_ping uuid, p_user uuid, p_approve boolean, p_place text)
returns void language plpgsql security definer set search_path = '' as $$
declare g public.pings; o public.offers; spot text;
begin
  select * into g from public.pings where id = p_ping;
  if not found then raise exception 'That ping no dey again.'; end if;
  select * into o from public.offers where id = g.offer_id;
  if o.owner <> p_user then raise exception 'Only the person who posted fit answer.'; end if;
  if g.status <> 'pending' then raise exception 'You don answer this one already.'; end if;
  if o.status <> 'open' then raise exception 'E don finish.'; end if;
  if p_approve then
    spot := case when o.kind = 'have' then coalesce(nullif(trim(p_place), ''), nullif(trim(o.place), '')) else g.place end;
    if spot is null or char_length(spot) < 3 then raise exception 'Add the pickup spot.'; end if;
    update public.pings set status = 'approved', place = spot where id = g.id;
    insert into public.notifications (user_id, text, offer_id) values (g.from_user,
      case when o.kind = 'have' then o.owner_name || ' approve you for ' || o.what || '. Your pickup spot dey ready.'
           else o.owner_name || ' accept your ' || o.what || '.' end, o.id);
  else
    update public.pings set status = 'declined' where id = g.id;
    insert into public.notifications (user_id, text, offer_id) values (g.from_user,
      o.owner_name || ' no fit do ' || o.what || ' this time.', o.id);
  end if;
end $$;

create or replace function public.cancel_ping(p_ping uuid, p_user uuid)
returns void language plpgsql security definer set search_path = '' as $$
declare g public.pings; o public.offers;
begin
  select * into g from public.pings where id = p_ping and from_user = p_user and status in ('pending', 'approved');
  if not found then return; end if;
  update public.pings set status = 'cancelled' where id = g.id;
  select * into o from public.offers where id = g.offer_id;
  insert into public.notifications (user_id, text, offer_id)
  values (o.owner, g.from_name || ' cancel for ' || o.what || '.', o.id);
end $$;

create or replace function public.close_offer(p_id uuid, p_user uuid)
returns void language plpgsql security definer set search_path = '' as $$
declare o public.offers;
begin
  select * into o from public.offers where id = p_id and owner = p_user and status = 'open';
  if not found then return; end if;
  update public.offers set status = 'closed' where id = p_id;
  insert into public.notifications (user_id, text, offer_id)
  select g.from_user, o.what || ' don finish.', o.id from public.pings g
  where g.offer_id = p_id and g.status in ('pending', 'approved');
end $$;

create or replace function public.remove_offer(p_id uuid, p_user uuid)
returns void language plpgsql security definer set search_path = '' as $$
declare o public.offers;
begin
  select * into o from public.offers where id = p_id and owner = p_user;
  if not found then return; end if;
  if o.status = 'open' then
    insert into public.notifications (user_id, text, offer_id)
    select g.from_user, o.what || ' don finish.', o.id from public.pings g
    where g.offer_id = p_id and g.status in ('pending', 'approved');
  end if;
  delete from public.offers where id = p_id;
end $$;

create or replace function public.report_offer(p_id uuid, p_user uuid)
returns void language sql security definer set search_path = '' as $$
  insert into public.offer_reports (offer_id, user_id) select p_id, p_user
  where exists (select 1 from public.offers where id = p_id) on conflict do nothing
$$;

create or replace function public.notices(p_user uuid)
returns jsonb language plpgsql security definer set search_path = '' as $$
begin
  delete from public.notifications where user_id = p_user and created_at < now() - interval '14 days';
  return jsonb_build_object(
    'unread', (select count(*) from public.notifications where user_id = p_user and not read),
    'items', (select coalesce(jsonb_agg(jsonb_build_object('id', n.id, 'text', n.text, 'offer_id', n.offer_id,
                'read', n.read, 'created_at', n.created_at) order by n.created_at desc), '[]'::jsonb)
              from (select * from public.notifications where user_id = p_user order by created_at desc limit 30) n));
end $$;

create or replace function public.mark_notices_read(p_user uuid)
returns void language sql security definer set search_path = '' as $$
  update public.notifications set read = true where user_id = p_user and not read
$$;

-- Only the Next.js server (secret key) may call these. Browsers cannot.
do $$
declare f regprocedure;
begin
  for f in select p.oid::regprocedure from pg_proc p join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public' and p.proname in ('party_day','feed','add_update','vote','report','remove_update','react','add_photo','report_photo','remove_photo',
      'food_feed','add_offer','ping_offer','answer_ping','cancel_ping','close_offer','remove_offer','report_offer','notices','mark_notices_read')
  loop
    execute format('revoke all on function %s from public, anon, authenticated', f);
    execute format('grant execute on function %s to service_role', f);
  end loop;
end $$;
