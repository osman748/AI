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


test("learner can use interactive digital-logic and calculus workspaces", async ({ page }) => {
  await page.route("**/api/courses", route => route.fulfill({ json: { courses: [{
    id: "course-y1",
    slug: "year-1-programming-foundations",
    year: 1,
    title: "Programming Foundations",
    description: "Foundational Python, logic and calculus.",
    lessons: [
      { id: "lesson-logic", title: "Boolean algebra and truth tables", summary: "Evaluate Boolean gates.", body: "## Boolean logic\n\nPredict each gate output before testing." },
      { id: "lesson-calculus", title: "Calculus I for computing — functions, limits and continuity", summary: "Explore polynomial functions and derivatives.", body: "## Polynomial functions\n\nUse the power rule to derive a polynomial." }
    ]
  }] } }));
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Boolean algebra and truth tables" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Boolean gate simulator" })).toBeVisible();
  await page.getByLabel("Logic gate").selectOption("XOR");
  await page.getByRole("button", { name: "0 · LOW" }).first().click();
  await expect(page.locator(".logic-output")).toContainText("1 · HIGH");
  await page.getByRole("button", { name: /Calculus I for computing/ }).click();
  await expect(page.getByRole("heading", { name: "Polynomial and derivative workspace" })).toBeVisible();
  await page.getByLabel("Polynomial coefficients").fill("1, 0, -4, 1");
  await page.getByLabel("Evaluate at x").fill("2");
  await expect(page.locator(".math-results")).toContainText("f(2) = 1");
  await expect(page.locator(".math-results")).toContainText("f′(2) = 8");
});

test("assessment centre clearly requires an account", async ({ page }) => {
  await page.goto("/");
  await page.locator(".sidebar nav").getByRole("button", { name: /Assessments/ }).click();
  await expect(page.getByRole("heading", { name: "Sign in required" })).toBeVisible();
});
