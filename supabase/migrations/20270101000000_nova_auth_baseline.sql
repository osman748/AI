-- Nova Auth baseline, reconstructed from the inspected Nova-platform-auth
-- schema. This is for local/disposable testing only; it is not a production
-- deployment or a migration of Nova's existing Prisma/Neon application data.

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  role text not null default 'student'
    check (role in ('student', 'lecturer', 'admin')),
  account_status text not null default 'active'
    check (account_status in ('active', 'suspended', 'closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.lecturer_applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  full_name text not null
    check (char_length(full_name) >= 2 and char_length(full_name) <= 160),
  subject_scope text not null
    check (char_length(subject_scope) >= 2 and char_length(subject_scope) <= 500),
  qualifications_summary text not null
    check (char_length(qualifications_summary) >= 20 and char_length(qualifications_summary) <= 5000),
  teaching_experience text
    check (teaching_experience is null or char_length(teaching_experience) <= 5000),
  engagement_type text not null default 'volunteer'
    check (engagement_type in ('volunteer', 'paid', 'part_time', 'visiting', 'partner_hosted')),
  reference_contact text
    check (reference_contact is null or char_length(reference_contact) <= 320),
  status text not null default 'submitted'
    check (status in ('submitted', 'screening', 'credentials_pending', 'verified', 'demo_pending', 'approved', 'onboarded', 'rejected', 'withdrawn')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.lecturer_applications enable row level security;

create policy profile_select_own
  on public.profiles for select to authenticated
  using ((select auth.uid()) = id);

create policy profile_update_own
  on public.profiles for update to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

create policy lecturer_application_insert_own
  on public.lecturer_applications for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy lecturer_application_select_own
  on public.lecturer_applications for select to authenticated
  using ((select auth.uid()) = user_id);

-- Match the inspected pre-hardening access model. The following migration
-- narrows write access to the applicant-controlled columns.
grant select on public.profiles, public.lecturer_applications to authenticated;
grant update on public.profiles to authenticated;
grant insert on public.lecturer_applications to authenticated;

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create or replace function private.handle_new_nova_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
begin
  insert into public.profiles (id, display_name, role, account_status)
  values (
    new.id,
    nullif(new.raw_user_meta_data ->> 'display_name', ''),
    'student',
    'active'
  )
  on conflict (id) do nothing;
  return new;
end;
$function$;

revoke all on function private.handle_new_nova_user() from public, anon, authenticated;

create trigger on_nova_auth_user_created
  after insert on auth.users
  for each row execute function private.handle_new_nova_user();

comment on table public.profiles is
  'Nova user profile. Role and account status are server-controlled.';
comment on table public.lecturer_applications is
  'Nova lecturer applications. Application status is moderation-controlled.';
