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

-- Events belong to accounts now. The "device" columns hold the account id.
alter table public.updates add column if not exists owner_name text not null default '' check (char_length(owner_name) <= 30);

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

drop function if exists public.add_update(jsonb, uuid);
create or replace function public.add_update(p jsonb, p_device uuid, p_name text default '')
returns void language plpgsql security definer set search_path = '' as $$
begin
  if (select count(*) from public.updates where device = p_device and created_at > now() - interval '1 hour') >= 5 then
    raise exception 'You have posted a lot. Try again in an hour.';
  end if;
  if (p->>'ends')::date < public.party_day() or (p->>'starts')::date > public.party_day() + 90 then
    raise exception 'Check the date.';
  end if;
  insert into public.updates (title,type,state,area,place,link,starts,ends,start_time,food,entry,note,device,owner_name)
  values (p->>'title', p->>'type', p->>'state', coalesce(p->>'area',''), p->>'place', coalesce(p->>'link',''),
          (p->>'starts')::date, (p->>'ends')::date, coalesce(p->>'start_time',''), p->>'food', p->>'entry',
          coalesce(p->>'note',''), p_device, left(p_name, 30));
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

drop function if exists public.react(uuid, uuid, text);
create or replace function public.react(p_id uuid, p_device uuid, p_kind text, p_name text default '')
returns void language plpgsql security definer set search_path = '' as $$
declare u public.updates;
begin
  if p_kind <> 'go' and not exists (select 1 from public.updates where id = p_id and public.party_day() between starts and ends) then
    raise exception 'This one is not on today.';
  end if;
  delete from public.reactions where update_id = p_id and device = p_device and kind = p_kind;
  if not found then
    insert into public.reactions (update_id, device, kind) values (p_id, p_device, p_kind);
    if p_kind = 'go' and p_name <> '' then
      select * into u from public.updates where id = p_id;
      if found and u.device <> p_device and not exists (
        select 1 from public.notifications where user_id = u.device and ref_kind = 'event' and offer_id = u.id
          and text = p_name || ' is going to ' || u.title and created_at > now() - interval '1 day') then
        insert into public.notifications (user_id, text, offer_id, ref_kind)
        values (u.device, p_name || ' is going to ' || u.title, u.id, 'event');
      end if;
    end if;
  end if;
end $$;

drop function if exists public.add_photo(uuid, uuid, text);
create or replace function public.add_photo(p_id uuid, p_device uuid, p_file text, p_name text default '')
returns void language plpgsql security definer set search_path = '' as $$
declare u public.updates;
begin
  select * into u from public.updates where id = p_id and public.party_day() between starts and ends;
  if not found then
    raise exception 'You can add photos while the event is on.';
  end if;
  if (select count(*) from public.photos where device = p_device and at > now() - interval '1 hour') >= 10 then
    raise exception 'You have posted a lot of photos. Try again in an hour.';
  end if;
  insert into public.photos (update_id, device, file) values (p_id, p_device, p_file);
  if u.device <> p_device and p_name <> '' and not exists (
    select 1 from public.notifications where user_id = u.device and ref_kind = 'event' and offer_id = u.id
      and text = p_name || ' added a photo to ' || u.title and created_at > now() - interval '1 hour') then
    insert into public.notifications (user_id, text, offer_id, ref_kind)
    values (u.device, p_name || ' added a photo to ' || u.title, u.id, 'event');
  end if;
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
  offer_id uuid, -- the post this is about: a food post or an event, see ref_kind
  ref_kind text not null default 'offer', -- 'offer' and 'event' point at a post, 'chat' points at a request (ping)
  read boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.notifications add column if not exists ref_kind text not null default 'offer';
alter table public.notifications drop constraint if exists notifications_ref_kind_check;
alter table public.notifications add constraint notifications_ref_kind_check check (ref_kind in ('offer','event','chat'));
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
  if (p->>'hours')::int not in (1, 3, 6, 12, 24) then raise exception 'Choose how long it will last.'; end if;
  delete from public.offers where expires_at < now() - interval '1 day';
  if (select count(*) from public.offers where owner = p_user and created_at > now() - interval '1 hour') >= 5 then
    raise exception 'You have posted a lot. Try again in an hour.';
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
  if not found then raise exception 'That one has finished.'; end if;
  if o.owner = p_user then raise exception 'This is your own post.'; end if;
  if o.kind = 'need' and char_length(trim(p_place)) < 3 then raise exception 'Add the pickup spot.'; end if;
  if (select count(*) from public.pings where from_user = p_user and created_at > now() - interval '1 hour') >= 20 then
    raise exception 'You have asked a lot. Try again in an hour.';
  end if;
  select * into g from public.pings where offer_id = p_offer and from_user = p_user;
  if found then
    if g.status in ('pending', 'approved') then raise exception 'You already asked for this one.'; end if;
    if g.status = 'declined' then raise exception 'This one did not work out.'; end if;
    update public.pings set status = 'pending', from_name = p_name, message = p_message, created_at = now(),
      place = case when o.kind = 'need' then trim(p_place) else '' end where id = g.id;
  else
    insert into public.pings (offer_id, from_user, from_name, message, place)
    values (p_offer, p_user, p_name, p_message, case when o.kind = 'need' then trim(p_place) else '' end);
  end if;
  insert into public.notifications (user_id, text, offer_id) values (o.owner,
    case when o.kind = 'have' then p_name || ' wants to collect your ' || o.what
         else p_name || ' has ' || o.what || ' for you' end, o.id);
end $$;

create or replace function public.answer_ping(p_ping uuid, p_user uuid, p_approve boolean, p_place text)
returns void language plpgsql security definer set search_path = '' as $$
declare g public.pings; o public.offers; spot text;
begin
  select * into g from public.pings where id = p_ping;
  if not found then raise exception 'That request is gone.'; end if;
  select * into o from public.offers where id = g.offer_id;
  if o.owner <> p_user then raise exception 'Only the person who posted can answer.'; end if;
  if g.status <> 'pending' then raise exception 'You already answered this one.'; end if;
  if o.status <> 'open' then raise exception 'That one has finished.'; end if;
  if p_approve then
    spot := case when o.kind = 'have' then coalesce(nullif(trim(p_place), ''), nullif(trim(o.place), '')) else g.place end;
    if spot is null or char_length(spot) < 3 then raise exception 'Add the pickup spot.'; end if;
    update public.pings set status = 'approved', place = spot where id = g.id;
    insert into public.notifications (user_id, text, offer_id) values (g.from_user,
      case when o.kind = 'have' then o.owner_name || ' approved you for ' || o.what || '. Your pickup spot is ready.'
           else o.owner_name || ' accepted your offer of ' || o.what || '. They will come to your spot.' end, o.id);
  else
    update public.pings set status = 'declined' where id = g.id;
    insert into public.notifications (user_id, text, offer_id) values (g.from_user,
      case when o.kind = 'have' then o.owner_name || ' cannot do ' || o.what || ' this time.'
           else o.owner_name || ' did not take your offer of ' || o.what || '.' end, o.id);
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
  values (o.owner, case when o.kind = 'have' then g.from_name || ' cancelled their request for ' || o.what || '.'
                        else g.from_name || ' withdrew their offer of ' || o.what || '.' end, o.id);
end $$;

create or replace function public.close_offer(p_id uuid, p_user uuid)
returns void language plpgsql security definer set search_path = '' as $$
declare o public.offers;
begin
  select * into o from public.offers where id = p_id and owner = p_user and status = 'open';
  if not found then return; end if;
  update public.offers set status = 'closed' where id = p_id;
  insert into public.notifications (user_id, text, offer_id)
  select g.from_user, o.what || ' is finished.', o.id from public.pings g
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
    select g.from_user, o.what || ' is finished.', o.id from public.pings g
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
    'items', (select coalesce(jsonb_agg(jsonb_build_object('id', n.id, 'text', n.text, 'offer_id', n.offer_id, 'kind', n.ref_kind,
                'read', n.read, 'created_at', n.created_at) order by n.created_at desc), '[]'::jsonb)
              from (select * from public.notifications where user_id = p_user order by created_at desc limit 30) n));
end $$;

create or replace function public.mark_notices_read(p_user uuid)
returns void language sql security definer set search_path = '' as $$
  update public.notifications set read = true where user_id = p_user and not read
$$;

-- ---------------------------------------------------------------------------
-- Chat. Only the person who posted and the one person they approved can use it.
-- ---------------------------------------------------------------------------
alter table public.pings add column if not exists chat_reported boolean not null default false;

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  ping_id uuid not null references public.pings(id) on delete cascade,
  from_user uuid not null,
  from_name text not null check (char_length(from_name) between 1 and 30),
  body text not null check (char_length(body) between 1 and 500),
  created_at timestamptz not null default now()
);
create index if not exists messages_ping on public.messages (ping_id, created_at);
alter table public.messages enable row level security;

create or replace function public.chat_get(p_user uuid, p_ping uuid)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare g public.pings; o public.offers; other text;
begin
  select * into g from public.pings where id = p_ping;
  if not found then raise exception 'That chat is gone.'; end if;
  select * into o from public.offers where id = g.offer_id;
  if p_user not in (o.owner, g.from_user) or g.status <> 'approved' then raise exception 'That chat is not open to you.'; end if;
  other := case when p_user = o.owner then g.from_name else o.owner_name end;
  return jsonb_build_object(
    'what', o.what, 'other', other, 'reported', g.chat_reported,
    'open', o.expires_at > now() - interval '2 hours',
    'messages', (select coalesce(jsonb_agg(jsonb_build_object('id', m.id, 'mine', m.from_user = p_user, 'name', m.from_name,
        'body', m.body, 'created_at', m.created_at) order by m.created_at), '[]'::jsonb)
      from (select * from public.messages where ping_id = p_ping order by created_at desc limit 200) m));
end $$;

create or replace function public.chat_send(p_user uuid, p_ping uuid, p_name text, p_body text)
returns void language plpgsql security definer set search_path = '' as $$
declare g public.pings; o public.offers; other uuid; body text := trim(p_body); who text;
begin
  select * into g from public.pings where id = p_ping;
  if not found then raise exception 'That chat is gone.'; end if;
  select * into o from public.offers where id = g.offer_id;
  if p_user not in (o.owner, g.from_user) or g.status <> 'approved' then raise exception 'That chat is not open to you.'; end if;
  if o.expires_at <= now() - interval '2 hours' then raise exception 'This chat has closed.'; end if;
  if char_length(body) < 1 or char_length(body) > 500 then raise exception 'Write a message of up to 500 letters.'; end if;
  if (select count(*) from public.messages where from_user = p_user and created_at > now() - interval '1 minute') >= 20 then
    raise exception 'Slow down a little.';
  end if;
  if (select count(*) from public.messages where ping_id = p_ping) >= 300 then raise exception 'This chat is full.'; end if;
  insert into public.messages (ping_id, from_user, from_name, body) values (p_ping, p_user, p_name, body);
  other := case when p_user = o.owner then g.from_user else o.owner end;
  who := p_name || ': ' || left(body, 80);
  -- One live notice per chat, so a busy chat does not fill the bell.
  update public.notifications set text = who, created_at = now()
    where user_id = other and ref_kind = 'chat' and offer_id = p_ping and not read;
  if not found then
    insert into public.notifications (user_id, text, offer_id, ref_kind) values (other, who, p_ping, 'chat');
  end if;
end $$;

create or replace function public.chat_report(p_user uuid, p_ping uuid)
returns void language plpgsql security definer set search_path = '' as $$
begin
  update public.pings g set chat_reported = true
    from public.offers o
    where g.id = p_ping and o.id = g.offer_id and p_user in (o.owner, g.from_user);
end $$;

-- Admin only: read one chat that was reported.
create or replace function public.admin_chat(p_ping uuid)
returns jsonb language sql stable security definer set search_path = '' as $$
select jsonb_build_object('messages', (select coalesce(jsonb_agg(jsonb_build_object('id', m.id, 'name', m.from_name,
  'body', m.body, 'created_at', m.created_at) order by m.created_at), '[]'::jsonb)
  from (select * from public.messages where ping_id = p_ping order by created_at desc limit 200) m))
$$;

-- ---------------------------------------------------------------------------
-- Admin, clean-up and account deletion. The admin page shows names, messages and
-- activity. It never shows pickup spots or email addresses.
-- ---------------------------------------------------------------------------
create or replace function public.admin_overview()
returns jsonb language sql stable security definer set search_path = '' as $$
select jsonb_build_object(
  'totals', jsonb_build_object(
    'events', (select count(*) from public.updates),
    'events_live', (select count(*) from public.updates where public.party_day() between starts and ends),
    'offers', (select count(*) from public.offers),
    'offers_open', (select count(*) from public.offers where status = 'open' and expires_at > now()),
    'pings', (select count(*) from public.pings where status <> 'cancelled'),
    'approved', (select count(*) from public.pings where status = 'approved'),
    'photos', (select count(*) from public.photos),
    'people', (select count(*) from (
      select device from public.updates union select owner from public.offers union select from_user from public.pings
      union select device from public.votes union select device from public.reactions union select device from public.photos) x)
  ),
  'connections', (select coalesce(jsonb_agg(jsonb_build_object('id', t.id, 'what', t.what, 'kind', t.kind, 'state', t.state,
      'area', t.area, 'poster', t.owner_name, 'requester', t.from_name, 'status', t.status, 'message', t.message,
      'messages', t.messages, 'created_at', t.created_at) order by t.created_at desc), '[]'::jsonb)
    from (select g.id, o.what, o.kind, o.state, o.area, o.owner_name, g.from_name, g.status, g.message, g.created_at,
            (select count(*) from public.messages m where m.ping_id = g.id) as messages
          from public.pings g join public.offers o on o.id = g.offer_id order by g.created_at desc limit 100) t),
  'reported_chats', (select coalesce(jsonb_agg(jsonb_build_object('id', g.id, 'what', o.what, 'poster', o.owner_name,
      'requester', g.from_name, 'messages', (select count(*) from public.messages m where m.ping_id = g.id)) order by g.created_at desc), '[]'::jsonb)
    from public.pings g join public.offers o on o.id = g.offer_id where g.chat_reported),
  'reported_events', (select coalesce(jsonb_agg(jsonb_build_object('id', t.id, 'title', t.title, 'owner', t.owner_name,
      'state', t.state, 'reports', t.n, 'hidden', t.n >= 3) order by t.n desc), '[]'::jsonb)
    from (select u.id, u.title, u.owner_name, u.state, (select count(*) from public.reports r where r.update_id = u.id) as n
          from public.updates u) t where t.n > 0),
  'reported_offers', (select coalesce(jsonb_agg(jsonb_build_object('id', t.id, 'title', t.what, 'owner', t.owner_name,
      'state', t.state, 'reports', t.n, 'hidden', t.n >= 3) order by t.n desc), '[]'::jsonb)
    from (select o.id, o.what, o.owner_name, o.state, (select count(*) from public.offer_reports r where r.offer_id = o.id) as n
          from public.offers o) t where t.n > 0),
  'reported_photos', (select coalesce(jsonb_agg(jsonb_build_object('id', t.id, 'file', t.file, 'title', t.title,
      'reports', t.n, 'hidden', t.n >= 2) order by t.n desc), '[]'::jsonb)
    from (select p.id, p.file, u.title, (select count(*) from public.photo_reports r where r.photo_id = p.id) as n
          from public.photos p join public.updates u on u.id = p.update_id) t where t.n > 0),
  'events', (select coalesce(jsonb_agg(jsonb_build_object('id', t.id, 'title', t.title, 'owner', t.owner_name, 'state', t.state,
      'area', t.area, 'starts', t.starts, 'ends', t.ends, 'going', t.going, 'photos', t.photos, 'reports', t.reports,
      'created_at', t.created_at) order by t.created_at desc), '[]'::jsonb)
    from (select u.id, u.title, u.owner_name, u.state, u.area, u.starts, u.ends, u.created_at,
            (select count(*) from public.reactions x where x.update_id = u.id and x.kind = 'go') as going,
            (select count(*) from public.photos p where p.update_id = u.id) as photos,
            (select count(*) from public.reports r where r.update_id = u.id) as reports
          from public.updates u order by u.created_at desc limit 50) t),
  'offers', (select coalesce(jsonb_agg(jsonb_build_object('id', t.id, 'kind', t.kind, 'what', t.what, 'owner', t.owner_name,
      'state', t.state, 'area', t.area, 'status', t.status, 'expires_at', t.expires_at, 'pings', t.pings,
      'reports', t.reports, 'created_at', t.created_at) order by t.created_at desc), '[]'::jsonb)
    from (select o.id, o.kind, o.what, o.owner_name, o.state, o.area, o.status, o.expires_at, o.created_at,
            (select count(*) from public.pings g where g.offer_id = o.id and g.status <> 'cancelled') as pings,
            (select count(*) from public.offer_reports r where r.offer_id = o.id) as reports
          from public.offers o order by o.created_at desc limit 50) t),
  'people', (select coalesce(jsonb_agg(jsonb_build_object('name', t.name, 'posts', t.posts, 'requests', t.requests, 'last', t.last)
      order by t.last desc), '[]'::jsonb)
    from (select (array_agg(a.name order by a.at desc))[1] as name,
                 count(*) filter (where a.what = 'post') as posts,
                 count(*) filter (where a.what = 'ping') as requests,
                 max(a.at) as last
          from (select device as id, owner_name as name, created_at as at, 'post' as what from public.updates where owner_name <> ''
                union all select owner, owner_name, created_at, 'post' from public.offers
                union all select from_user, from_name, created_at, 'ping' from public.pings) a
          group by a.id order by max(a.at) desc limit 100) t)
)
$$;

-- Removing something tells the person who posted it.
create or replace function public.admin_remove_update(p_id uuid)
returns setof text language plpgsql security definer set search_path = '' as $$
declare u public.updates;
begin
  select * into u from public.updates where id = p_id;
  if not found then return; end if;
  insert into public.notifications (user_id, text) values (u.device, u.title || ' was removed by the Drop Update team.');
  return query select file from public.photos where update_id = p_id;
  delete from public.updates where id = p_id;
end $$;

create or replace function public.admin_remove_offer(p_id uuid)
returns void language plpgsql security definer set search_path = '' as $$
declare o public.offers;
begin
  select * into o from public.offers where id = p_id;
  if not found then return; end if;
  insert into public.notifications (user_id, text) values (o.owner, o.what || ' was removed by the Drop Update team.');
  delete from public.offers where id = p_id;
end $$;

create or replace function public.admin_remove_photo(p_id uuid)
returns setof text language plpgsql security definer set search_path = '' as $$
begin
  return query select file from public.photos where id = p_id;
  delete from public.photos where id = p_id;
end $$;

create or replace function public.admin_clear_reports(p_kind text, p_id uuid)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if p_kind = 'event' then delete from public.reports where update_id = p_id;
  elsif p_kind = 'offer' then delete from public.offer_reports where offer_id = p_id;
  elsif p_kind = 'photo' then delete from public.photo_reports where photo_id = p_id;
  elsif p_kind = 'chat' then update public.pings set chat_reported = false where id = p_id;
  end if;
end $$;

-- Events are deleted 30 days after they end, with their photos. The app calls this when someone posts.
create or replace function public.purge_old()
returns setof text language plpgsql security definer set search_path = '' as $$
begin
  return query select p.file from public.photos p join public.updates u on u.id = p.update_id where u.ends < public.party_day() - 30;
  delete from public.updates where ends < public.party_day() - 30;
  delete from public.offers where expires_at < now() - interval '1 day';
  delete from public.notifications where created_at < now() - interval '14 days';
end $$;

-- "Delete my account": everything a person made or did, and the picture files to erase.
create or replace function public.erase_user(p_user uuid)
returns setof text language plpgsql security definer set search_path = '' as $$
begin
  return query select file from public.photos
    where device = p_user or update_id in (select id from public.updates where device = p_user);
  delete from public.updates where device = p_user;
  delete from public.photos where device = p_user;
  delete from public.votes where device = p_user;
  delete from public.reactions where device = p_user;
  delete from public.reports where device = p_user;
  delete from public.photo_reports where device = p_user;
  delete from public.offers where owner = p_user;
  delete from public.messages where from_user = p_user;
  delete from public.pings where from_user = p_user;
  delete from public.offer_reports where user_id = p_user;
  delete from public.notifications where user_id = p_user;
end $$;

-- Only the Next.js server (secret key) may call these. Browsers cannot.
do $$
declare f regprocedure;
begin
  for f in select p.oid::regprocedure from pg_proc p join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public' and p.proname in ('party_day','feed','add_update','vote','report','remove_update','react','add_photo','report_photo','remove_photo',
      'food_feed','add_offer','ping_offer','answer_ping','cancel_ping','close_offer','remove_offer','report_offer','notices','mark_notices_read',
      'chat_get','chat_send','chat_report','admin_chat','admin_overview','admin_remove_update','admin_remove_offer','admin_remove_photo','admin_clear_reports','purge_old','erase_user')
  loop
    execute format('revoke all on function %s from public, anon, authenticated', f);
    execute format('grant execute on function %s to service_role', f);
  end loop;
end $$;
