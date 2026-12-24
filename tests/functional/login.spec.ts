import { test, expect } from "@playwright/test";

test.describe("Login Functionality", () => {
  test.beforeEach("Goto Login page", async ({ page }) => {
    //Launch URL and assert the home page
    await page.goto("https://katalon-demo-cura.herokuapp.com/");
    await expect(page).toHaveTitle("CURA Healthcare Service");

    // Make appointment positive test case
    await page.getByRole("link", { name: "Make Appointment" }).click();
  });

  test("Login Successfully", async ({ page }) => {
    await page.getByLabel("Username").fill("John Doe");
    await page.getByLabel("Password").fill("ThisIsNotAPassword");
    await page.getByRole("button", { name: "Login" }).click();
    await page.getByRole("button", { name: "Book Appointment" }).click();
    await expect(page.locator("h2")).toContainText("Make Appointment");
    //book appointment
    await page.getByRole("cell", { name: "30" }).nth(1).click();
    await page.getByRole("button", { name: "Book Appointment" }).click();
    await page.getByRole("link", { name: "Go to Homepage" }).click();
  });

  test("Login negative test case ", async ({ page }) => {
    //Launch URL and assert the home page
    await page.getByLabel("Username").fill("fgsf");
    await page.getByLabel("Password").click();
    await page.getByLabel("Password").fill("sdgfsfdf");
    await page.getByRole("button", { name: "Login" }).click();
    await expect(page.locator("#login")).toContainText("Login failed! Please ensure the username and password are valid.");
    await expect(page).toHaveTitle("CURA Healthcare Service");

    // Make appointment negative test case
    await page.getByRole("link", { name: "Make Appointment" }).click();
    await page.getByLabel("Username").fill("john doe");
    await page.getByLabel("Password").fill("ThisIsNotAPassword");
    await page.getByRole("button", { name: "Login" }).click();
    await expect(page.locator("#login")).toContainText("Login failed! Please ensure the username and password are valid.");
  });
});
