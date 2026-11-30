import { test, expect } from "@playwright/test";

test("learner can browse, enrol and find a programme", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Python environment and first program" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Classroom" })).toHaveClass(/active/);
  await page.getByRole("button", { name: "Course catalogue" }).click();
  const course = page.locator(".course-card").filter({ hasText: "Computation and Language Engineering" });
  await expect(course).toBeVisible();
  await course.getByRole("button", { name: /Enrol/ }).click();
  await page.getByRole("button", { name: "My learning" }).click();
  await expect(page.locator(".course-card").filter({ hasText: "Computation and Language Engineering" })).toBeVisible();
});

test("assessment centre clearly requires an account", async ({ page }) => {
  await page.goto("/");
  await page.locator(".sidebar nav").getByRole("button", { name: /Assessments/ }).click();
  await expect(page.getByRole("heading", { name: "Sign in required" })).toBeVisible();
});
