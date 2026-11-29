# Year 5 Classroom Workbook

**Curriculum:** Professional Enterprise Development & Cloud-Native Architectures  
**Format:** 20 guided sessions across four instructional units.

## Teaching approach and prerequisites
This workbook expands the supplied Year 5 curriculum areas into classroom sessions without replacing the source scope. Learners should already understand object-oriented programming, data structures, databases, HTTP fundamentals, Git and basic command-line use. Each session includes objectives, a worked concept, a guided practical, an independent extension and an exit ticket. Build one evolving application rather than unrelated toy examples wherever practical.

## Learning outcomes
- Design maintainable backend services using Spring Boot, FastAPI and NestJS.
- Build responsive React interfaces and Next.js applications with sound server/client boundaries.
- Design REST/gRPC contracts and implement OAuth 2.0/JWT-based access controls.
- Apply Redis caching and relational transaction semantics.
- Package and deploy services using Docker, Kubernetes, Terraform and GitOps practices.
- Build Kafka producer/consumer workflows and explain delivery and consistency trade-offs.

## Unit 1 — Backend engineering and service foundations

### Day 1: Service architecture and HTTP

**Learning objectives:** Design a service boundary and map request/response flow.

**Worked example:** A request passes through routing, validation, business logic, persistence and response mapping.

**Guided practical:** Create a small REST service with health and version endpoints; document routes and status codes.

**Independent assignment:** Extend the practical with at least three edge cases. Submit source code, tests, a short design note and any operational assumptions.

**Exit ticket:** Which layer owns this responsibility, and why?

### Day 2: Spring Boot backend

**Learning objectives:** Explain dependency injection, controllers, services and repositories.

**Worked example:** A controller delegates business rules to a service rather than embedding them in HTTP handlers.

**Guided practical:** Build a Spring Boot CRUD API with validation and structured error responses.

**Independent assignment:** Extend the practical with at least three edge cases. Submit source code, tests, a short design note and any operational assumptions.

**Exit ticket:** What failure mode could invalidate this design?

### Day 3: FastAPI backend

**Learning objectives:** Use Python type hints, Pydantic schemas, dependency injection and async endpoints.

**Worked example:** A DTO separates an external request contract from internal persistence models.

**Guided practical:** Build a FastAPI service with request schemas, response models and automated API tests.

**Independent assignment:** Extend the practical with at least three edge cases. Submit source code, tests, a short design note and any operational assumptions.

**Exit ticket:** How would you test this behavior without relying on a manual demonstration?

### Day 4: NestJS and TypeScript backend

**Learning objectives:** Explain modules, providers, controllers, guards and pipes.

**Worked example:** A transaction groups related writes so partial failure can be rolled back.

**Guided practical:** Implement a NestJS endpoint with DTO validation and a service layer.

**Independent assignment:** Extend the practical with at least three edge cases. Submit source code, tests, a short design note and any operational assumptions.

**Exit ticket:** Which layer owns this responsibility, and why?

### Day 5: Data persistence and transactions

**Learning objectives:** Compare relational persistence, transaction boundaries and rollback behavior.

**Worked example:** A cache key and TTL define how long a derived response may be reused.

**Guided practical:** Connect one service to PostgreSQL; implement transactional create/update operations and test rollback.

**Independent assignment:** Extend the practical with at least three edge cases. Submit source code, tests, a short design note and any operational assumptions.

**Exit ticket:** What failure mode could invalidate this design?

## Unit 2 — Frontend engineering: React and Next.js

### Day 6: React component model and state

**Learning objectives:** Explain components, props, state, rendering and event handling.

**Worked example:** A request passes through routing, validation, business logic, persistence and response mapping.

**Guided practical:** Build an accessible data-entry interface with reusable components and controlled inputs.

**Independent assignment:** Extend the practical with at least three edge cases. Submit source code, tests, a short design note and any operational assumptions.

**Exit ticket:** How would you test this behavior without relying on a manual demonstration?

### Day 7: React data flow and async UI

**Learning objectives:** Manage loading, error, empty and success states; avoid stale requests.

**Worked example:** A controller delegates business rules to a service rather than embedding them in HTTP handlers.

**Guided practical:** Consume a backend API and implement robust loading/error/retry behavior.

**Independent assignment:** Extend the practical with at least three edge cases. Submit source code, tests, a short design note and any operational assumptions.

**Exit ticket:** Which layer owns this responsibility, and why?

### Day 8: Next.js routing and rendering

**Learning objectives:** Compare server and client components, routing and rendering strategies.

**Worked example:** A DTO separates an external request contract from internal persistence models.

**Guided practical:** Build a multi-route Next.js app and justify which components run on the server or client.

**Independent assignment:** Extend the practical with at least three edge cases. Submit source code, tests, a short design note and any operational assumptions.

**Exit ticket:** What failure mode could invalidate this design?

### Day 9: Next.js data access and forms

**Learning objectives:** Handle server-side data access, form validation and mutations safely.

**Worked example:** A transaction groups related writes so partial failure can be rolled back.

**Guided practical:** Implement a validated form with server-side mutation and clear user feedback.

**Independent assignment:** Extend the practical with at least three edge cases. Submit source code, tests, a short design note and any operational assumptions.

**Exit ticket:** How would you test this behavior without relying on a manual demonstration?

### Day 10: Responsive systems and accessibility

**Learning objectives:** Apply responsive layout, semantic HTML, keyboard access and contrast checks.

**Worked example:** A cache key and TTL define how long a derived response may be reused.

**Guided practical:** Audit and improve a multi-page interface using keyboard-only navigation and responsive breakpoints.

**Independent assignment:** Extend the practical with at least three edge cases. Submit source code, tests, a short design note and any operational assumptions.

**Exit ticket:** Which layer owns this responsibility, and why?

## Unit 3 — API security and performance

### Day 11: REST and gRPC gateways

**Learning objectives:** Compare REST resource contracts with gRPC service/protobuf contracts.

**Worked example:** A request passes through routing, validation, business logic, persistence and response mapping.

**Guided practical:** Define an API contract and implement or prototype equivalent REST and gRPC operations.

**Independent assignment:** Extend the practical with at least three edge cases. Submit source code, tests, a short design note and any operational assumptions.

**Exit ticket:** What failure mode could invalidate this design?

### Day 12: OAuth 2.0, JWT and identity

**Learning objectives:** Distinguish authentication, authorization, token claims, expiry and scopes.

**Worked example:** A controller delegates business rules to a service rather than embedding them in HTTP handlers.

**Guided practical:** Secure an API route with a documented identity flow; test missing, expired and insufficient-scope tokens.

**Independent assignment:** Extend the practical with at least three edge cases. Submit source code, tests, a short design note and any operational assumptions.

**Exit ticket:** How would you test this behavior without relying on a manual demonstration?

### Day 13: Caching with Redis

**Learning objectives:** Explain cache-aside, TTL, invalidation and stale-data risks.

**Worked example:** A DTO separates an external request contract from internal persistence models.

**Guided practical:** Add Redis caching to a read-heavy endpoint; measure hit/miss behavior and test invalidation.

**Independent assignment:** Extend the practical with at least three edge cases. Submit source code, tests, a short design note and any operational assumptions.

**Exit ticket:** Which layer owns this responsibility, and why?

### Day 14: Reliability, observability and testing

**Learning objectives:** Use structured logs, metrics, traces, health checks and integration tests.

**Worked example:** A transaction groups related writes so partial failure can be rolled back.

**Guided practical:** Instrument a service and create tests for dependency failure, timeouts and degraded responses.

**Independent assignment:** Extend the practical with at least three edge cases. Submit source code, tests, a short design note and any operational assumptions.

**Exit ticket:** What failure mode could invalidate this design?

### Day 15: End-to-end application integration

**Learning objectives:** Connect UI, APIs, identity and persistence across a realistic user journey.

**Worked example:** A cache key and TTL define how long a derived response may be reused.

**Guided practical:** Deliver a full-stack application slice with documented contracts and end-to-end tests.

**Independent assignment:** Extend the practical with at least three edge cases. Submit source code, tests, a short design note and any operational assumptions.

**Exit ticket:** How would you test this behavior without relying on a manual demonstration?

## Unit 4 — Cloud-native delivery and event streaming

### Day 16: Docker images and container design

**Learning objectives:** Explain images, layers, multi-stage builds, ports, volumes and non-root execution.

**Worked example:** A request passes through routing, validation, business logic, persistence and response mapping.

**Guided practical:** Containerize the application; use a multi-stage build and inspect image size and runtime configuration.

**Independent assignment:** Extend the practical with at least three edge cases. Submit source code, tests, a short design note and any operational assumptions.

**Exit ticket:** Which layer owns this responsibility, and why?

### Day 17: Kubernetes workloads and services

**Learning objectives:** Explain pods, deployments, services, config maps, secrets and probes.

**Worked example:** A controller delegates business rules to a service rather than embedding them in HTTP handlers.

**Guided practical:** Deploy the application to a local Kubernetes cluster and verify rollout, health and service discovery.

**Independent assignment:** Extend the practical with at least three edge cases. Submit source code, tests, a short design note and any operational assumptions.

**Exit ticket:** What failure mode could invalidate this design?

### Day 18: Kubernetes scaling and resilience

**Learning objectives:** Use resource requests/limits, autoscaling concepts, rolling updates and disruption handling.

**Worked example:** A DTO separates an external request contract from internal persistence models.

**Guided practical:** Configure probes and resource budgets; simulate a failed pod and observe recovery.

**Independent assignment:** Extend the practical with at least three edge cases. Submit source code, tests, a short design note and any operational assumptions.

**Exit ticket:** How would you test this behavior without relying on a manual demonstration?

### Day 19: Terraform and GitOps delivery

**Learning objectives:** Explain declarative infrastructure, state, plans, drift and reconciled deployment.

**Worked example:** A transaction groups related writes so partial failure can be rolled back.

**Guided practical:** Write a small Terraform configuration and a GitOps-style deployment manifest; review plan/diff before applying.

**Independent assignment:** Extend the practical with at least three edge cases. Submit source code, tests, a short design note and any operational assumptions.

**Exit ticket:** Which layer owns this responsibility, and why?

### Day 20: Kafka streams and enterprise capstone

**Learning objectives:** Explain topics, partitions, offsets, consumer groups, delivery semantics and idempotency.

**Worked example:** A cache key and TTL define how long a derived response may be reused.

**Guided practical:** Build a producer/consumer workflow and deliver an integrated cloud-native application with tests, architecture diagram and operations runbook.

**Independent assignment:** Extend the practical with at least three edge cases. Submit source code, tests, a short design note and any operational assumptions.

**Exit ticket:** What failure mode could invalidate this design?

## Assessment plan

| Component | Weight | Evidence |
|---|---:|---|
| Backend service and data layer | 20% | API contract, validation, transaction behavior and tests |
| Frontend and Next.js application | 20% | Responsive UI, accessibility and correct server/client boundaries |
| Security and performance | 20% | Identity flow, authorization tests, cache behavior and observability |
| Cloud-native deployment | 20% | Docker image, Kubernetes manifests, infrastructure plan and recovery evidence |
| Kafka integration and capstone | 20% | Event workflow, idempotency, end-to-end tests, runbook and defence |

## Capstone specification

Build a modest but production-minded application: a React/Next.js user interface, a backend service, PostgreSQL persistence, authenticated/authorized routes, a Redis cache where justified, Docker packaging, Kubernetes deployment manifests and a Kafka event flow. Include a clear architecture diagram, API contracts, threat assumptions, test suite, deployment instructions and operations runbook. Avoid adding infrastructure that the workload does not need.

## Capstone rubric

- Functional correctness and data integrity: 25%
- Architecture, API contracts and maintainability: 20%
- Security and privacy controls: 20%
- Deployment, observability and resilience: 20%
- Testing, documentation and technical defence: 15%

## Engineering safeguards

Never commit secrets, private keys, production credentials or real personal data. Use environment variables and a secrets manager; do not put secrets in frontend bundles or public container layers. Validate authorization on the server, not only in the UI. Treat JWTs as credentials and define expiry/rotation behavior. Apply database migrations deliberately and test rollback assumptions. Review Terraform plans and Kubernetes manifests before applying them. Set resource requests/limits and health probes. For Kafka consumers, design for retries, duplicates and idempotent effects; do not promise exactly-once business outcomes without explaining the system boundary.

## Open learning references

- [Spring Boot reference documentation](https://docs.spring.io/spring-boot/reference/)
- [FastAPI documentation](https://fastapi.tiangolo.com/)
- [NestJS documentation](https://docs.nestjs.com/)
- [React documentation](https://react.dev/learn)
- [Next.js documentation](https://nextjs.org/docs)
- [MDN HTTP overview](https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview)
- [OAuth 2.0 Security Best Current Practice — RFC 9700](https://www.rfc-editor.org/rfc/rfc9700)
- [Redis documentation](https://redis.io/docs/latest/)
- [Docker Get Started](https://docs.docker.com/get-started/)
- [Kubernetes concepts](https://kubernetes.io/docs/concepts/)
- [Terraform tutorials](https://developer.hashicorp.com/terraform/tutorials)
- [Apache Kafka documentation](https://kafka.apache.org/documentation/)

These official references are freely readable; service hosting, managed cloud infrastructure, certification and some commercial features may incur costs. Use local development environments where possible and clearly identify any paid cloud dependency.
