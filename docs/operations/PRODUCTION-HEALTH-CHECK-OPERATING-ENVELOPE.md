# Production health-check operating envelope

**Status:** operational guidance; no production configuration is changed by this document.

## Why live probes are restricted

The daily uptime-monitor run on 18 December 2026 (GitHub Actions run
[50266349433](https://github.com/osman748/AI/actions/runs/50266349433))
failed after the public-health-check job exhausted three 30-second attempts
against the Render API readiness endpoint. The monitor did not complete its
catalogue and API-contract assessment.

Neon metadata reviewed on 19 December 2026 showed the primary Nova production
branch had transferred 5,503,616,228 bytes in the reported period, above the
5 GB free allowance recorded in the production-readiness issue. Repeated live
checks therefore have a real quota cost and should not be treated as free
merely because GitHub Actions itself is available without an additional charge.

## Operating rules

1. Keep local frontend, backend, curriculum and synthetic-database tests in
   ordinary pull-request CI.
2. Keep live production HTTP probes manual-only. Do not restore a daily or
   push-triggered production probe without a fresh quota and reliability review.
3. Before a manual probe, verify that the request volume is necessary and that
   current provider quota permits it without additional spend.
4. Use the API readiness endpoint as the first and smallest live check. Do not
   automatically retry a slow or sleeping free web service multiple times.
5. If readiness times out, record the failure as inconclusive availability
   evidence. Do not infer database corruption or application data loss.
6. Do not run catalogue/course-detail probes after a readiness timeout.
7. Never print environment variables, connection strings, tokens, learner data
   or private storage URLs in workflow logs.
8. Do not switch the API to another Neon project based only on lower usage.
   Verify the database association and data equivalence through an approved,
   credential-safe procedure first.

## Evidence to record

For each deliberately authorized manual run, record:

- UTC timestamp and workflow run URL;
- which endpoints were checked and the number of requests;
- HTTP outcome and elapsed time, without response bodies containing private data;
- whether the service may have been waking from an idle state;
- the provider quota period and whether the check was within the no-cost limit.

A successful check proves only that the checked endpoint responded at that
time. It does not prove continuous availability or guarantee that the Render
Free service is always on.

## Related work

- [Manual-only uptime probes PR](https://github.com/osman748/AI/pull/199)
- [Opt-in deployed smoke checks PR](https://github.com/osman748/AI/pull/197)
- [Production-readiness and academic-review gates](https://github.com/osman748/AI/issues/178)

No production requests, database operations, secrets, billing settings or
service configuration are changed by this document.
