// @ts-check
import { test, expect } from "@playwright/test";
import { faker } from "@faker-js/faker";
import { LoginPage } from "../class/LoginPage";
test("has title", async ({ page }) => {
  await page.goto("http://localhost:4200/");

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test("get started link", async ({ page }, testInfo) => {
  await page.goto("http://localhost:4200/");

  const name = "Julian";

  await page.locator("id=name").fill(name);
  await page.locator("id=last_name").fill(faker.person.lastName());

  /* Usando XPATH,  */
  await page
    .locator("xpath=//label[contains(., 'Email')]/following-sibling::input")
    .fill(faker.internet.email());

  await page
    .locator(
      "xpath=//tbody[@id='hobbies']//td[container(.,'Producto 1')]/ancestor::tr//td[3]",
    )
    .click();

  await page
    .locator("id=picture")
    .setInputFiles("tests/fixtures/profile-pic.png");

  await testInfo.attach("register", {
    body: await page.screenshot(),
    contentType: "image/png",
  });

  await page.screenshot({ path: "screenshots/example.png", fullPage: true });

  const [summaryPage] = await Promise.all([
    page.waitForEvent("popup"),
    page.locator("id=submit").click(),
  ]);

  await summaryPage.waitForLoadState();

  /* ASERCIONES */
  // Expects page to have a heading with the name of Installation.
  await expect(
    summaryPage.getByRole("heading", { name: "Installation" }),
  ).toBeVisible();
});

test("POM", async ({ page }) => {

  const loginPage = new LoginPage(page);

});
