create type public.app_role as enum ('admin', 'user');
create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role app_role not null,
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "own roles readable" on public.user_roles for select to authenticated using (user_id = auth.uid());

create or replace function public.has_role(_user_id uuid, _role app_role)
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.user_roles where user_id = _user_id and role = _role) $$;

create or replace function public.grant_staff_role()
returns trigger language plpgsql security definer set search_path = public
as $$ begin
  if lower(new.email) = 'info@ishemafeministcollective.org' then
    insert into public.user_roles (user_id, role) values (new.id, 'admin') on conflict do nothing;
  end if;
  return new;
end $$;
create trigger on_auth_user_created_staff after insert on auth.users
for each row execute function public.grant_staff_role();

-- content tables
create table public.stories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  category text not null default 'Collective Updates',
  date_label text not null default '',
  art int not null default 0,
  excerpt text not null default '',
  body text not null default '',
  created_at timestamptz not null default now()
);
create table public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  kind text not null default 'Gathering',
  event_date date not null default current_date,
  status text not null default 'upcoming',
  tone text not null default 'coral',
  description text not null default '',
  created_at timestamptz not null default now()
);
create table public.resources (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  type text not null default 'Guides',
  size_label text not null default '',
  tone text not null default 'purple',
  description text not null default '',
  file_url text not null default '',
  created_at timestamptz not null default now()
);
create table public.opportunities (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  type text not null default 'Vacancies',
  deadline text not null default '',
  is_open boolean not null default true,
  details text not null default '',
  link text not null default '',
  created_at timestamptz not null default now()
);
create table public.instagram_posts (
  id uuid primary key default gen_random_uuid(),
  url text not null,
  caption text not null default '',
  created_at timestamptz not null default now()
);

do $$ declare t text; begin
  foreach t in array array['stories','events','resources','opportunities','instagram_posts'] loop
    execute format('grant select on public.%I to anon, authenticated', t);
    execute format('grant insert, update, delete on public.%I to authenticated', t);
    execute format('grant all on public.%I to service_role', t);
    execute format('alter table public.%I enable row level security', t);
    execute format('create policy "public read" on public.%I for select to anon, authenticated using (true)', t);
    execute format('create policy "staff insert" on public.%I for insert to authenticated with check (public.has_role(auth.uid(), ''admin''))', t);
    execute format('create policy "staff update" on public.%I for update to authenticated using (public.has_role(auth.uid(), ''admin''))', t);
    execute format('create policy "staff delete" on public.%I for delete to authenticated using (public.has_role(auth.uid(), ''admin''))', t);
  end loop;
end $$;

create table public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  topic text not null default 'General',
  name text not null default '',
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);
grant insert on public.contact_submissions to anon, authenticated;
grant select, delete on public.contact_submissions to authenticated;
grant all on public.contact_submissions to service_role;
alter table public.contact_submissions enable row level security;
create policy "anyone can send" on public.contact_submissions for insert to anon, authenticated
  with check (char_length(email) between 3 and 255 and char_length(message) between 10 and 2000 and char_length(name) <= 100);
create policy "staff read" on public.contact_submissions for select to authenticated using (public.has_role(auth.uid(), 'admin'));
create policy "staff delete" on public.contact_submissions for delete to authenticated using (public.has_role(auth.uid(), 'admin'));

create table public.login_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  email text not null default '',
  ip text not null default '',
  user_agent text not null default '',
  created_at timestamptz not null default now()
);
grant select, insert on public.login_events to authenticated;
grant all on public.login_events to service_role;
alter table public.login_events enable row level security;
create policy "insert own" on public.login_events for insert to authenticated with check (user_id = auth.uid());
create policy "staff read" on public.login_events for select to authenticated using (public.has_role(auth.uid(), 'admin'));

insert into public.stories (slug, title, category, date_label, art, excerpt) values
('rooted-and-rising','Rooted and rising: notes on building a feminist home','Community Reflections','Oct 2026',0,'What does it mean to build the kind of space we deserve? A reflection on care, joy and staying together.'),
('wisdom-across-generations','Wisdom across generations','Learning','Sep 2026',4,'On mentorship, memory and the stories elders carry for those coming next.'),
('on-visibility-and-safety','On visibility — and on safety','Advocacy','Aug 2026',1,'Being seen is power. Being safe is a right. Holding both at once.'),
('joy-as-resistance','Joy is a practice of resistance','Health and Well-being','Jul 2026',3,'Why rest, dance and celebration belong at the heart of the movement.'),
('gathering-on-the-hills','Gathering on the hills','Collective Updates','Jun 2026',2,'A season of community gatherings across five regions of Rwanda.'),
('learning-circle','What a learning circle teaches','Events','May 2026',4,'Notes from a peer learning session on collective leadership.');
insert into public.events (title, kind, event_date, status, tone) values
('Community Circle','Gathering','2026-12-14','upcoming','coral'),
('Intergenerational Story Night','Learning','2027-01-02','upcoming','purple'),
('Well-being Workshop','Health','2027-01-18','upcoming','blue'),
('Leadership Lab','Capacity','2026-08-21','past','gold'),
('Joy Day','Celebration','2026-06-09','past','orange');
insert into public.resources (title, type, size_label, tone) values
('Collective care toolkit','Toolkits','PDF','coral'),
('Understanding SRHR','Guides','PDF','blue'),
('Annual reflections report','Reports','PDF','purple'),
('Digital safety basics','Learning Materials','PDF','gold'),
('Documenting our stories','Publications','PDF','orange'),
('Mentorship handbook','Guides','PDF','navy');
insert into public.opportunities (title, type, deadline, is_open) values
('Call for community storytellers','Calls for Applications','30 Dec 2026',true),
('Programme coordinator','Vacancies','15 Jan 2027',true),
('Partnership: well-being allies','Partnerships','Rolling',true),
('Small grants for youth-led ideas','Funding Opportunities','01 Sep 2026',false),
('Community announcement','Community Announcements','—',false);