# Supabase authorization test plan

Run only in a disposable Supabase test project or local Supabase stack after applying the migration. Do not use production learner accounts for negative tests.

## SQL privilege assertions

Inspect effective privileges for `authenticated`:
- `has_table_privilege('authenticated', 'public.profiles', 'UPDATE')` should be false.
- `has_column_privilege('authenticated', 'public.profiles', 'display_name', 'UPDATE')` should be true.
- `has_column_privilege('authenticated', 'public.profiles', 'role', 'UPDATE')` should be false.
- `has_column_privilege('authenticated', 'public.profiles', 'account_status', 'UPDATE')` should be false.
- `has_table_privilege('authenticated', 'public.lecturer_applications', 'INSERT')` should be false.
- `has_column_privilege('authenticated', 'public.lecturer_applications', 'user_id', 'INSERT')` should be true.
- `has_column_privilege('authenticated', 'public.lecturer_applications', 'status', 'INSERT')` should be false.
- UPDATE and DELETE on lecturer applications should be false.

## RLS behavior assertions

Using two distinct authenticated test users:
1. Each user can SELECT only their own profile.
2. A user can update only their own display_name.
3. Attempts to change role/account_status fail at the SQL privilege layer.
4. A user cannot insert a profile row or delete a profile row.
5. A user can insert a lecturer application only when user_id equals auth.uid().
6. An applicant cannot set a status other than the database default.
7. An applicant cannot update or delete an application.
8. Anonymous access is denied.
9. A trusted server-side administrative path can review applications and update status without exposing a service-role key to the browser.

## API integration assertions

- Invalid, expired, malformed, and revoked tokens are rejected.
- User identity is resolved from the verified token, not request-body or user-metadata claims.
- LEARNER, INSTRUCTOR and ADMIN authorization is enforced server-side.
- Session revocation and password reset invalidate old sessions as designed.
- Existing protected endpoints continue to work for their intended roles.
