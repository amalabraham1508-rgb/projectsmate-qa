import { BasePage } from './basePage';

export class SignupPage extends BasePage {
  constructor(page) {
    super(page);

    this.nameInput = page.locator('input[name="name"]');
    this.emailInput =page.locator('input[name="email"]');
    this.orgInput = page.locator('input[name="organisationName"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.createAccountBtn = page.locator('button[type="submit"]');
    this.successMessage = page.getByText('User Created');
  }

  async goto() {
    await this.navigate('https://architect-testing.projectsmate.com/login');
  }

  async fillSignupForm(name, email, org, password) {
    await this.type(this.nameInput, name);
    await this.type(this.emailInput, email);
    await this.type(this.orgInput, org);
    await this.type(this.passwordInput, password);
  }

  async submit() {
    await this.click(this.createAccountBtn);
  }

  async signup(name, email, org, password) {
    await this.fillSignupForm(name, email, org, password);
    await this.submit();
  }
}
