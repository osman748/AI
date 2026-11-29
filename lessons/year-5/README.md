# Year 5 — Professional Enterprise Development & Cloud-Native Architectures

**20-day guided sequence.** This is an instructional expansion aligned with the supplied curriculum scope. It does not replace the source PDF or imply every cloud/tool feature is free.

## Day 1: REST resource design and HTTP semantics

**Study time:** 100–130 minutes  
**Prerequisites:** HTTP request/response basics, JSON, client-server architecture and database fundamentals.  
**Tools:** HTTP client such as curl or Bruno, OpenAPI editor and a local mock server.

### Learning outcomes
1. Model an API around resources and stable identifiers.
2. Choose HTTP methods according to their semantics.
3. Distinguish safe and idempotent operations.
4. Select status codes and error representations deliberately.
5. Specify pagination, filtering, versioning and authentication boundaries in an API contract.

### 1. Resource-oriented design
REST is an architectural style, not a requirement to use a particular URL naming convention. In a resource-oriented HTTP API, a resource has a stable identifier and representations are exchanged through HTTP. Prefer nouns for resource paths and let the method express the operation.

Example resources for a learning platform:
- /courses
- /courses/{courseId}
- /courses/{courseId}/lessons
- /lessons/{lessonId}
- /lessons/{lessonId}/progress

Avoid embedding every business action into an ad hoc endpoint. Some domain actions are naturally commands, but model them consistently and document their semantics.

### 2. HTTP method semantics
- GET retrieves a representation and is safe: it should not request a state change.
- HEAD is like GET but returns no response body.
- POST commonly creates subordinate resources or triggers processing; it is not generally idempotent.
- PUT replaces a resource representation at a known URI and is idempotent by intended effect.
- PATCH applies a partial modification; idempotency depends on the patch operation and design.
- DELETE requests removal and is defined as idempotent in terms of intended server effect, even if repeated responses differ.

Safe means the client does not request a state change. Idempotent means repeating the same request has the same intended effect as making it once. Neither property guarantees that a response body or status code is identical on every repetition.

### 3. Worked example: course enrolment
A request such as POST /courses/{courseId}/enrolments creates an enrolment resource. If the client retries after a network timeout, it may create a duplicate unless the server enforces a uniqueness constraint or supports an idempotency key. A robust design defines the duplicate-enrolment outcome, uses a database uniqueness constraint and returns a documented response.

For an update, PUT /enrolments/{enrolmentId} can replace the enrolment representation. PATCH can update selected fields. Document whether omitted fields are preserved or reset.

### 4. Status codes and error model
Use status codes according to HTTP semantics:
- 200 OK for a successful request with a representation;
- 201 Created when a resource is created, commonly with Location;
- 204 No Content when success has no response body;
- 400 Bad Request for malformed or invalid request syntax/content;
- 401 Unauthorized when authentication is required or invalid;
- 403 Forbidden when the caller is authenticated but not allowed;
- 404 Not Found when the target resource is absent or intentionally concealed;
- 409 Conflict for a state conflict;
- 422 Unprocessable Content for syntactically valid but semantically invalid content where the API adopts that convention;
- 429 Too Many Requests for rate limiting;
- 500/503 for server errors and temporary unavailability.

Use a consistent error schema with a stable error code, human-readable message and optional field-level details. Do not leak stack traces, secrets or internal database errors.

### 5. Pagination and filtering
Unbounded list endpoints can exhaust memory and bandwidth. Define pagination explicitly. Offset pagination is easy to understand but can become unstable or expensive for large changing datasets. Cursor pagination is often more reliable for ordered feeds, but requires a stable sort key and opaque cursor handling.

Specify maximum page size, sort order, filters, empty results and how invalid cursors are handled. Never trust arbitrary SQL fragments from query parameters.

### 6. Guided contract lab
Design a course API with:
- list courses;
- retrieve one course;
- create a course for authorised instructors;
- enrol a learner;
- retrieve paginated lessons;
- record lesson study progress.

For each endpoint document method, path, authentication, role permission, request schema, response schema, status codes, idempotency, pagination and error cases. Include one OpenAPI 3.1 document and validate it with an OpenAPI tool.

### 7. Independent practice
Create an API contract for assignment submission and grading. Include duplicate submission policy, optimistic concurrency or versioning, due-date validation, role permissions, idempotency considerations and privacy constraints. Provide example requests/responses for success, validation error, unauthenticated access and forbidden access.

### 8. Knowledge check
1. What is the difference between safe and idempotent?  
   **Answer:** Safe means the request does not ask for a state change; idempotent means repeating it has the same intended effect as making it once.
2. Is POST generally idempotent?  
   **Answer:** No, not by default. An API can add idempotency-key handling for specific operations.
3. When is 201 Created appropriate?  
   **Answer:** When the request creates a resource; a Location header can identify it.
4. Why paginate list endpoints?  
   **Answer:** To bound resource use, response size and query work.
5. Should an API return internal stack traces to clients?  
   **Answer:** No. Return stable, safe error information and log diagnostic detail securely on the server.

### 9. Mastery evidence
Submit a validated OpenAPI contract, endpoint decision table, example requests/responses, status-code/error schema, pagination design and a written security/permission model.

### 10. References
- RFC 9110, HTTP Semantics: https://www.rfc-editor.org/rfc/rfc9110 — free IETF standard.
- RFC 9111, HTTP Caching: https://www.rfc-editor.org/rfc/rfc9111 — free IETF standard.
- OpenAPI Specification 3.1: https://spec.openapis.org/oas/v3.1.0 — free specification.
- MDN HTTP request methods: https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods — free reference; use RFCs for normative semantics.
- Google API Design Guide: https://cloud.google.com/apis/design — free design guidance; Google-specific conventions.

## Day 2: Spring Boot API implementation and layered architecture

**Study time:** 110–140 minutes  
**Prerequisites:** Java, HTTP semantics, dependency injection and relational database basics.  
**Tools:** JDK 21 or supported current LTS, Spring Boot current stable release, Maven or Gradle, PostgreSQL and HTTP client.

### Learning outcomes
1. Build a Spring Boot REST service with controller, service and repository responsibilities.
2. Explain dependency injection and inversion of control.
3. Validate request DTOs and return consistent HTTP errors.
4. Persist data using a repository and transaction boundary.
5. Test controller, service and persistence behaviour without relying only on manual browser requests.

### 1. Layer responsibilities
A common layered design separates:
- **Controller:** HTTP routing, request/response mapping and transport-level validation.
- **Service:** application use cases, business rules and transaction orchestration.
- **Repository:** persistence operations and database interaction.
- **Domain/model:** business entities and invariants.
- **DTOs:** request/response representations that need not mirror database entities.

Do not expose persistence entities directly as public API contracts. Doing so couples database schema changes to external clients and can expose fields that should remain private.

### 2. Dependency injection
Spring's container creates and wires application components. Prefer constructor injection because required dependencies are explicit and the class can be tested without field reflection. Avoid using a global application context as a service locator.

### 3. Worked endpoint design
A CourseController can accept a validated CreateCourseRequest and delegate to CourseService. The service enforces business rules and calls CourseRepository. The controller returns a response DTO and appropriate status. The repository performs persistence. The controller should not contain SQL or business policy, and the repository should not decide HTTP status codes.

### 4. DTO validation
Use request DTOs with validation annotations such as NotBlank, Size and appropriate numeric constraints. Validate cross-field rules in a service or class-level validator. Validation must match the domain contract; a syntactically valid request may still violate a business invariant such as an invalid course-year range.

### 5. Transactions and error mapping
A service method that performs multiple related database changes may need a transaction. Define rollback behaviour and avoid holding database transactions open while waiting for external network calls. Map known domain exceptions to stable API errors using controller advice or a consistent exception-handling layer. Do not return raw exception messages for unexpected failures.

### 6. Guided lab
1. Generate a Spring Boot project with Web, Validation, Data JPA and PostgreSQL dependencies.
2. Create Course entity and repository.
3. Create CreateCourseRequest and CourseResponse DTOs.
4. Implement CourseService with business validation.
5. Implement CourseController with GET and POST endpoints.
6. Configure database connection through environment variables; never commit credentials.
7. Add a global error handler with a stable error response.
8. Add tests for controller validation, service rules and repository persistence.
9. Use a test database or Testcontainers where feasible; document if local PostgreSQL is used instead.

### 7. Independent practice
Add lesson enrolment endpoints with learner/instructor role checks. Use a database uniqueness constraint for one active enrolment per learner/course and define duplicate-request behaviour. Test unauthorised, forbidden, missing-resource, duplicate-enrolment and successful cases. Include one integration test that exercises the HTTP layer through persistence.

### 8. Knowledge check
1. Why use constructor injection?  
   **Answer:** It makes required dependencies explicit, supports immutability and simplifies unit testing.
2. What belongs in a service layer?  
   **Answer:** Application use cases, business rules and transaction orchestration.
3. Why use DTOs instead of returning JPA entities directly?  
   **Answer:** DTOs decouple API contracts from persistence and control exposed fields.
4. When should a transaction boundary be applied?  
   **Answer:** Around related database operations that must commit or roll back together.
5. Why should secrets be environment-managed?  
   **Answer:** To prevent credentials from entering source control, build artefacts or public logs.

### 9. Mastery evidence
Submit the Spring Boot project, OpenAPI contract, layered architecture diagram, migrations/schema, unit and integration tests, HTTP examples and setup instructions. Demonstrate validation errors and access-control failures.

### 10. References
- Spring Boot reference documentation: https://docs.spring.io/spring-boot/reference/ — free official documentation.
- Spring Framework dependency injection: https://docs.spring.io/spring-framework/reference/core/beans/dependencies/factory-collaborators.html — free official documentation.
- Spring Data JPA reference: https://docs.spring.io/spring-data/jpa/reference/ — free official documentation.
- Jakarta Bean Validation: https://beanvalidation.org/ — specification and documentation; check implementation/version compatibility.
- Testcontainers documentation: https://java.testcontainers.org/ — free official documentation; inspect current licence.

## Day 3: FastAPI service design, validation and asynchronous endpoints

**Study time:** 100–130 minutes  
**Prerequisites:** Python functions, type hints, HTTP semantics, JSON and relational database basics.  
**Tools:** Python 3.11+, FastAPI, Pydantic, Uvicorn, pytest and HTTPX.

### Learning outcomes
1. Define request and response schemas with Pydantic.
2. Implement REST endpoints with FastAPI path, query and body parameters.
3. Use dependency injection for shared services and database sessions.
4. Distinguish synchronous and asynchronous endpoint behaviour.
5. Test validation, error handling and generated OpenAPI documentation.

### 1. FastAPI request handling
FastAPI uses Python type annotations and Pydantic models to validate request data and generate API documentation. A path parameter identifies a resource; a query parameter commonly filters or paginates; a request body carries structured data. The framework generates OpenAPI schema from the endpoint definitions and models.

Annotations help FastAPI construct validation and documentation, but external data still needs validation. Do not accept an arbitrary dictionary and assume it matches the business contract.

### 2. Worked schema
    from pydantic import BaseModel, Field

    class CourseCreate(BaseModel):
        title: str = Field(min_length=3, max_length=180)
        year: int = Field(ge=1, le=7)
        description: str = Field(min_length=10, max_length=3000)

    class CourseRead(CourseCreate):
        id: str

Separate input and output models when fields differ. A public response should not expose internal credentials, ownership secrets or persistence-only attributes.

### 3. Endpoint and service separation
A route handler should parse validated input, call a service and return a response. The service owns business rules and persistence orchestration. Database access should use a managed session/dependency whose lifecycle is well defined. Do not create a global database connection per request or share a non-thread-safe session across concurrent requests.

### 4. Async is not automatic speed
An async endpoint is useful when it awaits non-blocking I/O through async-compatible libraries. Calling a blocking database driver or CPU-heavy function inside async def can block the event loop. Use compatible async clients, a thread pool for appropriate blocking operations, or a synchronous endpoint when that is the correct model. CPU-bound parallelism may require processes or external workers.

### 5. Guided lab
1. Create a FastAPI app with CourseCreate and CourseRead models.
2. Implement list, retrieve and create endpoints.
3. Add pagination and a maximum page size.
4. Add a dependency that provides a database session or repository.
5. Implement a service that enforces course-year and title rules.
6. Generate the OpenAPI document and inspect request/response schemas.
7. Write pytest/HTTPX tests for valid input, invalid fields, missing records, duplicate creation and unauthenticated access.

### 6. Independent practice
Implement learner enrolment endpoints. Enforce authentication and role permissions, database uniqueness and idempotent retry behaviour. Add integration tests for duplicate enrolment, concurrent requests, missing course, invalid learner and successful enrolment. Document how your database session is opened and closed.

### 7. Knowledge check
1. What does a Pydantic model provide?  
   **Answer:** A typed schema for parsing and validating structured data, and a basis for API documentation.
2. Where should business rules live?  
   **Answer:** In a service/domain layer, not only in the HTTP route handler.
3. Does async def make blocking code non-blocking?  
   **Answer:** No. Blocking calls can still block the event loop.
4. Why use separate create and read schemas?  
   **Answer:** They expose only appropriate fields and decouple API contracts from persistence.
5. Why cap page size?  
   **Answer:** To bound query and response resource consumption.

### 8. Mastery evidence
Submit the FastAPI project, Pydantic schemas, service/repository separation, generated OpenAPI file, test suite and setup instructions. Include one test that demonstrates a validation failure and one that proves a role-protected endpoint rejects an unauthorised caller.

### 9. References
- FastAPI official tutorial: https://fastapi.tiangolo.com/tutorial/ — free official documentation.
- Pydantic documentation: https://docs.pydantic.dev/ — free official documentation.
- HTTPX documentation: https://www.python-httpx.org/ — free official documentation.
- pytest documentation: https://docs.pytest.org/ — free official documentation.
- OpenAPI Specification: https://spec.openapis.org/oas/latest.html — free specification.

## Day 4: NestJS modules, dependency injection and DTO validation

**Study time:** 100–130 minutes  
**Prerequisites:** TypeScript, Node.js, HTTP semantics, classes, decorators and basic SQL.  
**Tools:** Node.js LTS, NestJS CLI, TypeScript, PostgreSQL or test database, Jest and Supertest.

### Learning outcomes
1. Explain NestJS modules, controllers, providers and dependency injection.
2. Define DTOs and validate incoming requests with a validation pipe.
3. Separate transport, application and persistence responsibilities.
4. Implement a REST resource with predictable errors.
5. Test HTTP behaviour and dependency boundaries.

### 1. NestJS architecture
A module groups related controllers and providers. A controller handles HTTP routing and delegates work. A provider is a class managed by the dependency-injection container. A service typically contains application logic. A repository or data-access provider handles persistence.

Modules should express boundaries in the application. Avoid a single giant module or controller that owns every resource and business rule.

### 2. DTO validation
A Data Transfer Object describes the shape of data crossing an application boundary. NestJS can use class-validator decorators with a ValidationPipe to validate incoming DTO instances. Enable transformation and whitelisting deliberately; reject or strip unexpected fields according to the API's security policy.

Validation is not a replacement for database constraints. Two requests can pass validation concurrently and still conflict during persistence, so uniqueness and referential integrity belong in the database as well.

### 3. Worked controller/service split
A CoursesController can expose POST /courses and GET /courses/:id. It delegates to CoursesService. The service checks business rules and uses a repository provider. The controller maps the result to a response DTO and lets a central exception filter or framework exception map errors to HTTP status codes.

### 4. Dependency injection
Constructor injection makes dependencies explicit:
    constructor(private readonly coursesService: CoursesService) {}

The module registers providers and imports/exports them as required. Avoid manually constructing a service with hidden dependencies inside a controller; that bypasses the container and complicates tests.

### 5. Guided lab
1. Generate a NestJS module, controller and service for courses.
2. Define CreateCourseDto with required title, year and description fields.
3. Enable a global ValidationPipe with a documented whitelist/forbid policy.
4. Implement create and retrieve endpoints.
5. Add a repository abstraction and persistence adapter.
6. Add a central exception mapping strategy.
7. Write unit tests for service rules and end-to-end tests with Supertest for HTTP validation, not-found and successful creation.

### 6. Independent practice
Add an enrolment module with learner/course relations, role-based authorization and duplicate-request handling. Add a unique database constraint and test concurrent duplicate requests. Verify that a learner cannot access another learner's private records and that an instructor cannot silently change an enrolment's owner.

### 7. Knowledge check
1. What is a NestJS provider?  
   **Answer:** A class or value managed by the dependency-injection container and made available to other components.
2. What belongs in a controller?  
   **Answer:** HTTP routing and transport mapping; business rules belong in services/domain logic.
3. Why use DTO validation and database constraints together?  
   **Answer:** DTO validation checks request shape; database constraints protect integrity under concurrency and all write paths.
4. What is the purpose of a module?  
   **Answer:** To organise controllers and providers into a coherent feature boundary.
5. Why are end-to-end tests useful?  
   **Answer:** They verify the real HTTP pipeline, routing, validation, dependency wiring and persistence integration.

### 8. Mastery evidence
Submit a runnable NestJS service, module diagram, DTOs, validation configuration, persistence adapter, unit tests and end-to-end tests. Include a negative test for invalid input and an authorization test for a forbidden operation.

### 9. References
- NestJS official documentation: https://docs.nestjs.com/ — free official documentation.
- NestJS validation: https://docs.nestjs.com/techniques/validation — free official documentation.
- NestJS providers and dependency injection: https://docs.nestjs.com/providers — free official documentation.
- Jest documentation: https://jestjs.io/docs/getting-started — free official documentation.
- Supertest: https://github.com/ladjs/supertest — open-source HTTP testing library; inspect current licence.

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