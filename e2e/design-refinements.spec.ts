import { expect, test } from "@playwright/test";

test("Parent Diary identifies sample records in the demo account", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Open sample parent account" }).click();
  await page.getByRole("tab", { name: "Diary tab" }).click();
  await expect(page.getByText("Sample diary · preview records only", { exact: true })).toBeVisible();
});

test("teacher update starts clean, opens manual entry intentionally, and labels local check-in", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Open sample teacher workspace" }).click();

  const quickNote = page.getByRole("textbox", { name: "Whole class update note" });
  await expect(quickNote).toHaveValue("");
  await expect(quickNote).toHaveAttribute("placeholder", /Example: Today we explored the force of gravity/);
  await expect(page.getByRole("textbox", { name: "Manual class diary entry" })).toBeHidden();
  await page.getByRole("button", { name: "Open manual entry" }).click();
  await expect(page.getByRole("textbox", { name: "Manual class diary entry" })).toBeVisible();

  await page.getByRole("button", { name: "Check-in" }).click();
  await page.getByRole("button", { name: "Open sample syllabus tracker" }).click();
  await expect(page.getByText("Syllabus tracker", { exact: true })).toBeVisible();
  await expect(page.getByText("TEACHER WORKSPACE · SAMPLE", { exact: true })).toBeVisible();

  await page.goBack();
  const markPresent = page.getByRole("button", { name: "Mark present" });
  await expect(markPresent).toBeVisible();
  const warning = page.getByText(/Preview only — not recorded/);
  await expect(warning).toBeVisible();
  const [warningBox, actionBox] = await Promise.all([warning.boundingBox(), markPresent.boundingBox()]);
  expect(warningBox).not.toBeNull();
  expect(actionBox).not.toBeNull();
  expect(Math.abs((warningBox?.y ?? 0) - (actionBox?.y ?? 0))).toBeLessThan(180);
  await markPresent.click();
  await expect(page.getByText(/marked present in this local preview/i)).toBeVisible();
});

test("admin demo notice persists through sections and Requests copy fits a phone", async ({ page }) => {
  await page.setViewportSize({ width: 1365, height: 900 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open sample admin portal" }).click();

  const banner = page.getByTestId("admin-preview-banner");
  await expect(banner).toBeVisible();
  await expect(banner).toContainText(/Synthetic sample data only/i);
  for (const label of ["Faculty", "Students", "Diary submissions", "Timetable", "Requests", "Fees", "Syllabus", "Announcements", "Overview"]) {
    await page.getByRole("button", { name: label, exact: true }).first().click();
    await expect(banner, `demo notice remains visible in ${label}`).toBeVisible();
  }

  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page.getByRole("button", { name: "Requests", exact: true }).last().click();
  const subtitle = page.getByTestId("admin-requests-subtitle");
  await expect(subtitle).toBeVisible();
  const subtitleFits = await subtitle.evaluate((element) => {
    const style = getComputedStyle(element);
    return element.scrollWidth <= element.clientWidth + 1 && style.whiteSpace !== "nowrap";
  });
  expect(subtitleFits, "Requests description should wrap instead of clipping").toBe(true);
  const documentWidth = await page.evaluate(() => Math.max(document.documentElement.scrollWidth, document.body.scrollWidth));
  expect(documentWidth).toBeLessThanOrEqual(390);
});

test("admin mobile timetable lets staff jump to any day without content escaping its panel", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open sample admin portal" }).click();
  await page.getByRole("button", { name: "Timetable", exact: true }).click();

  const banner = page.getByTestId("admin-preview-banner");
  const panel = page.getByTestId("admin-timetable-panel");
  await expect(banner).toBeVisible();
  await expect(page.getByText("All six days are available in the selected-day agenda below.")).toBeVisible();

  await page.getByRole("button", { name: "Select Sat 19 December 2026 agenda" }).click();
  await expect(page.getByRole("button", { name: /Doubt clearing\. Show lesson details/ })).toBeVisible();
  await page.getByRole("button", { name: "Select Tue 15 December 2026 agenda" }).click();
  const lastLesson = page.getByRole("button", { name: /Electrostatics\. Show lesson details/ });
  await expect(lastLesson).toBeVisible();

  const [panelBox, lessonBox] = await Promise.all([panel.boundingBox(), lastLesson.boundingBox()]);
  expect(panelBox).not.toBeNull();
  expect(lessonBox).not.toBeNull();
  expect((panelBox?.bottom ?? 0)).toBeGreaterThanOrEqual((lessonBox?.bottom ?? 0) - 1);
  const documentWidth = await page.evaluate(() => Math.max(document.documentElement.scrollWidth, document.body.scrollWidth));
  expect(documentWidth).toBeLessThanOrEqual(390);
  await expect(banner).toBeVisible();
});
