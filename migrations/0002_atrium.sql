create table if not exists profiles (
  user_id text primary key,
  display_name text not null default '',
  role text not null default 'requester',
  created_at timestamptz not null default now()
);

create table if not exists requests (
  id text primary key,
  user_id text not null,
  requester_name text not null,
  category text not null,
  title text not null,
  description text not null,
  building text not null,
  location text not null,
  priority text not null,
  status text not null default 'submitted',
  image_data text,
  suggested_crew text not null,
  assigned_crew text,
  assigned_to text,
  assigned_name text,
  is_sample boolean not null default false,
  rejection_reason text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  resolved_at timestamptz
);

create index if not exists requests_user_idx on requests (user_id);
create index if not exists requests_status_idx on requests (status);

create sequence if not exists request_num_seq start with 1900;

create table if not exists request_updates (
  id serial primary key,
  request_id text not null references requests (id) on delete cascade,
  author_id text not null,
  author_name text not null,
  kind text not null,
  body text not null,
  created_at timestamptz not null default now()
);

create index if not exists request_updates_req_idx on request_updates (request_id, created_at);

create table if not exists feedback (
  request_id text primary key references requests (id) on delete cascade,
  user_id text not null,
  rating integer not null,
  comment text not null default '',
  created_at timestamptz not null default now()
);

insert into requests (
  id, user_id, requester_name, category, title, description, building, location,
  priority, status, suggested_crew, assigned_crew, assigned_name, is_sample,
  rejection_reason, created_at, updated_at, resolved_at
) values
(
  'CSR-1841', 'campus-archive', 'Priya Shah', 'classroom',
  'Projector will not power on',
  'The projector in room 214 stays black. The remote and the wall button do nothing. The 14:00 seminar needs it.',
  'Alder Hall', 'Room 214', 'blocking', 'submitted', 'Facilities', null, null, true,
  null, now() - interval '5 hours', now() - interval '5 hours', null
),
(
  'CSR-1842', 'campus-archive', 'Owen Blake', 'plumbing',
  'Slow leak under the west sink',
  'A steady drip under the west sink in lab B12. The cabinet floor is wet and the class at 09:00 uses that bench.',
  'Birch Science', 'Lab B12', 'soon', 'in_progress', 'Plumbers', 'Plumbers', 'Imani Cole', true,
  null, now() - interval '1 day', now() - interval '20 hours', null
),
(
  'CSR-1843', 'campus-archive', 'Mina Cho', 'internet',
  'Wi-Fi drops every few minutes',
  'On the third floor of Dock Labs the network drops during uploads. Ethernet in the same rooms is fine.',
  'Dock Labs', 'Third floor', 'soon', 'submitted', 'Network', null, null, true,
  null, now() - interval '4 days', now() - interval '4 days', null
),
(
  'CSR-1844', 'campus-archive', 'Elena Voss', 'electrical',
  'Outlet sparks when a kettle is plugged in',
  'The outlet by the desk in room 408 sparked and the breaker for that wall tripped. The kettle is unplugged.',
  'Elm Residence', 'Room 408', 'safety', 'in_progress', 'Electricians', 'Electricians', 'Jonah Adeyemi', true,
  null, now() - interval '8 hours', now() - interval '5 hours', null
),
(
  'CSR-1845', 'campus-archive', 'Hannah Brooks', 'cleaning',
  'Coffee spill by the new books display',
  'A large coffee spill on the stone floor of the main atrium, next to the new books display. Cones are up.',
  'Cedar Library', 'Main atrium', 'routine', 'resolved', 'Custodial', 'Custodial', 'Luis Ortega', true,
  null, now() - interval '3 days', now() - interval '2 days', now() - interval '2 days'
),
(
  'CSR-1846', 'campus-archive', 'Ellen Cho', 'laboratory',
  'Fume hood alarm will not reset',
  'Hood 2 in room 210 shows an airflow alarm. The sash is fully down. The afternoon lab is moved until this is checked.',
  'Birch Science', 'Room 210', 'safety', 'submitted', 'Lab techs', null, null, true,
  null, now() - interval '3 hours', now() - interval '3 hours', null
),
(
  'CSR-1847', 'campus-archive', 'Chris Lang', 'classroom',
  'Loose chair leg in the third row',
  'One chair in room 101 rocks. It is pushed to the side so nobody sits on it.',
  'Founders Quad', 'Room 101', 'routine', 'rejected', 'Facilities', null, null, true,
  'Furniture in this room is already on the Friday replacement list.',
  now() - interval '6 days', now() - interval '6 days', null
),
(
  'CSR-1848', 'campus-archive', 'Rosa Nguyen', 'plumbing',
  'Irrigation line soaking the east path',
  'A drip line in the east bed of the greenhouse is flooding the gravel path. Plants in that bed are fine.',
  'Greenhouse', 'East bed', 'soon', 'in_progress', 'Plumbers', 'Plumbers', 'Imani Cole', true,
  null, now() - interval '1 day', now() - interval '18 hours', null
),
(
  'CSR-1849', 'campus-archive', 'Hannah Brooks', 'internet',
  'Reading room Wi-Fi was too slow for downloads',
  'Students could not download course packs in the reading room. Other floors were normal.',
  'Cedar Library', 'Reading room', 'soon', 'resolved', 'Network', 'Network', 'Network', true,
  null, now() - interval '9 days', now() - interval '8 days', now() - interval '8 days'
)
on conflict (id) do nothing;

insert into request_updates (request_id, author_id, author_name, kind, body, created_at)
select 'CSR-1841', 'campus-archive', 'Priya Shah', 'status', 'Submitted. Waiting for a crew.', now() - interval '5 hours'
where not exists (select 1 from request_updates where request_id = 'CSR-1841');

insert into request_updates (request_id, author_id, author_name, kind, body, created_at)
select 'CSR-1842', 'campus-archive', 'Owen Blake', 'status', 'Submitted. Waiting for a crew.', now() - interval '1 day'
where not exists (select 1 from request_updates where request_id = 'CSR-1842' and kind = 'status' and body like 'Submitted%');

insert into request_updates (request_id, author_id, author_name, kind, body, created_at)
select 'CSR-1842', 'campus-archive', 'Imani Cole', 'status', 'Work started. The trap is loose. A washer is on order.', now() - interval '20 hours'
where not exists (select 1 from request_updates where request_id = 'CSR-1842' and author_name = 'Imani Cole');

insert into request_updates (request_id, author_id, author_name, kind, body, created_at)
select 'CSR-1843', 'campus-archive', 'Mina Cho', 'status', 'Submitted. Waiting for a crew.', now() - interval '4 days'
where not exists (select 1 from request_updates where request_id = 'CSR-1843');

insert into request_updates (request_id, author_id, author_name, kind, body, created_at)
select 'CSR-1844', 'campus-archive', 'Elena Voss', 'status', 'Submitted. Waiting for a crew.', now() - interval '8 hours'
where not exists (select 1 from request_updates where request_id = 'CSR-1844' and author_name = 'Elena Voss');

insert into request_updates (request_id, author_id, author_name, kind, body, created_at)
select 'CSR-1844', 'campus-archive', 'Jonah Adeyemi', 'assignment', 'Assigned to Electricians.', now() - interval '6 hours'
where not exists (select 1 from request_updates where request_id = 'CSR-1844' and kind = 'assignment');

insert into request_updates (request_id, author_id, author_name, kind, body, created_at)
select 'CSR-1844', 'campus-archive', 'Jonah Adeyemi', 'status', 'Outlet isolated. Waiting on a replacement faceplate.', now() - interval '5 hours'
where not exists (select 1 from request_updates where request_id = 'CSR-1844' and kind = 'status' and author_name = 'Jonah Adeyemi');

insert into request_updates (request_id, author_id, author_name, kind, body, created_at)
select 'CSR-1845', 'campus-archive', 'Hannah Brooks', 'status', 'Submitted. Waiting for a crew.', now() - interval '3 days'
where not exists (select 1 from request_updates where request_id = 'CSR-1845' and body like 'Submitted%');

insert into request_updates (request_id, author_id, author_name, kind, body, created_at)
select 'CSR-1845', 'campus-archive', 'Luis Ortega', 'status', 'Floor dried and the display base wiped.', now() - interval '2 days'
where not exists (select 1 from request_updates where request_id = 'CSR-1845' and author_name = 'Luis Ortega');

insert into request_updates (request_id, author_id, author_name, kind, body, created_at)
select 'CSR-1846', 'campus-archive', 'Ellen Cho', 'status', 'Submitted. Waiting for a crew.', now() - interval '3 hours'
where not exists (select 1 from request_updates where request_id = 'CSR-1846');

insert into request_updates (request_id, author_id, author_name, kind, body, created_at)
select 'CSR-1847', 'campus-archive', 'Chris Lang', 'status', 'Submitted. Waiting for a crew.', now() - interval '6 days'
where not exists (select 1 from request_updates where request_id = 'CSR-1847' and body like 'Submitted%');

insert into request_updates (request_id, author_id, author_name, kind, body, created_at)
select 'CSR-1847', 'campus-archive', 'Facilities admin', 'status', 'Rejected. Furniture in this room is already on the Friday replacement list.', now() - interval '6 days'
where not exists (select 1 from request_updates where request_id = 'CSR-1847' and kind = 'status' and body like 'Rejected%');

insert into request_updates (request_id, author_id, author_name, kind, body, created_at)
select 'CSR-1848', 'campus-archive', 'Rosa Nguyen', 'status', 'Submitted. Waiting for a crew.', now() - interval '1 day'
where not exists (select 1 from request_updates where request_id = 'CSR-1848' and author_name = 'Rosa Nguyen');

insert into request_updates (request_id, author_id, author_name, kind, body, created_at)
select 'CSR-1848', 'campus-archive', 'Imani Cole', 'status', 'Valve partly closed. A fitting arrives tomorrow.', now() - interval '18 hours'
where not exists (select 1 from request_updates where request_id = 'CSR-1848' and author_name = 'Imani Cole');

insert into request_updates (request_id, author_id, author_name, kind, body, created_at)
select 'CSR-1849', 'campus-archive', 'Hannah Brooks', 'status', 'Submitted. Waiting for a crew.', now() - interval '9 days'
where not exists (select 1 from request_updates where request_id = 'CSR-1849' and body like 'Submitted%');

insert into request_updates (request_id, author_id, author_name, kind, body, created_at)
select 'CSR-1849', 'campus-archive', 'Network', 'status', 'Access point restarted. Speeds are back to normal outside the lunch rush.', now() - interval '8 days'
where not exists (select 1 from request_updates where request_id = 'CSR-1849' and author_name = 'Network');

insert into feedback (request_id, user_id, rating, comment, created_at)
values
(
  'CSR-1845', 'campus-archive', 5,
  'The atrium was dry within the hour. Thank you.',
  now() - interval '2 days'
),
(
  'CSR-1849', 'campus-archive', 4,
  'Better after the restart. It is still slow at lunch.',
  now() - interval '8 days'
)
on conflict (request_id) do nothing;
