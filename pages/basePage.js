export class BasePage {
  constructor(page) {
    this.page = page;
  }

  async navigate(url) {
    await this.page.goto(url);
  }

  async click(locator) {
    await locator.click();
  }

  async type(locator, value) {
    await locator.type(value);
  }

  async getText(locator) {
    return await locator.textContent();
  }

  async waitForElement(locator) {
    await locator.waitFor();
  }
}
