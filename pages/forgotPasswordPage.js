import { BasePage } from './basePage';

export class ForgotPasswordPage extends BasePage {
  constructor(page) {
    super(page);

    this.emailInput = page.locator('input[name="email"]');
    this.resetButton = page.getByRole('button', { name: 'Send reset link' });
    this.successMessage = page.getByRole('heading', { name: 'Check your Email' });
  }

  async enterEmail(email) {
    await this.type(this.emailInput, email);
  }

  async clickReset() {
    await this.click(this.resetButton);
  }

  async resetPassword(email) {
    await this.emailInput.waitFor({ state: 'visible' });
    await this.enterEmail(email);
    await this.clickReset();
  }
}
