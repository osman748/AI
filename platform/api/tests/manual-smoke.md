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
6. Submit lesson evidence and have an instructor accept it using section 6 below; confirm a certificate request is rejected until every published lesson has instructor-accepted evidence.
7. Confirm audit events are written for enrolment, lesson progress, quiz attempts, evidence, submissions and grading.

## 6. Lesson evidence and instructor review

1. As an enrolled learner, submit a `PRACTICAL`, `PROOF` or `REFLECTION` item to `POST /api/lessons/:lessonId/evidence` with at least 20 characters.
2. Confirm the response is persisted and appears in `GET /api/me/evidence` after signing out and back in.
3. Confirm an un-enrolled learner receives HTTP 403 and a learner cannot call instructor evidence routes.
4. As an instructor, inspect `GET /api/instructor/evidence`, then review an item using `PATCH /api/instructor/evidence/:evidenceId/review` with `ACCEPTED`, `RETURNED` or `REVIEWED`, feedback and optional score.
5. Confirm the learner sees the review status, feedback and score in the classroom. An accepted artifact is instructor-accepted evidence, not an automatic course-level mastery or degree award.

## 7. Private object-storage upload and download

With a disposable PDF named `sample.pdf`, test the full signed-upload lifecycle. The API signs short-lived S3-compatible URLs; browser clients never receive the storage credential.

```sh
SIZE=$(wc -c < sample.pdf | tr -d ' ')
ASSET=$(curl -fsS -X POST "$API/api/files" -H "Authorization: Bearer $TOKEN" -H 'Content-Type: application/json' -d '{"fileName":"sample.pdf","contentType":"application/pdf","sizeBytes":'"$SIZE"'}')
FILE_ID=$(printf '%s' "$ASSET" | jq -r '.asset.id')
UPLOAD=$(curl -fsS -X POST "$API/api/files/$FILE_ID/upload-url" -H "Authorization: Bearer $TOKEN")
UPLOAD_URL=$(printf '%s' "$UPLOAD" | jq -r '.uploadUrl')
curl -fsS -X PUT "$UPLOAD_URL" -H 'Content-Type: application/pdf' --data-binary @sample.pdf
curl -fsS -X POST "$API/api/files/$FILE_ID/confirm" -H "Authorization: Bearer $TOKEN"
DOWNLOAD=$(curl -fsS "$API/api/files/$FILE_ID/download-url" -H "Authorization: Bearer $TOKEN")
DOWNLOAD_URL=$(printf '%s' "$DOWNLOAD" | jq -r '.downloadUrl')
curl -fsS "$DOWNLOAD_URL" -o downloaded.pdf
cmp sample.pdf downloaded.pdf
curl -fsS -X DELETE "$API/api/files/$FILE_ID" -H "Authorization: Bearer $TOKEN"
```

- Confirm an unexpired signed URL works only for its intended method/object and expires after 15 minutes.
- Confirm another learner receives HTTP 403 for upload-url, confirm, download-url and delete operations.
- Confirm the bucket remains private and no S3 credentials appear in API responses, browser bundles or logs.

## 8. Research

- Search Crossref only, Semantic Scholar only, then both.
- Confirm a Semantic Scholar failure does not suppress successful Crossref results.
- Save a research note while signed in, refresh the page and verify the note is still available from the account.
- Confirm the Semantic Scholar API key is stored only in the API environment, never in browser JavaScript or frontend build variables.

This checklist is a manual acceptance plan; it has not been executed against a live deployment yet.
