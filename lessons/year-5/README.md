# Year 5 — Professional Enterprise Development & Cloud-Native Architectures

**Open resources:** [Nova's curated open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md). See also the [academic quality and review standard](https://github.com/osman748/AI/blob/main/docs/curriculum/ACADEMIC-QUALITY-REVIEW.md).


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

## Day 5: Authentication, authorization and OAuth 2.0

**Study time:** 110–140 minutes  
**Prerequisites:** HTTP, API design, browser/server architecture, cryptographic hash basics and role-based access control.  
**Tools:** Local test identity provider or OAuth playground, browser developer tools, HTTP client and a diagramming tool.

### Learning outcomes
1. Distinguish authentication from authorization.
2. Identify principals, clients, resources, scopes and trust boundaries.
3. Explain the OAuth 2.0 authorization-code flow with PKCE.
4. Distinguish OAuth authorization from OpenID Connect authentication.
5. Design safe token handling and least-privilege permissions.

### 1. Authentication versus authorization
Authentication establishes which principal is making a request. Authorization decides what that principal is allowed to do. A user may be authenticated but not permitted to grade an assignment or read another learner's private records.

A **principal** is an entity whose identity is represented to the system. A **client** is software acting on behalf of a user or itself. A **resource server** hosts protected resources. An **authorization server** issues tokens and manages authorisation decisions. A **scope** represents a bounded permission requested by a client.

### 2. OAuth 2.0 and OpenID Connect
OAuth 2.0 is an authorisation framework for delegated access. It is not, by itself, an identity protocol. OpenID Connect (OIDC) adds an identity layer and defines an ID token and user identity claims. Do not treat an access token as an ID token or assume that every OAuth access token is a JWT.

For user sign-in, use a recognised OIDC provider and a maintained client library. Do not invent your own authentication protocol.

### 3. Authorization-code flow with PKCE
A browser/mobile public client cannot safely keep a client secret. PKCE binds the authorisation request to the later token exchange using a high-entropy verifier and derived challenge:
1. Client creates a random code verifier and computes a code challenge.
2. Client redirects the user to the authorisation server with client ID, redirect URI, requested scopes, state, nonce where applicable and the challenge.
3. User authenticates and consents at the provider.
4. Provider redirects to the registered URI with a short-lived authorisation code.
5. Client validates state and exchanges the code plus verifier.
6. Provider returns tokens according to the protocol and client type.

State protects against request forgery/correlation errors. OIDC nonce binds the ID token to the authentication request. Redirect URIs must be registered and validated exactly according to provider rules.

### 4. Trust boundaries and token storage
Treat tokens as bearer credentials: anyone who obtains a valid bearer token may be able to use it. Avoid storing long-lived sensitive tokens in JavaScript-accessible storage when a secure server-side session or HttpOnly cookie architecture is feasible. Cookie-based sessions require Secure, HttpOnly and appropriate SameSite settings, plus CSRF protection based on the application design.

Never place access tokens in URLs, logs, analytics events or screenshots. Use TLS for all credential and token exchanges.

### 5. Worked authorization decision
A learner requests GET /api/submissions/123. The server authenticates the principal, loads the submission and checks whether the principal is the owner or has an explicitly authorised instructor/admin role. Knowing the submission ID is not permission. This is an object-level authorization check and prevents insecure direct object reference (IDOR).

### 6. Guided lab
1. Draw the authorization-code + PKCE flow with browser, client, authorization server and resource server.
2. Mark every redirect and token exchange.
3. Identify where TLS, state, nonce and PKCE are used.
4. Model scopes such as courses:read, submissions:write and grades:read.
5. Define server-side authorization rules for learner, instructor and admin roles.
6. Write tests for unauthenticated, authenticated-but-forbidden and authorised requests.
7. Inspect a local test flow; never paste real production tokens into a public decoder or third-party website.

### 7. Independent practice
Design OIDC sign-in for a learning platform with web and mobile clients. Define redirect URIs, PKCE, state/nonce handling, token audience and session establishment. Add an object-level permission matrix for courses, lessons, assignments, submissions and grades. Include a threat model for token theft, CSRF, redirect manipulation, IDOR and privilege escalation.

### 8. Knowledge check
1. What is the difference between authentication and authorization?  
   **Answer:** Authentication establishes identity; authorization decides permitted actions.
2. Is OAuth 2.0 itself an identity protocol?  
   **Answer:** No. OpenID Connect adds an identity layer on top of OAuth 2.0.
3. Why use PKCE for public clients?  
   **Answer:** It binds the authorisation request to the token exchange without relying on a confidential client secret.
4. What does state help protect?  
   **Answer:** It correlates the authorisation response to the initiating request and helps mitigate CSRF-style attacks.
5. Does knowing a resource ID grant access?  
   **Answer:** No. The server must perform object-level authorization checks.

### 9. Mastery evidence
Submit a sequence diagram, scope and role matrix, threat model, token-handling policy and automated tests for owner, instructor, admin, unauthenticated and forbidden cases. Explain why OAuth and OIDC must not be conflated.

### 10. References
- RFC 6749, OAuth 2.0: https://www.rfc-editor.org/rfc/rfc6749 — free IETF standard; consult current security BCPs as well.
- RFC 7636, Proof Key for Code Exchange (PKCE): https://www.rfc-editor.org/rfc/rfc7636 — free IETF standard.
- OpenID Connect Core 1.0: https://openid.net/specs/openid-connect-core-1_0.html — free specification.
- RFC 9700, Best Current Practice for OAuth 2.0 Security: https://www.rfc-editor.org/rfc/rfc9700 — free IETF security guidance.
- OWASP Authorization Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html — free security guidance.

## Day 6: JWT, sessions, refresh and revocation security

**Study time:** 110–140 minutes  
**Prerequisites:** HTTP, authentication, OAuth/OIDC concepts, cryptographic signatures and secure cookie handling.  
**Tools:** Local application, maintained JWT library, browser developer tools and automated security tests.

### Learning outcomes
1. Explain JWT structure and distinguish signed, encrypted and unsigned tokens.
2. Validate signature, issuer, audience, expiry and permitted algorithm.
3. Compare server-side sessions with self-contained access tokens.
4. Design refresh-token rotation, revocation and session invalidation.
5. Identify common JWT implementation failures.

### 1. JWT structure
A JSON Web Token (JWT) commonly uses three Base64URL-encoded parts: header, payload and signature. The payload contains claims such as issuer (iss), subject (sub), audience (aud), expiry (exp) and issued-at (iat). A signed JWT provides integrity/authenticity under the chosen signing algorithm; it does not automatically encrypt the payload. Anyone holding the token can generally decode its header and payload.

Do not put passwords, private keys or sensitive personal data in a signed-but-unencrypted JWT.

### 2. Signature validation
A verifier must use a trusted key and an explicitly permitted algorithm. It should validate:
- signature;
- issuer;
- audience;
- expiry and not-before where used;
- token type and expected claim structure;
- key identifier and rotation rules.

Do not accept whatever algorithm the untrusted token header requests. Do not disable signature verification. Use a maintained library and follow its secure validation APIs.

### 3. Sessions versus self-contained access tokens
A server-side session stores session state on the server and sends the client an opaque session identifier. Revocation can be immediate by invalidating the session record. A self-contained access token can be verified without a database lookup, but revocation is harder until expiry unless the system uses a denylist, token-version check or other stateful mechanism.

A short-lived access token plus a rotating refresh token is a common design. The refresh token is more sensitive because it can obtain new access tokens. Store and rotate it carefully, detect reuse and revoke the token family when reuse is detected.

### 4. Worked threat: stolen bearer token
If an attacker steals a valid bearer access token, they may use it until it expires or is revoked. Mitigations include TLS, short access-token lifetime, secure storage, audience restriction, refresh rotation, anomaly detection and revocation mechanisms. A JWT signature does not prevent replay by someone who possesses the token.

### 5. Guided lab
1. Generate a local test token using a maintained library and a non-production key.
2. Validate it with explicit issuer, audience, expiry and algorithm settings.
3. Alter one payload byte and verify signature failure.
4. Test expired, wrong-issuer, wrong-audience and not-yet-valid tokens.
5. Implement a session-version or token-revocation check in a local test service.
6. Implement refresh rotation with one-time use and reuse detection.
7. Verify that tokens never appear in application logs or URL query strings.

Never use real production keys in a classroom exercise. Do not create a custom cryptographic implementation.

### 6. Independent practice
Compare a cookie-backed server session and JWT access-token architecture for a university platform. Evaluate logout, password reset, device management, instructor role changes, revocation, CSRF/XSS exposure and operational complexity. Select one design for the stated threat model and document the trade-offs.

### 7. Knowledge check
1. Does a signed JWT hide its payload?  
   **Answer:** No. Signing protects integrity; encryption is a separate mechanism.
2. Why validate audience?  
   **Answer:** To ensure the token was issued for the intended resource server.
3. What is a refresh-token rotation policy?  
   **Answer:** Each refresh exchanges the current token for a new one and invalidates the old token; reuse can indicate theft.
4. Why can stateless JWT revocation be difficult?  
   **Answer:** A verifier may accept the token until expiry unless an additional revocation or version check exists.
5. Does a valid signature prove the user is authorised for every resource?  
   **Answer:** No. Authentication and token validity do not replace role and object-level authorization.

### 8. Mastery evidence
Submit a validation policy, threat model, tests for signature/issuer/audience/expiry failures, refresh-rotation design, revocation strategy and comparison with server-side sessions. Include proof that secrets and tokens are excluded from logs and source control.

### 9. References
- RFC 7519, JSON Web Token: https://www.rfc-editor.org/rfc/rfc7519 — free IETF standard.
- RFC 8725, JSON Web Token Best Current Practices: https://www.rfc-editor.org/rfc/rfc8725 — free IETF security guidance.
- RFC 9700, OAuth 2.0 Security Best Current Practice: https://www.rfc-editor.org/rfc/rfc9700 — free IETF guidance.
- OWASP JSON Web Token Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_for_Java_Cheat_Sheet.html — free security guidance.
- OWASP Session Management Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html — free security guidance.

## Day 7: Relational transactions, ACID and failure handling

**Study time:** 100–130 minutes  
**Prerequisites:** SQL, relational modelling, REST services, transactions and concurrency basics.  
**Tools:** PostgreSQL, SQL client, Java/Spring or Python/FastAPI application and test framework.

### Learning outcomes
1. Explain atomicity, consistency, isolation and durability.
2. Define transaction boundaries around business invariants.
3. Compare common isolation levels and identify anomalies.
4. Implement a multi-step transfer with rollback on failure.
5. Test concurrent updates and avoid lost updates or double spending.

### 1. Transaction and ACID
A transaction groups database operations into one logical unit. ACID describes:
- Atomicity: all operations in the transaction succeed or the transaction is rolled back.
- Consistency: committed transactions preserve declared constraints and application invariants.
- Isolation: concurrent transactions interact according to the database's isolation model.
- Durability: committed changes survive failures according to the database's guarantees and configuration.

ACID does not mean the database automatically knows every business rule. Constraints, application logic and transaction design must express the invariants.

### 2. Worked example: account transfer
A transfer of amount x from account A to account B must preserve total balance and prevent A from becoming negative. A transaction should:
1. validate that amount is positive;
2. lock or safely update the source account;
3. verify sufficient funds;
4. debit A;
5. credit B;
6. record a transfer ledger entry;
7. commit.

If any step fails, all database changes must roll back. A check performed outside the transaction can become stale before the update; enforce the invariant atomically using row locks, conditional updates or an appropriate isolation strategy.

### 3. Isolation anomalies
Common anomalies include:
- dirty read: reading uncommitted data;
- non-repeatable read: the same row read twice returns different committed values;
- phantom read: repeating a predicate query returns a different set of rows;
- lost update: one concurrent write overwrites another;
- write skew: concurrent transactions each preserve a local observation but jointly violate a cross-row invariant.

Database implementations differ in the exact guarantees provided by each isolation level. Consult the database's documentation rather than assuming every vendor implements identical behaviour.

### 4. Guided PostgreSQL lab
1. Create two account rows with known balances.
2. Implement a transfer in a single database transaction.
3. Force a failure after the debit and verify rollback.
4. Run two concurrent withdrawals against the same balance.
5. Demonstrate a lost-update risk with a read-modify-write sequence.
6. Correct it using a row lock or atomic conditional update.
7. Record isolation level and SQL statements for each test.

### 5. Idempotency and retries
A network timeout can occur after a transaction commits but before the client receives the response. The client may retry. Use an idempotency key or unique business operation identifier to prevent a repeated request from applying the transfer twice. Persist the idempotency record in the same transaction as the business effect.

### 6. Independent practice
Implement a course-enrolment purchase or credit-transfer workflow. Define the invariants, schema constraints, transaction boundary, retry policy and concurrent-request behaviour. Add tests for insufficient funds, duplicate idempotency key, database failure and two simultaneous requests. Do not treat an application-level check alone as a concurrency guarantee.

### 7. Knowledge check
1. What does atomicity guarantee?  
   **Answer:** The transaction's operations commit together or roll back together.
2. Why is checking a balance outside the transaction unsafe?  
   **Answer:** Another transaction can change the balance between the check and the update.
3. What is a lost update?  
   **Answer:** One concurrent write overwrites another update that should have been preserved.
4. Why are idempotency keys useful?  
   **Answer:** They let a retry return the original operation result rather than repeat its side effect.
5. Does ACID automatically enforce every business invariant?  
   **Answer:** No. The application and database schema must express the invariant through constraints and transaction logic.

### 8. Mastery evidence
Submit schema, transfer implementation, transaction diagram, rollback tests, concurrent update tests, idempotency design and a written explanation of isolation guarantees.

### 9. References
- PostgreSQL documentation, transactions: https://www.postgresql.org/docs/current/tutorial-transactions.html — free official documentation.
- PostgreSQL documentation, transaction isolation: https://www.postgresql.org/docs/current/transaction-iso.html — free official documentation.
- PostgreSQL explicit locking: https://www.postgresql.org/docs/current/explicit-locking.html — free official documentation.
- Martin Kleppmann, Designing Data-Intensive Applications — standard textbook; typically paid, library access may be available.

## Day 8: Redis caching, invalidation and consistency

**Study time:** 100–130 minutes  
**Prerequisites:** HTTP APIs, databases, key-value data structures, latency and distributed-systems basics.  
**Tools:** Redis or Valkey local instance, application client library, load-test tool and metrics.

### Learning outcomes
1. Explain cache-aside and read-through caching patterns.
2. Design cache keys, TTLs and invalidation policies.
3. Identify stale-data and cache-stampede risks.
4. Implement cache failure behaviour that does not corrupt source-of-truth data.
5. Measure hit rate, latency and resource cost.

### 1. Cache purpose and trade-offs
A cache stores a derived or copied value to reduce repeated work or latency. It introduces a second copy of data and therefore a consistency problem. The database remains the source of truth unless the system explicitly adopts a different data model.

A cache can improve performance, but it can also serve stale values, amplify outages, consume memory and create operational complexity. Cache only after identifying a measured bottleneck or a clear repeated-read workload.

### 2. Cache-aside pattern
A typical read:
1. construct a deterministic cache key;
2. look up the value;
3. on hit, return it;
4. on miss, query the database;
5. populate the cache with a bounded TTL;
6. return the database result.

A typical update changes the database first, then invalidates or refreshes the cache. Updating the cache before the database commits can expose data that never became durable.

### 3. Worked example: course detail
Use a key such as course:{courseId}:v1. On a cache miss, fetch the published course from PostgreSQL and store a serialised response with a TTL. When an instructor changes the course, invalidate the key after a successful database commit. Include a version or namespace in keys when response schema changes.

Avoid putting personal or permission-sensitive data in a shared cache key without including the relevant user/tenant/security context. A cache hit must not bypass authorization.

### 4. Cache stampede and failure
If a popular key expires, many concurrent requests may all query the database. Mitigations include request coalescing, short jittered TTLs, stale-while-revalidate patterns, locks with bounded waits or background refresh. Each has trade-offs.

If Redis is unavailable, the application should normally fall back to the source of truth with sensible timeouts and load shedding. Do not allow a cache outage to create unbounded database traffic.

### 5. Guided lab
1. Run Redis locally and connect from the application.
2. Add cache-aside to a course-detail endpoint.
3. Measure cold-cache and warm-cache latency.
4. Update a course and verify invalidation.
5. Simulate Redis unavailability and verify fallback.
6. Generate concurrent requests for one expired key and observe database load.
7. Add a mitigation and compare results.

### 6. Independent practice
Cache a paginated course catalogue with filtering. Define key normalisation, TTL, invalidation on create/update/delete, maximum cache size and authorization behaviour. Test stale data, cache outage, malformed cache payload and a cache stampede. Record hit/miss metrics and explain why cache hit rate alone is not a complete performance measure.

### 7. Knowledge check
1. What is the source of truth in cache-aside?  
   **Answer:** Usually the primary database; the cache is a derived copy.
2. Why invalidate after database commit?  
   **Answer:** To avoid caching a value for a transaction that may still fail or roll back.
3. What is a cache stampede?  
   **Answer:** Many concurrent misses cause a burst of duplicate work against the source of truth.
4. Can a cache hit bypass authorization?  
   **Answer:** No. Authorization must still be enforced for the requesting principal.
5. What should happen if the cache is unavailable?  
   **Answer:** Use a deliberate fallback, timeouts and load protection; do not allow unbounded downstream pressure.

### 8. Mastery evidence
Submit cache key design, code, invalidation tests, outage test, load-test results, latency/hit-rate metrics and a written consistency trade-off analysis.

### 9. References
- Redis documentation: https://redis.io/docs/latest/ — free official documentation.
- Redis cache-aside pattern: https://redis.io/docs/latest/develop/use/patterns/ — free official guidance.
- Valkey documentation: https://valkey.io/ — open-source Redis-compatible project documentation; verify compatibility and licence.
- AWS caching best practices: https://aws.amazon.com/caching/best-practices/ — free vendor guidance; treat as design advice, not a neutral standard.

## Day 9: gRPC, Protocol Buffers and service contracts

**Study time:** 100–130 minutes  
**Prerequisites:** HTTP APIs, service boundaries, serialization and client-server programming.  
**Tools:** Protocol Buffers compiler, gRPC libraries for one supported language pair, local client/server and test framework.

### Learning outcomes
1. Explain how gRPC uses Protocol Buffers to define service contracts.
2. Distinguish unary, server-streaming, client-streaming and bidirectional-streaming RPC.
3. Define message schemas and service methods.
4. Handle deadlines, cancellation, status codes and schema evolution.
5. Compare gRPC with REST/JSON for an explicit workload.

### 1. Contract-first RPC
gRPC defines service methods in a protocol contract, commonly a .proto file. Protocol Buffers describe messages and generate language-specific code. This gives clients and servers a shared schema, but it also creates compatibility responsibilities when fields and methods evolve.

A service contract should define request/response messages, method semantics, authentication metadata, deadlines, error mapping and compatibility policy. Do not treat the generated code as the full application contract; business rules and authorization still need implementation.

### 2. RPC patterns
- Unary: one request and one response.
- Server streaming: one request and a stream of responses.
- Client streaming: a stream of requests and one response.
- Bidirectional streaming: both sides exchange streams.

Streaming can reduce buffering and support long-running exchanges, but it introduces flow-control, cancellation, backpressure and partial-failure considerations.

### 3. Worked schema
    syntax = "proto3";
    package nova.course.v1;

    message GetCourseRequest {
      string course_id = 1;
    }

    message Course {
      string id = 1;
      string title = 2;
      int32 year = 3;
    }

    service CourseService {
      rpc GetCourse(GetCourseRequest) returns (Course);
    }

Field numbers are part of the wire format. Do not reuse a field number after removing a field; reserve deleted field numbers/names according to Protobuf evolution guidance. Add fields compatibly and consider old clients and new servers, and vice versa.

### 4. Deadlines and cancellation
A client should set a deadline so calls do not wait forever. The server should propagate cancellation to downstream work where possible. A timeout does not prove that the server performed no side effect: the operation may have committed before the response was lost. Use idempotency or operation identifiers for retriable writes.

### 5. Guided lab
1. Define CourseService and message types in a .proto file.
2. Generate client/server code for two languages if available.
3. Implement unary GetCourse with authorization.
4. Add a server-streaming method for course lessons.
5. Set deadlines and handle cancellation.
6. Add tests for not found, unauthenticated, deadline exceeded and stream cancellation.
7. Evolve the schema by adding an optional field; demonstrate compatibility with an older client where feasible.

### 6. Independent practice
Design a streaming progress-report service. Define whether messages are snapshots or deltas, how ordering is represented, how reconnection works and how clients recover after interruption. Add bounded buffering and backpressure. Compare this design with a paginated REST endpoint and explain when streaming is justified.

### 7. Knowledge check
1. What is unary RPC?  
   **Answer:** One request produces one response.
2. Why are Protobuf field numbers important?  
   **Answer:** They identify fields in the wire encoding and must not be casually reused.
3. Why should clients set deadlines?  
   **Answer:** To bound waiting and resource use when dependencies stall.
4. Does a deadline expiry prove a write did not happen?  
   **Answer:** No. The server may have committed before the response was lost.
5. What must streaming designs handle beyond message schemas?  
   **Answer:** Flow control, cancellation, backpressure, ordering and reconnection semantics.

### 8. Mastery evidence
Submit .proto definitions, generated client/server code, tests for errors/deadlines/cancellation, a schema-evolution note and a REST-versus-gRPC decision record.

### 9. References
- gRPC documentation: https://grpc.io/docs/ — free official documentation.
- Protocol Buffers language guide: https://protobuf.dev/programming-guides/proto3/ — free official documentation.
- gRPC deadlines guide: https://grpc.io/docs/guides/deadlines/ — free official guidance.
- Protocol Buffers compatibility guidance: https://protobuf.dev/programming-guides/proto3/#updating — free official documentation.

## Day 10: API gateways, resilience and observability

**Study time:** 110–140 minutes  
**Prerequisites:** REST/gRPC APIs, authentication, caching, HTTP status codes and distributed-systems basics.  
**Tools:** Local gateway or reverse proxy, two small services, metrics endpoint and load/fault test tool.

### Learning outcomes
1. Explain an API gateway's responsibilities and limits.
2. Configure routing, TLS termination, authentication enforcement and rate limits.
3. Apply timeouts, retries, circuit breakers and bulkheads deliberately.
4. Explain why retries can amplify failures and duplicate side effects.
5. Instrument requests with logs, metrics and distributed traces.

### 1. Gateway responsibilities
An API gateway can provide a common entry point for routing, TLS termination, request size limits, rate limiting, authentication integration and observability. It should not become a hidden monolith containing every business rule. Services must still enforce authorization for their resources; a gateway check alone cannot safely protect object-level access.

### 2. Resilience patterns
- Timeout: bounds how long a caller waits.
- Retry: repeats a failed operation under a defined policy.
- Circuit breaker: temporarily stops calls to a failing dependency.
- Bulkhead: isolates resource pools so one failing dependency does not exhaust all capacity.
- Rate limit: bounds request volume for a client or resource.

Retries should be limited, use backoff and jitter, and be applied only when the operation is safe to repeat or has idempotency protection. Retrying every error can worsen an outage.

### 3. Worked failure scenario
A gateway calls a downstream course service. The service becomes slow and requests queue. Without a timeout, gateway workers remain occupied. A retry policy then sends more requests, increasing load and worsening the outage.

A better policy sets an end-to-end deadline, uses a small retry budget for transient errors, applies jittered backoff, opens a circuit after repeated failures and returns a documented degraded response. The service should also have bounded queues and resource limits.

### 4. Observability signals
- Logs record structured events and useful context without secrets.
- Metrics aggregate behaviour over time, such as request rate, error rate, latency percentiles and saturation.
- Traces show a request's path across service boundaries and help locate latency contributors.

Use correlation/trace IDs across services. Do not put passwords, access tokens, private student content or unnecessary personal data into logs or trace attributes.

### 5. Guided lab
1. Run a gateway in front of a course API and a simulated downstream service.
2. Configure route matching and a request size limit.
3. Add per-client rate limiting.
4. Set timeouts and a retry policy for safe GET requests.
5. Simulate downstream latency and HTTP 5xx failures.
6. Add a circuit breaker and observe open/half-open/closed states.
7. Emit structured logs, request counters, latency histograms and trace IDs.
8. Verify that retries do not duplicate a non-idempotent POST operation.

### 6. Independent practice
Design gateway policies for a learning platform with public catalogue reads, authenticated learner progress, instructor grading and file upload. Define different rate limits and request-size limits. Add an outage plan for the database, cache and identity provider. Document which protections belong at the gateway and which must remain in each service.

### 7. Knowledge check
1. Why is a gateway not a replacement for service authorization?  
   **Answer:** Services must still enforce resource-level permissions; a gateway may not know ownership or domain context.
2. Why can retries worsen an outage?  
   **Answer:** They increase load on an already failing dependency.
3. When is a retry safe?  
   **Answer:** For idempotent operations or operations protected by a reliable idempotency mechanism, and under a bounded policy.
4. What is a circuit breaker?  
   **Answer:** A mechanism that temporarily stops calls to a failing dependency and later probes recovery.
5. What are the three main observability signals?  
   **Answer:** Logs, metrics and distributed traces.

### 8. Mastery evidence
Submit gateway configuration, resilience policy, fault-injection test results, metrics/log/trace examples with sensitive data removed, and a design note covering retry safety and service-level authorization.

### 9. References
- Envoy documentation: https://www.envoyproxy.io/docs/envoy/latest/ — free official documentation.
- NGINX documentation: https://nginx.org/en/docs/ — free official documentation.
- OpenTelemetry documentation: https://opentelemetry.io/docs/ — free official documentation.
- Google SRE Book, addressing cascading failures: https://sre.google/sre-book/addressing-cascading-failures/ — free online book.
- RFC 9110, HTTP Semantics: https://www.rfc-editor.org/rfc/rfc9110 — free IETF standard.

## Day 11: React component architecture, state and accessibility

**Study time:** 100–130 minutes  
**Prerequisites:** JavaScript/TypeScript, HTML/CSS, HTTP APIs and component-based UI basics.  
**Tools:** Node.js LTS, React, Vite, browser developer tools, React Testing Library and accessibility checker.

### Learning outcomes
1. Decompose a page into cohesive reusable components.
2. Distinguish props, local state and shared application state.
3. Use composition and controlled components appropriately.
4. Implement accessible forms and interactive controls.
5. Test user-visible behaviour rather than implementation details.

### 1. Components and composition
A React component describes a part of the user interface. Components receive inputs through props and may maintain local state. Composition combines smaller components to form larger views. Prefer clear responsibilities and explicit data flow over giant components that own routing, network access, validation and every UI element.

A component should have a reason to change. Separate data fetching, domain state and presentation when that improves testability and reuse. Avoid abstraction for its own sake: a one-off wrapper that hides rather than clarifies behaviour adds complexity.

### 2. Props and state
Props are read-only inputs from a parent. State represents data that changes over time and affects rendering. Updating state schedules a render; mutating an object in place without creating a new state value can prevent React from detecting the intended change.

Keep state as close as practical to the components that need it. Lift state when multiple components must coordinate. Avoid duplicating the same source of truth in several components or in both React state and unrelated browser storage without a deliberate synchronization policy.

### 3. Worked example: controlled form
A controlled input receives its current value from React state and reports changes through an event handler. Validation can be derived from state, but the server must validate again because client-side validation is not a security boundary. For a course form, keep title and year as controlled values, display field-level errors and disable submission while the request is in flight.

### 4. Accessibility is part of component design
Use semantic HTML first. Associate labels with inputs, preserve keyboard navigation, show visible focus, provide meaningful button text and announce important asynchronous status changes. Do not use a clickable div where a button is appropriate. Ensure colour is not the only way to convey status and test with keyboard-only interaction.

### 5. Guided lab
1. Build a dashboard from Header, Navigation, CourseCard, ProgressSummary and CourseList components.
2. Pass course data through props and keep selected course state in the appropriate parent.
3. Implement a controlled search input and empty state.
4. Build an accessible enrolment confirmation dialog or inline flow.
5. Add loading, error and success feedback with semantic status regions.
6. Test keyboard navigation, focus order, labels and screen-reader names.
7. Write React Testing Library tests that interact with the page as a user would.

### 6. Independent practice
Build an assignment submission form with character count, required fields, validation messages and pending/success/error states. Preserve user input after a failed network request. Ensure errors are announced and focus moves to an appropriate location. Add tests for empty input, long input, server failure and successful submission.

### 7. Knowledge check
1. What is the difference between props and state?  
   **Answer:** Props are read-only inputs from a parent; state is component-managed data that changes over time.
2. Why avoid mutating state objects directly?  
   **Answer:** React relies on state updates and identity changes to determine when to render; in-place mutation can hide changes.
3. Why is client-side validation insufficient for security?  
   **Answer:** A client can be modified or bypassed; the server must enforce the authoritative rules.
4. Why prefer semantic buttons over clickable divs?  
   **Answer:** Buttons provide built-in keyboard, focus and accessibility semantics.
5. What should an async form preserve after failure?  
   **Answer:** User input and enough context to correct or retry the submission.

### 8. Mastery evidence
Submit the component tree, state/data-flow diagram, accessible dashboard, tests, keyboard test notes and an explanation of component boundaries and state ownership.

### 9. References
- React official documentation: https://react.dev/learn — free official learning material.
- React Testing Library: https://testing-library.com/docs/react-testing-library/intro/ — free official documentation.
- WAI-ARIA Authoring Practices: https://www.w3.org/WAI/ARIA/apg/ — free W3C guidance.
- WCAG 2.2: https://www.w3.org/TR/WCAG22/ — free W3C Recommendation.
- MDN HTML forms guide: https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms — free reference.

## Day 12: Asynchronous UI data, cancellation and stale responses

**Study time:** 100–130 minutes  
**Prerequisites:** React state/effects, JavaScript promises, fetch, HTTP errors and component lifecycle.  
**Tools:** React, Vite, browser developer tools, mock API and React Testing Library.

### Learning outcomes
1. Model loading, success, empty and error states explicitly.
2. Handle promise resolution and rejection correctly.
3. Cancel or ignore obsolete requests when component inputs change.
4. Prevent stale responses from overwriting newer state.
5. Design retry and error-recovery behaviour.

### 1. The async state machine
A data-fetching component should distinguish at least:
- idle: no request has started;
- loading: request is pending;
- success: data has arrived;
- empty: request succeeded but returned no records;
- error: request failed.

A single boolean such as isLoading cannot describe all of these states without contradictory combinations. A discriminated state object or reducer can make invalid combinations harder to represent.

### 2. Worked race condition
A learner selects course A, starting request A. Before it finishes, they select course B, starting request B. If B returns first and A returns later, a naive implementation may overwrite the current screen with A's stale response.

The component should cancel request A with AbortController where supported, or track a request identity and ignore results that are no longer current. Cancellation is best-effort: a request may already have completed on the server, so cancellation does not undo a server-side operation.

### 3. Worked fetch flow
A robust fetch flow:
1. create an AbortController;
2. set loading state;
3. call fetch with the signal;
4. check response.ok because HTTP 4xx/5xx do not automatically reject the promise;
5. parse and validate the response body;
6. update success or empty state;
7. handle abort separately from a genuine error;
8. clean up the controller when the input changes or component unmounts.

Do not show a success state before validating the response shape. Network availability does not guarantee that the server returned the expected JSON.

### 4. Guided lab
1. Create a component that loads courses from a mock API.
2. Render loading, empty, error and success states.
3. Add retry after an error.
4. Add AbortController cleanup when the selected programme changes.
5. Simulate slow responses and return them out of order.
6. Verify stale responses do not replace the latest selected course.
7. Test malformed JSON and an HTTP 500 response separately.

### 5. Independent practice
Build a paginated assignment list with filters. When filters change, cancel or supersede the previous request. Preserve the current page only when appropriate; reset it when a new filter invalidates the old page. Add tests for rapid filter changes, out-of-order responses, abort, server error, empty page and malformed payload.

### 6. Knowledge check
1. Does fetch reject automatically for HTTP 404?  
   **Answer:** No. Check response.ok and handle the status explicitly.
2. What causes a stale-response bug?  
   **Answer:** An older request completes after a newer request and overwrites the newer state.
3. What does AbortController do?  
   **Answer:** It provides a signal that can cancel supported asynchronous operations such as fetch.
4. Does cancelling a client request undo a server-side write?  
   **Answer:** No. The server may already have processed it.
5. Why validate the JSON shape after parsing?  
   **Answer:** A successful HTTP response can still contain malformed or unexpected data.

### 7. Mastery evidence
Submit the component, explicit state model, cancellation/stale-response handling, mock API, tests for all states and a short explanation of race-condition prevention.

### 8. References
- React, synchronising with effects: https://react.dev/learn/synchronizing-with-effects — free official documentation.
- MDN Fetch API: https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API — free reference.
- MDN AbortController: https://developer.mozilla.org/en-US/docs/Web/API/AbortController — free reference.
- React Testing Library: https://testing-library.com/docs/react-testing-library/intro/ — free official documentation.
- Testing Library async utilities: https://testing-library.com/docs/dom-testing-library/api-async/ — free official documentation.

## Day 13: Next.js rendering models, routing and data boundaries

**Study time:** 100–130 minutes  
**Prerequisites:** React components, async data fetching, HTTP caching and TypeScript.  
**Tools:** Node.js LTS, current supported Next.js release, editor, browser and test framework.

### Learning outcomes
1. Distinguish server and client components in the App Router model.
2. Choose a rendering strategy based on data freshness, interactivity and caching needs.
3. Implement route segments and dynamic parameters.
4. Keep secrets and privileged data access on the server.
5. Explain cache boundaries and revalidation behaviour.

### 1. Server and client components
In the Next.js App Router, components are server components by default. They can fetch data on the server and keep server-only dependencies away from the browser bundle. Client components are required for browser APIs, event handlers, local interactive state and effects. A client component can be nested inside a server component; the reverse boundary must be handled through serialisable props and composition.

Do not mark an entire application as client-side without a reason. Keep the interactive boundary as small as practical, but do not force server-only logic into a client component.

### 2. Rendering and data fetching
A page may be rendered on the server for each request, generated at build time, or cached/revalidated according to the framework version and configuration. Defaults can change between Next.js releases, so read the documentation for the installed version and configure cache behaviour explicitly.

Data freshness is a product requirement. A public course description may be cacheable; a learner's private grades must be scoped to the authenticated user and must not leak through shared caches.

### 3. Worked route design
A route such as /courses/[courseId] can render a public course page. The server component fetches public course metadata and lessons. A nested client component may handle enrolment interaction. The enrolment request still goes to a server endpoint that authenticates the learner and checks permission; hiding a button is not authorization.

### 4. Server/client security boundary
Never expose secret API keys or privileged database credentials through NEXT_PUBLIC variables or client bundles. Server-only modules should own privileged access. Validate route parameters and untrusted input. Use authenticated server-side data access for private student records and apply object-level authorization.

### 5. Guided lab
1. Create a Next.js App Router project.
2. Build a dynamic course route and server-render its public metadata.
3. Add a small client component for an interactive search or enrolment control.
4. Add a server-side data access module.
5. Add an authenticated route for private learner progress.
6. Inspect the production build output to identify client/server bundles.
7. Test that private data is never rendered for an unauthenticated or wrong-owner request.
8. Configure and test cache/revalidation for public and private data separately.

### 6. Independent practice
Build a course detail page with public metadata, private learner progress and an interactive lesson navigation component. Define which components execute on the server, which require the browser and how data crosses the boundary. Test stale public data, private cache isolation and unauthorized access.

### 7. Knowledge check
1. When is a client component required?  
   **Answer:** When using browser-only APIs, event handlers, interactive state or effects.
2. Why keep server-only data access on the server?  
   **Answer:** To prevent secrets and privileged operations from entering the client bundle.
3. Can a hidden enrolment button secure an API endpoint?  
   **Answer:** No. Authorization must be enforced on the server.
4. Why must private data have explicit cache handling?  
   **Answer:** Shared caching can leak one learner's data to another.
5. Are framework caching defaults guaranteed to remain the same across versions?  
   **Answer:** No. Verify the documentation for the installed Next.js version and configure intended behaviour.

### 8. Mastery evidence
Submit the Next.js project, route/component diagram, server/client boundary explanation, cache policy, production build inspection and tests for private-data isolation.

### 9. References
- Next.js App Router documentation: https://nextjs.org/docs/app — free official documentation.
- Next.js Server and Client Components: https://nextjs.org/docs/app/getting-started/server-and-client-components — free official documentation.
- Next.js data fetching and caching: https://nextjs.org/docs/app/building-your-application/data-fetching — free official documentation; verify current version behaviour.
- React documentation: https://react.dev/learn — free official documentation.

## Day 14: Responsive design, semantic HTML and WCAG accessibility

**Study time:** 100–130 minutes  
**Prerequisites:** HTML, CSS, React component architecture and browser developer tools.  
**Tools:** Browser, keyboard-only testing, screen reader where available, Lighthouse/axe and responsive viewport tools.

### Learning outcomes
1. Use semantic HTML to communicate structure and control purpose.
2. Implement keyboard-accessible navigation, forms and dialogs.
3. Explain focus order, visible focus and accessible names.
4. Evaluate colour contrast and non-colour status indicators.
5. Test responsive layouts and identify common WCAG 2.2 failures.

### 1. Accessibility is an engineering requirement
Accessibility is not a visual polish stage. It affects semantic structure, keyboard interaction, focus management, labels, error feedback and responsive behaviour. A page that looks correct with a mouse may still be unusable with a keyboard or screen reader.

Use native HTML controls when possible. A button already supports keyboard activation and focus semantics; a clickable div requires extra work and often remains incomplete.

### 2. Semantic structure and names
Use headings in a meaningful hierarchy, landmarks such as header/nav/main/footer, labels for form controls and buttons with clear accessible names. Images need alternative text based on their purpose: informative images need useful descriptions; decorative images should be ignored by assistive technology.

Do not use placeholder text as the only label. Placeholders disappear and may have poor contrast.

### 3. Keyboard and focus
All interactive controls must be reachable with a keyboard and have visible focus. Avoid positive tabindex values that create a confusing custom order. When opening a modal dialog, move focus inside, keep keyboard navigation within it, support Escape where appropriate, and restore focus to the trigger when it closes.

For asynchronous updates, announce important status messages with suitable live regions. Do not move focus unnecessarily after every small update.

### 4. Contrast and responsive design
Check text contrast against WCAG requirements for the relevant text size and use case. Do not convey success, error or selection by colour alone; combine colour with text, icon or shape. Responsive layouts should reflow at narrow widths without horizontal scrolling for ordinary content, except where two-dimensional layout is essential.

### 4. Worked example: accessible course enrolment form
A learner form has a text field for course search, a course selection control and an Enrol button. Use a visible label associated with the search input, a fieldset/legend for related choices, and a native button. When submission fails, show a textual error next to the relevant field and announce the update through an appropriate live region. Keep keyboard focus on a predictable control; do not rely only on a red border to communicate failure. On a narrow screen, let controls wrap to a single column without hiding labels or requiring horizontal scrolling.

### 5. Guided audit
1. Choose a course page or form.
2. Navigate the entire page using only Tab, Shift+Tab, Enter, Space and arrow keys where appropriate.
3. Confirm visible focus and logical order.
4. Inspect headings, landmarks, form labels and accessible names.
5. Run an automated axe/Lighthouse scan and classify each finding.
6. Test at narrow mobile widths and 200% zoom.
7. Check contrast for text, controls, focus indicators and status colours.
8. Test one screen-reader workflow if a screen reader is available.

Automated scanners detect only a subset of accessibility problems. Manual keyboard and assistive-technology testing remain necessary.

### 6. Independent practice
Remediate an inaccessible enrolment form and lesson-navigation menu. Submit before/after evidence, a keyboard test script, contrast measurements, responsive screenshots and a list of issues that require human judgement.

### 7. Knowledge check
1. Why use a native button instead of a clickable div?  
   **Answer:** Native buttons provide built-in keyboard, focus and accessibility semantics.
2. What is a visible focus indicator for?  
   **Answer:** It shows keyboard users which control will receive the next interaction.
3. Can colour alone communicate an error?  
   **Answer:** No. Add text or another non-colour indicator.
4. Does an automated accessibility scan prove WCAG conformance?  
   **Answer:** No. Automated tools detect only a subset of issues.
5. Why should a dialog restore focus when closed?  
   **Answer:** It returns the user to the context that opened the dialog and preserves keyboard navigation.

### 8. Mastery evidence
Submit an accessibility audit, remediation commit, keyboard test results, contrast measurements, responsive checks and a short explanation of remaining manual-test limitations.

### 9. References
- W3C Web Content Accessibility Guidelines (WCAG) 2.2: https://www.w3.org/TR/WCAG22/ — free W3C Recommendation.
- WAI-ARIA Authoring Practices Guide: https://www.w3.org/WAI/ARIA/apg/ — free W3C guidance.
- MDN Accessibility: https://developer.mozilla.org/en-US/docs/Web/Accessibility — free reference.
- axe-core: https://github.com/dequelabs/axe-core — open-source automated testing library; inspect current licence.
- WebAIM contrast checker: https://webaim.org/resources/contrastchecker/ — free tool.

## Day 15: Full-stack testing strategy and test automation

**Study time:** 100–130 minutes  
**Prerequisites:** React, REST APIs, database transactions, authentication and CI basics.  
**Tools:** Vitest/Jest, React Testing Library, API test client, PostgreSQL test database and Playwright.

### Learning outcomes
1. Distinguish unit, integration, contract and end-to-end tests.
2. Select test scope based on risk and failure mode.
3. Isolate external dependencies without hiding important integration defects.
4. Test authentication, authorization and object ownership.
5. Build a reliable CI test pipeline with reproducible test data.

### 1. Testing layers
- Unit tests check a small unit such as a pure function or service rule.
- Integration tests verify interactions between components such as repository and database.
- Contract tests verify that client/server interfaces remain compatible.
- End-to-end tests exercise a user workflow through the real application boundary.
- Performance and security tests address different non-functional risks.

A test pyramid is a heuristic: many fast focused tests, fewer integration tests and a smaller number of high-value end-to-end tests. Do not treat the exact proportions as a law.

### 2. What to test
Test behaviour and invariants rather than private implementation details. For an enrolment workflow, useful cases include:
- a valid learner enrols once;
- duplicate enrolment is handled consistently;
- unauthenticated access is rejected;
- a learner cannot enrol another user;
- a nonexistent course returns the documented error;
- concurrent requests do not create duplicate records.

A test that only checks that a button was clicked does not prove the server persisted the enrolment correctly.

### 3. Test doubles and isolation
Mocks and fakes help isolate a unit, but excessive mocking can produce tests that pass while real components fail together. Use a real test database for persistence integration, a contract test for API shape and end-to-end tests for critical user flows. Make the test environment deterministic and do not run tests against production data.

### 4. Worked test strategy
For a course API:
- unit: test validation and business rules;
- integration: test repository constraints and transaction rollback against PostgreSQL;
- contract: validate request/response against OpenAPI;
- end-to-end: register, sign in, enrol, open a lesson and submit an assignment;
- security: test IDOR, role escalation and unauthenticated access.

Each test should state the risk it addresses and the evidence it produces.

### 5. Guided lab
1. Write unit tests for a pure domain service.
2. Add repository integration tests using a disposable test database or Testcontainers.
3. Add API tests for success, validation error, authentication and authorization.
4. Add one Playwright user workflow.
5. Run tests in CI with fixed dependencies and seeded test data.
6. Capture screenshots or traces for failing browser tests.
7. Ensure tests clean up data and do not depend on execution order.

### 6. Independent practice
Design a test plan for assignment submission and grading. Include ownership checks, score boundaries, duplicate submissions, due dates, transaction failures and instructor permissions. Identify which cases belong in unit, integration, contract and end-to-end tests. Implement the highest-risk cases first.

### 7. Knowledge check
1. What does a unit test isolate?  
   **Answer:** A small unit of behaviour, often a function or service rule.
2. Why test against a real database in integration tests?  
   **Answer:** To catch SQL, constraint, transaction and ORM integration defects that mocks may hide.
3. What does a contract test verify?  
   **Answer:** That service interactions conform to an agreed request/response interface.
4. Does a passing UI test prove data persistence?  
   **Answer:** Not unless the test verifies the persisted result through the relevant application boundary.
5. Why keep end-to-end tests limited and focused?  
   **Answer:** They are slower and more failure-prone; use them for critical user journeys.

### 8. Mastery evidence
Submit a test pyramid, risk-to-test mapping, unit/integration/contract/e2e suites, CI output and a short analysis of coverage gaps. Include one example where a mock would have missed a real integration defect.

### 9. References
- Martin Fowler, Test Pyramid: https://martinfowler.com/articles/practical-test-pyramid.html — free engineering article.
- Playwright documentation: https://playwright.dev/docs/intro — free official documentation.
- React Testing Library: https://testing-library.com/docs/react-testing-library/intro/ — free documentation.
- Testcontainers: https://testcontainers.com/ — free project documentation.
- OpenAPI Specification: https://spec.openapis.org/oas/latest.html — free specification.

## Day 16: Docker images, containers, volumes and reproducible builds

**Study time:** 110–140 minutes  
**Prerequisites:** Linux process basics, command line, HTTP services, databases and environment variables.  
**Tools:** Docker Engine/Desktop or a compatible OCI container runtime, Docker Compose and terminal.

### Learning outcomes
1. Distinguish an image from a running container.
2. Explain image layers, build context and container process isolation.
3. Persist database data with volumes.
4. Connect services through container networks.
5. Build a multi-stage image and run services with least privilege.

### 1. Image and container
A container image is an immutable, layered filesystem plus metadata describing how to run a process. A container is a runtime instance of an image with its own process namespace, filesystem view, network configuration and resource limits. Containers share the host kernel; they are not full virtual machines.

A container should normally run one primary service process and use logs to stdout/stderr. Do not store persistent database data only in the writable container layer.

### 2. Dockerfile and build context
The build context is the set of files sent to the builder. A small context reduces build time and accidental inclusion of secrets. Use .dockerignore to exclude node_modules, build artefacts, local databases, .env files and private keys.

A Dockerfile defines build steps. Layer order affects cache reuse. Copy dependency manifests before application source when that allows dependency installation to be reused across code changes.

### 3. Worked example: multi-stage Node API
    FROM node:22-alpine AS build
    WORKDIR /app
    COPY package*.json ./
    RUN npm ci
    COPY . .
    RUN npm run build

    FROM node:22-alpine AS runtime
    WORKDIR /app
    ENV NODE_ENV=production
    COPY package*.json ./
    RUN npm ci --omit=dev
    COPY --from=build /app/dist ./dist
    USER node
    CMD ["node", "dist/server.js"]

This is an illustrative pattern; adapt the entry point and native dependencies to the project. Pin production images by digest where supply-chain reproducibility requires it, scan dependencies and avoid embedding secrets in build arguments or image layers.

### 4. Volumes and networks
A named volume persists data outside the container's writable layer. A container can be removed and recreated while the volume remains. Container networks provide service discovery; Compose services can reach each other by service name. Do not publish a database port to the public internet merely because another container needs access.

### 5. Guided lab
1. Containerize a small API.
2. Add PostgreSQL as a Compose service with a named volume.
3. Connect the API using the service DNS name and environment variables.
4. Add a health check and wait for database readiness before migrations.
5. Recreate the API container and verify data persists in the database volume.
6. Inspect image layers and reduce the build context with .dockerignore.
7. Run as a non-root user and verify file permissions.
8. Scan the image and document base-image and dependency versions.

### 6. Independent practice
Create a Compose project with API, database and optional Redis. Use a private internal network for database/cache and publish only the API port. Add health checks, resource limits, named volumes, environment variable documentation and a migration command. Demonstrate backup/restore of the database volume and explain why a volume is not itself a backup.

### 7. Knowledge check
1. What is the difference between an image and a container?  
   **Answer:** An image is a packaged template; a container is a running instance.
2. Why use a named volume for PostgreSQL?  
   **Answer:** It keeps database files across container replacement.
3. Do containers include their own kernel?  
   **Answer:** No. They share the host kernel while isolating processes and other resources.
4. Why use multi-stage builds?  
   **Answer:** To separate build dependencies from the smaller runtime image.
5. Is a persistent volume a backup?  
   **Answer:** No. It can be lost or corrupted with the host; backups require separate copies and restore tests.

### 8. Mastery evidence
Submit Dockerfile, Compose configuration, .dockerignore, image-size/build notes, non-root runtime proof, volume persistence test, backup/restore evidence and a network exposure diagram. Ensure no secrets are committed or embedded.

### 9. References
- Docker documentation: https://docs.docker.com/ — free official documentation.
- Dockerfile reference: https://docs.docker.com/reference/dockerfile/ — free official documentation.
- Docker Compose documentation: https://docs.docker.com/compose/ — free official documentation.
- OCI Image Specification: https://github.com/opencontainers/image-spec — open specification; inspect licence.
- OWASP Docker Security Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Docker_Security_Cheat_Sheet.html — free security guidance.

## Day 17: Kubernetes workloads, services and operational health

**Study time:** 110–140 minutes  
**Prerequisites:** Docker images, containers, networking, environment variables and HTTP health endpoints.  
**Tools:** kubectl, kind or minikube, container runtime and Kubernetes documentation.

### Learning outcomes
1. Explain the roles of Pods, Deployments, Services and ConfigMaps.
2. Distinguish readiness, liveness and startup probes.
3. Configure resource requests and limits.
4. Manage configuration and secrets without committing credentials.
5. Diagnose a failed rollout using Kubernetes status and logs.

### 1. Kubernetes objects
A Pod is the smallest deployable unit and may contain one or more tightly coupled containers. A Deployment manages a desired number of replica Pods and supports rollout/rollback. A Service provides a stable network abstraction for a set of Pods. ConfigMaps store non-sensitive configuration; Secrets are intended for sensitive values but still require secure cluster configuration, access control and encryption-at-rest considerations.

Do not assume a Kubernetes Secret is automatically encrypted simply because it is represented as a Secret object. Protect API access, RBAC and storage encryption, and never commit real credentials in manifests.

### 2. Health probes
- Startup probe gives a slow-starting application time to initialise.
- Readiness probe indicates whether a Pod should receive traffic.
- Liveness probe indicates whether the process should be restarted.

A readiness failure should normally remove the Pod from service endpoints without restarting it. A liveness probe that is too aggressive can create restart loops during normal load or dependency outages. Probe the application state that matters, not merely whether a TCP port is open.

### 3. Worked deployment model
A Deployment requests three replicas of a Nova API container. A ClusterIP Service selects Pods by labels and routes internal traffic. A readiness probe checks the API's readiness endpoint. A resource request informs scheduling; a limit constrains resource use. A rolling update gradually replaces old Pods according to the Deployment strategy.

The database should usually be a managed stateful service or a deliberately designed StatefulSet/storage arrangement, not an ephemeral Pod filesystem.

### 4. Guided lab with kind/minikube
1. Build a local API image and load it into the local cluster.
2. Create a Deployment with labels, replicas, requests and limits.
3. Create a Service and verify DNS/network access from another Pod.
4. Add readiness, liveness and startup probes as appropriate.
5. Add a ConfigMap for non-secret configuration.
6. Use a local-only placeholder Secret; do not use production credentials.
7. Perform a rolling update and observe rollout status.
8. Deliberately break the readiness path and inspect endpoints and Pod events.
9. Roll back the Deployment and document the recovery.

### 5. Independent practice
Deploy a two-service application with an API and worker. Define service discovery, health checks, resource budgets, graceful termination and configuration. Add a Pod disruption or rollout scenario and explain how the application handles in-flight work. Do not provision a paid cloud cluster without explicit budget approval.

### 6. Knowledge check
1. What does a Deployment manage?  
   **Answer:** Desired replicas and rollout state for Pods.
2. What is the difference between readiness and liveness?  
   **Answer:** Readiness controls whether traffic should be sent; liveness determines whether the container should be restarted.
3. Are Kubernetes Secrets automatically safe from cluster administrators?  
   **Answer:** No. RBAC, API access, encryption at rest and operational controls are still required.
4. Why set resource requests?  
   **Answer:** They inform scheduling and resource planning.
5. Why should a database not rely on a Pod's ephemeral filesystem?  
   **Answer:** Pod replacement can lose ephemeral data; persistent storage and backups must be designed separately.

### 7. Mastery evidence
Submit manifests, rollout history, readiness/liveness failure experiment, service discovery test, resource configuration and a security note for configuration/secrets. Include commands and cluster version.

### 8. References
- Kubernetes documentation: https://kubernetes.io/docs/ — free official documentation.
- Deployments: https://kubernetes.io/docs/concepts/workloads/controllers/deployment/ — free official documentation.
- Services: https://kubernetes.io/docs/concepts/services-networking/service/ — free official documentation.
- Probes: https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/ — free official documentation.
- kind: https://kind.sigs.k8s.io/ — free local cluster tool documentation.

## Day 18: Terraform and infrastructure as code

**Study time:** 100–130 minutes  
**Prerequisites:** Cloud resource concepts, command line, version control, networking and secret-management basics.  
**Tools:** Terraform CLI or OpenTofu, local provider or plan-only workflow, Git and editor. No paid cloud deployment is required.

### Learning outcomes
1. Explain declarative infrastructure as code.
2. Distinguish providers, resources, data sources, variables, outputs and modules.
3. Interpret plan and apply safely.
4. Explain state and why it contains sensitive infrastructure information.
5. Use modules and version constraints to improve repeatability.

### 1. Declarative infrastructure
Infrastructure as code describes desired resources in configuration. A provider translates configuration into API operations for a platform. Resources represent managed objects; data sources read existing information. Terraform compares configuration with state and observed provider data to produce a plan.

The plan is an intended set of changes, not a guarantee that the apply will succeed. External changes, permissions, quotas and provider behaviour can affect execution.

### 2. State is sensitive
State maps configuration resources to real infrastructure objects and may contain passwords, connection strings or other sensitive attributes. Protect state with access control, encryption, locking and backups. Do not commit production state files to a public repository. Marking a value sensitive affects display behaviour; it does not automatically remove the value from state.

### 3. Worked local-safe configuration
    terraform {
      required_version = ">= 1.6.0"
    }

    variable "service_name" {
      type    = string
      default = "nova-api-lab"
    }

    output "planned_service_name" {
      value = var.service_name
    }

This configuration creates no cloud resources. It demonstrates version constraints, a typed variable and an output. A real provider/resource example should be tested with a local provider, mock or plan-only configuration before any paid apply.

### 4. Plan/apply workflow
1. Format configuration.
2. Initialise providers and modules.
3. Validate syntax and configuration.
4. Review the plan.
5. Obtain explicit approval for cost-bearing or destructive changes.
6. Apply the reviewed plan.
7. Verify the real infrastructure and record outputs safely.
8. Destroy only disposable lab resources after confirming the target.

Never run an apply against a production account without an approved change plan and budget.

### 5. Guided lab
1. Create a Terraform/OpenTofu project with a typed variable and output.
2. Run fmt, init and validate.
3. Inspect plan output and confirm no cloud resource is created.
4. Add a local-only resource or mock provider if available.
5. Add a reusable module with input validation.
6. Store a sample secret through a safe local mechanism and verify it is not printed or committed.
7. Demonstrate state backup and recovery using disposable local state.

### 6. Independent practice
Design a reusable module interface for a web service, database and private network. Define variables, outputs, dependencies, tags and budget assumptions. Produce a plan-only review and identify resources that could incur cost or destroy data. Do not apply to a paid cloud account.

### 7. Knowledge check
1. What is a provider?  
   **Answer:** A plugin that manages resources through a platform or service API.
2. What does terraform plan show?  
   **Answer:** The proposed changes Terraform intends to make based on configuration, state and provider observations.
3. Why is state sensitive?  
   **Answer:** It can contain infrastructure identifiers and secret values.
4. Does sensitive=true guarantee a secret is absent from state?  
   **Answer:** No. It primarily controls display; state protection is still required.
5. When should apply be run?  
   **Answer:** After reviewing the plan and obtaining the required approval, especially for paid or destructive changes.

### 8. Mastery evidence
Submit a versioned IaC repository, module interface, validated plan, state-protection design, cost/destruction review and a written statement that no paid infrastructure was applied.

### 9. References
- Terraform documentation: https://developer.hashicorp.com/terraform/docs — free official documentation.
- Terraform language: https://developer.hashicorp.com/terraform/language — free official documentation.
- Terraform state: https://developer.hashicorp.com/terraform/language/state — free official documentation.
- OpenTofu documentation: https://opentofu.org/docs/ — free open-source project documentation.
- OWASP Secrets Management Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html — free security guidance.

## Day 19: Kafka event streams, partitions and delivery semantics

**Study time:** 110–140 minutes  
**Prerequisites:** Distributed systems basics, APIs, databases, asynchronous processing and idempotency.  
**Tools:** Local Kafka-compatible broker such as Apache Kafka in a disposable Compose environment, client library and test harness.

### Learning outcomes
1. Explain topics, partitions, brokers, producers and consumers.
2. Explain how partition keys affect ordering and parallelism.
3. Distinguish consumer groups, offsets and committed progress.
4. Compare at-most-once, at-least-once and effectively-once processing claims.
5. Design idempotent consumers and handle retries, poison messages and schema evolution.

### 1. Event-stream model
A producer writes records to a topic. A topic is divided into partitions, and records within one partition are ordered by offset. A partition is replicated across brokers according to the cluster configuration. A consumer group distributes partition assignments among its members; within one group, a partition is normally consumed by one member at a time.

Ordering is generally guaranteed within a partition, not globally across all partitions. A partition key influences which partition receives a record. Choosing a key is therefore a correctness and scalability decision.

### 2. Offsets and consumer progress
A consumer tracks offsets to record progress. Committing an offset before processing can lose work if the consumer crashes after commit but before the side effect. Committing after processing can lead to duplicate processing if the side effect succeeds but the commit fails. This is why consumers need idempotent processing and a deliberate offset strategy.

### 3. Worked example: enrolment event pipeline
A Course API publishes CourseEnrolled with event ID, learner ID, course ID, occurred-at time and schema version. A notification consumer sends a welcome message; an analytics consumer updates aggregate counts. The event key may be course ID or learner ID depending on the ordering requirement. If learner-specific events must be ordered, learner ID may be a better partition key.

The event must not contain unnecessary sensitive student information. Consumers should validate schema version and treat events as untrusted input.

### 4. Delivery semantics
- At-most-once: a message may be lost, but is not redelivered after the chosen commit point.
- At-least-once: messages are retried until acknowledged, so duplicates are possible.
- Exactly-once claims are scoped and depend on broker transactions, producer idempotence and how external side effects are integrated.

A Kafka transaction does not automatically make a database write or email delivery exactly once. Use an outbox pattern or idempotent consumer design for external side effects.

### 5. Guided lab
1. Start a local broker in a disposable development environment.
2. Create a topic with multiple partitions.
3. Produce course-enrolment events with keys.
4. Run a consumer group with two members and observe partition assignment.
5. Commit offsets before and after processing in separate experiments.
6. Simulate consumer restart and duplicate delivery.
7. Add an idempotency store keyed by event ID.
8. Test malformed/poison events and a retry/dead-letter policy.
9. Observe ordering within a partition and explain why cross-partition ordering is not guaranteed.

### 6. Independent practice
Build an outbox-backed event publisher for assignment submission. Persist the business change and outbox record in one database transaction, then publish asynchronously. Make the consumer idempotent and record processed event IDs. Test process crashes between publish and acknowledgement, duplicate delivery, schema evolution and retry exhaustion.

### 7. Knowledge check
1. Where is ordering guaranteed in a partitioned topic?  
   **Answer:** Within a single partition.
2. What is a consumer group?  
   **Answer:** A set of consumers cooperating to divide topic partitions.
3. Why can at-least-once delivery create duplicates?  
   **Answer:** A consumer may process a record successfully but fail before committing its offset.
4. Does Kafka exactly-once automatically cover email or database side effects?  
   **Answer:** No. External side effects need additional transactional/idempotency design.
5. Why choose a partition key carefully?  
   **Answer:** It affects ordering, partition distribution and consumer parallelism.

### 8. Mastery evidence
Submit topic/partition design, producer and consumer code, offset/commit strategy, idempotency tests, failure-injection results and an outbox design. Explain exactly which guarantees your implementation provides and which it does not.

### 9. References
- Apache Kafka documentation: https://kafka.apache.org/documentation/ — free official documentation.
- Kafka design documentation: https://kafka.apache.org/documentation/#design — free official technical overview.
- Confluent event-driven architecture patterns: https://developer.confluent.io/patterns/ — free educational materials; vendor-specific guidance.
- Debezium outbox event router: https://debezium.io/documentation/reference/stable/transformations/outbox-event-router.html — free official documentation.

## Day 20: GitOps integration capstone and operational defense

**Study time:** 2–4 study sessions plus a 15–20 minute defense  
**Prerequisites:** REST/API design, authentication, testing, containers, Kubernetes, IaC and event-stream fundamentals.  
**Tools:** Git, local container runtime, local Kubernetes cluster if available, CI runner and documentation editor. No paid cloud deployment is required.

### Learning outcomes
1. Integrate API, persistence, tests, containers and deployment configuration.
2. Define a Git-based deployment promotion and rollback process.
3. Demonstrate secure configuration and secret handling.
4. Produce operational runbooks, health checks and observability evidence.
5. Defend architecture and reliability decisions with reproducible evidence.

### 1. Capstone brief
Build a small learning-platform service that supports course catalogue reads, learner enrolment, assignment submission and one asynchronous event flow. The project should demonstrate a coherent system rather than a collection of unrelated technology demos.

### 2. Required architecture
Include:
- HTTP API with a versioned contract;
- authentication and object-level authorization;
- relational persistence with transaction boundaries;
- cache only where justified by a measured or documented need;
- container image and local orchestration;
- CI pipeline for lint, tests, build and security checks;
- version-controlled deployment manifests or IaC;
- one asynchronous event workflow with idempotent consumer;
- structured logs, metrics and health/readiness checks.

A technology is not mandatory merely because it appears in the list. If a component is unnecessary, justify its exclusion.

### 3. GitOps workflow
A GitOps workflow treats version-controlled desired state as the source for deployment. A typical process:
1. developer opens a pull request;
2. CI runs tests, static checks and image build;
3. reviewed changes are merged;
4. a versioned image and deployment manifest are promoted;
5. an environment reconciles actual state toward the approved desired state;
6. rollout health is observed;
7. rollback reverts to a known-good revision.

Separate development, staging and production configuration. Do not store secrets in Git manifests; use an appropriate secret-management integration.

### 4. Reliability and security evidence
Demonstrate:
- liveness and readiness checks;
- resource requests/limits where Kubernetes is used;
- graceful shutdown and database migration policy;
- backup and restore test for persistent data;
- authorization tests for private records;
- rate limiting and safe error handling;
- event duplicate handling;
- observability for one failed request;
- rollback or recovery procedure.

### 5. Guided build
1. Define the service contract and architecture diagram.
2. Implement core API and database schema.
3. Add authentication and authorization tests.
4. Containerize the application and local database.
5. Add CI with unit, integration and end-to-end tests.
6. Add deployment manifests and secret-handling documentation.
7. Add event producer/consumer and idempotency.
8. Add health endpoints, structured logs and metrics.
9. Simulate one failed deployment or dependency outage.
10. Demonstrate rollback and document the evidence.

### 6. Assessment rubric
| Criterion | Weight | Evidence |
|---|---:|---|
| API and domain correctness | 20% | Contract, invariants and tests |
| Security and data integrity | 20% | AuthZ, validation, transactions and secret handling |
| Build/deployment automation | 20% | CI, container build, GitOps flow and rollback |
| Reliability and observability | 20% | Health checks, fault tests, logs/metrics and runbooks |
| Technical explanation and reproducibility | 20% | Documentation, setup, oral defense and limitations |

A polished demo cannot compensate for insecure access control, missing data integrity or a non-reproducible build.

### 7. Oral defense
Present the architecture, demonstrate one learner workflow, show the CI pipeline and explain one failure-recovery scenario. Be prepared to answer:
- Why did you choose these service boundaries?
- How do you prevent duplicate enrolment and event processing?
- What happens if the database or broker is unavailable?
- How are secrets and private student records protected?
- How can another engineer reproduce and roll back the deployment?

### 8. Independent practice and extension
Add one production-quality improvement that was not required in the guided build, such as optimistic concurrency for course updates, a transactional outbox, an accessibility improvement or a measurable observability dashboard. State the problem, acceptance criteria and test evidence. Do not add a new cloud dependency merely for novelty.

### 9. Knowledge check
1. What is the purpose of GitOps?  
   **Answer:** To use version-controlled desired state and automated reconciliation as the deployment source of truth.
2. Why should secrets not be committed in manifests?  
   **Answer:** Git history is durable and widely replicated; secret values require dedicated access control and rotation.
3. What does a readiness check protect?  
   **Answer:** It prevents traffic from being sent to an instance that is not ready to serve requests.
4. Why is rollback more than reverting a container image?  
   **Answer:** Database migrations, event schemas and external side effects may not be backward-compatible.
5. What is the difference between delivery and deployment?  
   **Answer:** Continuous delivery keeps changes releasable; continuous deployment automatically releases qualifying changes to production.

### 8. Mastery evidence
Submit source repository, versioned API contract, database migrations, tests, container configuration, CI pipeline, deployment manifests, event design, runbooks, threat model, cost assumptions and oral-defense notes. Include exact reproduction steps and known limitations.

### 9. References
- OpenGitOps principles: https://opengitops.dev/ — open principles and guidance.
- Argo CD documentation: https://argo-cd.readthedocs.io/ — free official documentation.
- Flux documentation: https://fluxcd.io/flux/ — free official documentation.
- Kubernetes documentation: https://kubernetes.io/docs/ — free official documentation.
- OWASP Application Security Verification Standard: https://owasp.org/www-project-application-security-verification-standard/ — free security standard.

## Final assessment
Submit source, tests, architecture/API diagrams, setup instructions, security notes, cost assumptions and an oral defense. Never deploy paid cloud resources without explicit budget approval### 3. Worked example: release and rollback
A learner-enrolment API change is merged after CI passes. The pipeline builds an immutable image tagged with the commit SHA, scans it, and publishes it. A reviewed deployment manifest references that exact image digest. The staging environment reconciles to the new manifest and runs smoke tests. After approval, production is promoted to the same digest. If readiness checks fail, the deployment controller rolls back to the previous known-good manifest. If the release included a database migration, the team must also verify backward compatibility; reverting an image alone does not undo an irreversible schema change.

.