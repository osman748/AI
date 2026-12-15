# Nova production integrations: distributed limits and error monitoring

Nova already uses Neon PostgreSQL and private S3-compatible object storage, with Render hosting the API and learner application. This change adds two optional integrations without replacing those working services.

## 1. Upstash Redis — shared API rate limits

Purpose:
- Share rate-limit counters across API instances instead of relying only on per-process memory.
- Protect authentication, scholarly search, and support endpoints consistently when the API scales horizontally.
- Cache the public course catalogue and public course-detail responses for 60 seconds to reduce repeated Neon reads and network transfer.
- Use the Redis REST API over HTTPS; no new runtime package or raw TCP connection is required.

Create a Redis database in the Upstash console, preferably in a region close to the Render API / Neon deployment. Configure these Render `nova-api` environment variables:

- `UPSTASH_REDIS_REST_URL` — HTTPS REST endpoint.
- `UPSTASH_REDIS_REST_TOKEN` — standard write token; server-side only.

The application uses one atomic Redis Lua script per limited request. Keys contain a SHA-256 digest of the client IP, not the raw address. Public course list/detail responses use a 60-second Redis cache with hashed path keys; authenticated requests bypass this cache. Cache responses expose `X-Nova-Cache: HIT|MISS`. Cache failure is fail-open to Neon, so Redis improves repeated reads but is not a required dependency. If credentials are absent, Nova keeps the existing local in-memory limiter. If Upstash is temporarily unavailable, the API fails over to that local limiter rather than making all requests unavailable. This preserves availability but means the fallback is not globally shared until Redis recovers.

The free Redis tier currently advertises 250 MB and 500,000 commands per month; check the live vendor pricing page before enabling it at scale. The rate limiter consumes one Redis command per limited request; a public catalogue cache hit consumes one GET command and a miss also writes a SET. Monitor command and bandwidth usage. The free tier's 500,000 commands and 10 GB bandwidth can be exhausted by high traffic; if it is, Nova falls back to Neon and local rate limiting rather than silently upgrading.

## 2. Sentry — API exception monitoring

Purpose:
- Collect server-side 5xx exceptions so production failures can be grouped and investigated.
- Attach only service, environment, HTTP method and route-template tags.
- Exclude request bodies, cookies, authorization headers, query strings, user identity and client IP from the event payload.

Create a Sentry project for the Node API and set these Render `nova-api` environment variables:

- `SENTRY_DSN` — project DSN.
- `SENTRY_ENVIRONMENT` — normally `production`.
- `SENTRY_RELEASE` — optional deployment commit or release identifier.

This initial integration sends minimal exception events through Sentry's envelope endpoint without adding a runtime dependency. It does not yet provide automatic distributed tracing, profiling, frontend session replay, source-map upload or browser-side error capture. Those should be added only after the API monitoring path is confirmed.

The Sentry Developer plan currently lists 5,000 errors and 5 million spans per month with no additional usage beyond the included free volume. Check current vendor terms and disable excess telemetry rather than enabling a paid plan unintentionally.

## Safe activation and verification

1. Create the Upstash Redis database and Sentry project under the intended owner accounts.
2. Add the four required values to Render `nova-api` through the dashboard. Never paste tokens into chat, source control, build logs or the frontend.
3. Redeploy the API after adding the values.
4. Check `GET /api/health/ready`; the feature flags `distributedRateLimitingConfigured`, `sharedCatalogueCacheConfigured` and `errorMonitoringConfigured` should be true.
5. Verify Redis rate limiting with repeated requests from one test client and confirm that the shared threshold returns HTTP 429. Do not test by locking out real learners.
6. Verify a Sentry event only in a controlled staging/test environment, then confirm it appears in the Sentry project. Do not create a public production debug route.
7. Check Render logs and vendor usage dashboards. A configured flag proves only that credentials exist, not that the remote service has accepted and retained telemetry.

## Service boundaries

- Neon remains the system of record for relational learning data.
- Existing private object storage remains the file store; Upstash is not a replacement.
- Render remains the API/web hosting provider.
- Upstash is an auxiliary cache/rate-limit service, not a second database of learner records.
- Sentry is operational telemetry, not an academic review or forensic evidence repository.

## Rollback

Remove `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` to return to the existing local in-memory rate limits. Remove `SENTRY_DSN` to stop sending error events. Neither integration changes the Neon schema or learner data.
