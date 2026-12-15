# Nova startup data-transfer reduction

The curriculum importer now separates lightweight ownership/activity headers from full instructional content. It fetches lesson bodies, summaries and detailed assessment records only for rows explicitly marked repository-managed. Legacy and instructor-owned rows are represented by IDs, positions, ownership flags and learner-activity counts, so a routine deployment does not transfer every lesson body merely to decide that it must leave the row untouched.

The production curriculum audit now selects only the fields needed to validate lesson assessments, course-level quizzes and published assignments. It no longer fetches full lesson bodies or unrelated course/assignment fields.

These changes reduce avoidable Neon public-network transfer during API startup. They do not change course content, publication decisions, learner records or the schema. The disposable PostgreSQL integration test and full CI suite remain the release checks.
