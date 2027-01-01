# Nova Supabase Auth and database integration plan

Status: implementation proposal for review; not deployed.

## Scope and constraints

- Supabase project: `Nova-platform-auth` (`aymfmqurnklgacessxbg`), region `eu-west-2`.
- Keep the existing Render production API and Neon database unchanged during this work.
- Keep the recurring infrastructure budget at $0. Do not upgrade plans, enable paid services, or authorize payments.
- No production data import, deletion, schema replacement, or database URL switch is included in this pull request.
- Supabase currently contains `public.profiles` and `public.lecturer_applications`; both were observed empty during inspection.
- Existing Nova API uses Prisma, a `User` model with text IDs, bcrypt password hashes, custom JWTs, sessionVersion checks, and LEARNER/INSTRUCTOR/ADMIN roles. Existing Prisma history contains 22 SQL migrations plus its migration lock (23 directory entries).

## Security correction

The current `profiles` UPDATE policy checks row ownership but does not restrict which columns a user can change. Since `role` and `account_status` are on that row, row-level security alone is insufficient to protect them.

The current lecturer application INSERT policy checks `auth.uid() = user_id`, but without column-level INSERT grants a caller could potentially supply a moderation `status` value at creation time.

The companion migration narrows SQL privileges:
- Profiles: authenticated clients can update only `display_name`; clients cannot insert/delete profile rows or change `role`/ `account_status`.
- Lecturer applications: authenticated clients can insert only applicant-supplied columns. The database default controls `status`; clients cannot update/delete applications.
- Existing ownership RLS policies remain in place.
- The `private.handle_new_nova_user()` trigger remains the server-side profile creation path. It uses SECURITY DEFINER and an empty search_path, and inserts a fixed `student` role rather than trusting user metadata for authorization.

## Authentication target architecture

Use Supabase Auth as the identity provider for new/converted accounts. Keep Nova's domain authorization and academic data in the Nova application schema. Do not treat user-editable metadata as authorization claims.

A safe compatibility model is required because current Nova User IDs are text while Supabase Auth IDs are UUIDs:
1. Introduce an explicit, unique mapping between Supabase Auth UUID and the existing Nova user ID.
2. Preserve all existing Nova user IDs and foreign-key relationships during the transition.
3. Map roles from a server-controlled source; never accept role from user metadata or client input.
4. Validate Supabase access tokens on the API using the official Supabase JWT/JWKS verification approach appropriate to the project's signing-key configuration.
5. Keep course ownership, instructor assignments, enrolments, submissions, moderation and admin checks enforced server-side.
6. Migrate existing accounts only after choosing and testing a password migration/reset strategy. Existing bcrypt hashes are not assumed to be directly importable into Supabase Auth.
7. Retain session revocation semantics. Define how the existing sessionVersion mechanism maps to Supabase refresh-token/session revocation before removing the current JWT flow.

Do not add a second competing source of truth for authorization. The existing Prisma User role remains authoritative until a reviewed migration explicitly changes that decision.

## Required implementation sequence

1. Apply the privilege-hardening migration in a non-production review/test environment and verify the grants.
2. Add integration tests for:
   - learner can read own profile;
   - learner can update display_name;
   - learner cannot change role or account_status;
   - learner cannot create/delete another user's profile;
   - lecturer applicant can submit only their own application;
   - applicant cannot set status or edit/delete the application;
   - unauthenticated/anon requests are denied;
   - server-side service workflow can perform the approved administrative actions.
3. Implement and test the API auth adapter without switching production traffic.
4. Add the identity mapping migration and backfill only after the account migration strategy is approved.
5. Test sign-up, sign-in, sign-out, refresh, password recovery, email verification, session revocation, role checks, and protected API routes.
6. Prepare a full Neon backup and verify restore before any data transfer.
7. Transfer data with row counts, relationship checks, checksums where practical, and storage object verification.
8. Cut over only after user acceptance, staging verification, and a tested rollback plan.

## Explicitly out of scope

- Applying this migration to the live Supabase project.
- Changing Render environment variables or deployment configuration.
- Changing the production Neon database URL.
- Importing, deleting, or rewriting user/course data.
- Upgrading Supabase or enabling paid resources.
- Merging this pull request or deploying it.

## Review note

The GitHub repository connector can create a branch and pull request, but it cannot run the Codespaces terminal or the repository's full test suite. CI and local/Codespaces validation must be completed before merge. The installed Supabase skills can be used in Codespaces for subsequent implementation and validation.
