import { Page } from "@playwright/test";

export class NavigateTo {
  private readonly page: Page;
  constructor(page: Page) {
    this.page = page;
  }
  public async goToLoginPage() {
    await this.page.goto("http://localhost:4200/login");
  }
}
