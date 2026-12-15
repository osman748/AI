import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const marker = JSON.parse(await readFile("docs/curriculum/PROVISIONAL-RELEASE-2026-12-15.json", "utf8"));
assert.equal(marker.releaseId, "nova-provisional-language-release-2026-12-15");
assert.equal(marker.ownerAuthorized, true);
assert.ok(["approved_pending_quota_reset", "published"].includes(marker.releaseStatus));
if (marker.releaseStatus === "published") {
  assert.ok(marker.publishedAt, "Completed release must record publication time.");
  assert.ok(marker.workflowRunUrl, "Completed release must record the successful workflow run.");
}
assert.equal(marker.expectedPublishedCourses, 87);
assert.equal(marker.existingPublishedCourses, 68);
assert.equal(marker.newSupplementalCourses, 19);
assert.equal(marker.languageCourses, 18);
assert.equal(marker.dailyLanguageLessons, 360);
assert.equal(marker.dailySupplementalLessons, 380);
assert.equal(marker.prerequisiteEdges, 80);
assert.equal(marker.productionSnapshot.status, "ready");
assert.equal(marker.productionSnapshot.branchId, "br-soft-bird-bdveqj81");
assert.equal(marker.productionSnapshot.parentBranchId, "br-royal-credit-bdpabqd1");
assert.equal(marker.productionSnapshot.protected, false);
assert.equal(marker.notBefore, "2027-01-01T00:15:00Z");
assert.ok(marker.releaseConstraints.some(value => value.includes("real-evidence intake remains disabled")));
const workflow = await readFile(".github/workflows/nova-provisional-release-after-quota-reset.yml", "utf8");
assert.ok(workflow.includes('cron: "15 0 1-7 1 *"'), "Release must wait for the January free-tier reset window.");
assert.ok(workflow.includes("marker.notBefore"), "Release workflow must enforce the not-before timestamp.");
assert.ok(workflow.includes("npm run db:preflight-provisional-release"), "Release workflow must preflight existing ownership and learner activity.");
assert.ok(workflow.includes("npm run db:import-curricula"), "Release workflow must import the staged curricula.");
assert.ok(workflow.includes("npm run db:audit-provisional-staged"), "Release workflow must audit all staged records before publication.");
assert.ok(workflow.includes("npm run db:publish-provisional-curricula"), "Release workflow must atomically publish the staged inventory.");
assert.ok(workflow.includes("npm run db:audit-curricula"), "Release workflow must audit production after import.");
assert.ok(workflow.includes("Confirm production database is accepting connections"), "Release workflow must test the database connection before import.");
assert.ok(!/^\s*push:/m.test(workflow), "Release workflow must not trigger immediately on merge.");
console.log("PASS: explicit one-time provisional release marker, inventory, snapshot, no-upgrade constraints and delayed production workflow.");
