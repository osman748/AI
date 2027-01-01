-- Nova Supabase security hardening
-- Client-facing roles receive only the column privileges required by the UI.
-- This migration is intentionally not applied to the live project until tested
-- in a disposable/local Supabase environment and reviewed.

-- Revoke any existing table-level and column-level write grants. PostgreSQL
-- column grants survive a table-level REVOKE, so both are explicitly revoked.
REVOKE INSERT, UPDATE, DELETE ON TABLE public.profiles FROM anon, authenticated, PUBLIC;
REVOKE INSERT (id, display_name, role, account_status, created_at, updated_at),
       UPDATE (id, display_name, role, account_status, created_at, updated_at)
ON TABLE public.profiles FROM anon, authenticated, PUBLIC;

-- Profiles are created by the trusted auth.users trigger. A client may change
-- only display_name; role/account_status remain server-controlled.
GRANT UPDATE (display_name) ON TABLE public.profiles TO authenticated;

REVOKE INSERT, UPDATE, DELETE ON TABLE public.lecturer_applications FROM anon, authenticated, PUBLIC;
REVOKE INSERT (id, user_id, full_name, subject_scope, qualifications_summary,
                teaching_experience, engagement_type, reference_contact,
                status, created_at, updated_at),
       UPDATE (id, user_id, full_name, subject_scope, qualifications_summary,
               teaching_experience, engagement_type, reference_contact,
               status, created_at, updated_at)
ON TABLE public.lecturer_applications FROM anon, authenticated, PUBLIC;

-- Applicants may submit only applicant-controlled fields. The database
-- supplies id, status, and timestamps. Existing SELECT RLS controls visibility.
GRANT INSERT (user_id, full_name, subject_scope, qualifications_summary,
              teaching_experience, engagement_type, reference_contact)
ON TABLE public.lecturer_applications TO authenticated;

COMMENT ON TABLE public.profiles IS
  'Nova user profile. Authenticated clients may update only display_name; role and account_status are server-controlled.';
COMMENT ON TABLE public.lecturer_applications IS
  'Nova lecturer applications. Authenticated clients may submit applicant-controlled fields only; moderation status is server-controlled.';
