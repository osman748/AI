-- Nova Supabase security hardening
-- Prevent self-service users from escalating their profile role or changing
-- moderation-controlled lecturer application fields.
--
-- Safe to apply to the Nova-platform-auth project after review. This migration
-- does not create/drop application tables or modify existing rows.

-- Profiles: users may read their own row (existing RLS policy) and update
-- only display_name. role and account_status remain server-controlled.
REVOKE INSERT, UPDATE, DELETE ON TABLE public.profiles FROM anon, authenticated;
REVOKE INSERT, UPDATE, DELETE ON TABLE public.profiles FROM PUBLIC;
GRANT UPDATE (display_name) ON TABLE public.profiles TO authenticated;

-- Lecturer applications: authenticated users may submit their own application
-- using the existing INSERT RLS policy, but cannot set moderation status or
-- edit/delete a submitted application. status keeps its database default.
REVOKE INSERT, UPDATE, DELETE ON TABLE public.lecturer_applications FROM anon, authenticated;
REVOKE INSERT, UPDATE, DELETE ON TABLE public.lecturer_applications FROM PUBLIC;
GRANT INSERT (
  user_id,
  full_name,
  subject_scope,
  qualifications_summary,
  teaching_experience,
  engagement_type,
  reference_contact
) ON TABLE public.lecturer_applications TO authenticated;

COMMENT ON TABLE public.profiles IS
  'Nova user profile. Client updates are limited to display_name; role and account_status are server-controlled.';
COMMENT ON TABLE public.lecturer_applications IS
  'Nova lecturer applications. Authenticated users may submit their own application; status and moderation are server-controlled.';
