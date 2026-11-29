# Year 5 — Professional Enterprise Development & Cloud-Native Architectures

**20-day guided sequence.** This is an instructional expansion aligned with the supplied curriculum scope. It does not replace the source PDF or imply every cloud/tool feature is free.

## Day 1: REST design and HTTP semantics

**Lesson:** Resources, methods, status codes, idempotency, content negotiation and error models.

**Practical and evidence:** Design a versioned REST API contract for a course service.

**Check:** Explain the design choice, identify one failure mode and state how you tested it.

## Day 2: API implementation with Spring Boot

**Lesson:** Controllers, dependency injection, validation, service and repository layers.

**Practical and evidence:** Build CRUD endpoints and automated controller tests.

**Check:** Explain the design choice, identify one failure mode and state how you tested it.

## Day 3: API implementation with FastAPI

**Lesson:** Pydantic models, dependency injection, async endpoints and OpenAPI generation.

**Practical and evidence:** Build validated CRUD endpoints and inspect generated OpenAPI.

**Check:** Explain the design choice, identify one failure mode and state how you tested it.

## Day 4: API implementation with NestJS

**Lesson:** Modules, controllers, providers, dependency injection and DTO validation.

**Practical and evidence:** Create a small NestJS module and e2e test.

**Check:** Explain the design choice, identify one failure mode and state how you tested it.

## Day 5: Authentication and OAuth 2.0

**Lesson:** Principals, scopes, authorization code flow, PKCE and token lifetimes; never store plaintext secrets.

**Practical and evidence:** Draw a secure OAuth flow and identify trust boundaries.

**Check:** Explain the design choice, identify one failure mode and state how you tested it.

## Day 6: JWT and session security

**Lesson:** Claims, signatures, expiry, issuer/audience checks, refresh and revocation trade-offs.

**Practical and evidence:** Validate tokens safely in a local test; do not invent cryptographic algorithms.

**Check:** Explain the design choice, identify one failure mode and state how you tested it.

## Day 7: Relational transactions and rollback

**Lesson:** ACID, transaction boundaries, isolation and failure handling.

**Practical and evidence:** Implement a transfer operation with rollback tests.

**Check:** Explain the design choice, identify one failure mode and state how you tested it.

## Day 8: Redis caching

**Lesson:** Cache-aside, TTL, invalidation, stampede prevention and consistency trade-offs.

**Practical and evidence:** Add a cache layer and measure hit/miss behavior locally.

**Check:** Explain the design choice, identify one failure mode and state how you tested it.

## Day 9: gRPC and service contracts

**Lesson:** Protobuf schemas, unary/streaming RPC, deadlines and error propagation.

**Practical and evidence:** Define a protobuf service and call it from a client.

**Check:** Explain the design choice, identify one failure mode and state how you tested it.

## Day 10: API gateway and resilience

**Lesson:** Routing, rate limiting, retries, circuit breakers, timeouts and observability.

**Practical and evidence:** Design gateway policy and test a failing downstream service.

**Check:** Explain the design choice, identify one failure mode and state how you tested it.

## Day 11: React component architecture

**Lesson:** Components, props, state, rendering and composition.

**Practical and evidence:** Build accessible reusable components for a dashboard.

**Check:** Explain the design choice, identify one failure mode and state how you tested it.

## Day 12: Async data and UI states

**Lesson:** Promises, loading/error/empty states, cancellation and stale response handling.

**Practical and evidence:** Implement a data-fetch component with explicit states.

**Check:** Explain the design choice, identify one failure mode and state how you tested it.

## Day 13: Next.js rendering models

**Lesson:** Server/client components, routing, data fetching and cache boundaries.

**Practical and evidence:** Build a small server-rendered page with one client interaction.

**Check:** Explain the design choice, identify one failure mode and state how you tested it.

## Day 14: Responsive design and WCAG

**Lesson:** Semantic HTML, keyboard access, contrast, focus order and responsive layouts.

**Practical and evidence:** Audit one page with keyboard and accessibility checks.

**Check:** Explain the design choice, identify one failure mode and state how you tested it.

## Day 15: Testing full-stack applications

**Lesson:** Unit, integration, API contract and end-to-end testing.

**Practical and evidence:** Create a test pyramid for the sample application.

**Check:** Explain the design choice, identify one failure mode and state how you tested it.

## Day 16: Docker containers

**Lesson:** Images, layers, containers, volumes, networks and multi-stage builds.

**Practical and evidence:** Containerize the API and database for local development.

**Check:** Explain the design choice, identify one failure mode and state how you tested it.

## Day 17: Kubernetes fundamentals

**Lesson:** Pods, deployments, services, config/secrets and health probes.

**Practical and evidence:** Deploy the container locally using kind or minikube if available.

**Check:** Explain the design choice, identify one failure mode and state how you tested it.

## Day 18: Terraform and infrastructure as code

**Lesson:** Providers, resources, state, plan/apply, modules and secret handling.

**Practical and evidence:** Write a local-safe configuration and inspect plan; no cloud apply without budget approval.

**Check:** Explain the design choice, identify one failure mode and state how you tested it.

## Day 19: Kafka event streams

**Lesson:** Topics, partitions, consumer groups, offsets, delivery semantics and idempotency.

**Practical and evidence:** Model an event-driven order pipeline and test duplicate handling.

**Check:** Explain the design choice, identify one failure mode and state how you tested it.

## Day 20: GitOps integration capstone

**Lesson:** Versioned manifests, CI checks, deployment promotion, rollback and operational documentation.

**Practical and evidence:** Submit a working local stack, API docs, tests, threat model and deployment runbook.

**Check:** Explain the design choice, identify one failure mode and state how you tested it.


## Final assessment
Submit source, tests, architecture/API diagrams, setup instructions, security notes, cost assumptions and an oral defense. Never deploy paid cloud resources without explicit budget approval.