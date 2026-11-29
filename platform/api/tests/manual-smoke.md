# Nova API smoke-test checklist

Run after the API and PostgreSQL are deployed. Use a disposable test account and do not put real passwords in shell history.

Set:
- `API=https://your-api-host.example`
- `EMAIL=your-test-address@example.com`
- `PASSWORD` to a strong test password of at least 12 characters.

## 1. Liveness and database readiness

```sh
curl -fsS "$API/api/health"
curl -fsS "$API/api/health/ready"
```

## 2. Register and sign in

```sh
curl -fsS -X POST "$API/api/auth/register" \
  -H 'Content-Type: application/json' \
  -d '{"name":"Nova Test Learner","email":"'"$EMAIL"'","password":"'"$PASSWORD"'"}'
```

Copy the returned token into a shell variable (do not commit it):

```sh
TOKEN='paste-test-token-here'
curl -fsS "$API/api/auth/me" -H "Authorization: Bearer $TOKEN"
```

## 3. Course enrolment and progress

```sh
curl -fsS "$API/api/courses"
curl -fsS -X POST "$API/api/courses/year-1-programming-foundations/enroll" \
  -H "Authorization: Bearer $TOKEN"
curl -fsS "$API/api/me/courses" -H "Authorization: Bearer $TOKEN"
curl -fsS -X POST "$API/api/courses/year-1-programming-foundations/lessons/1/complete" \
  -H "Authorization: Bearer $TOKEN"
curl -fsS "$API/api/me/progress" -H "Authorization: Bearer $TOKEN"
curl -fsS -X DELETE "$API/api/courses/year-1-programming-foundations/lessons/1/complete" \
  -H "Authorization: Bearer $TOKEN"
```

## 4. Role and privacy checks

- A learner token must receive HTTP 403 from `POST /api/instructor/courses`.
- A learner token must not see correct answers in `GET /api/courses/:courseId/quizzes`.
- A learner must not read another learner's submissions or research notes.
- A learner must not grade submissions or inspect instructor-only quiz attempt records.
- A revoked/deleted account must no longer authenticate after the next request.
- Invalid, expired and missing tokens must receive HTTP 401.

## 5. Quiz and assignment checks

After granting a trusted test account the instructor role through the documented database procedure:
1. Create a course, published lesson, assignment and MCQ quiz through the instructor endpoints.
2. Confirm the learner can only access published content after enrolling.
3. Submit a quiz with correct and incorrect answers; verify score, total points and attempt limit.
4. Submit an assignment as a learner.
5. Grade it as an instructor and confirm the learner sees the grade and feedback.
6. Confirm audit events are written for enrolment, lesson progress, quiz attempts, submissions and grading.

## 6. Research

- Search Crossref only, Semantic Scholar only, then both.
- Confirm a Semantic Scholar failure does not suppress successful Crossref results.
- Save a research note while signed in, refresh the page and verify the note is still available from the account.
- Confirm the Semantic Scholar API key is stored only in the API environment, never in browser JavaScript or frontend build variables.

This checklist is a manual acceptance plan; it has not been executed against a live deployment yet.
