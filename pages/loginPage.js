import { BasePage } from './basePage';

export class LoginPage extends BasePage {
  constructor(page) {
    super(page);

    this.emailInput = page.locator('input[name="email"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginBtn = page.getByRole('button', { name: 'Login' });
    this.googleSignInBtn = page.getByRole('button', { name: 'Sign in with Google' });
    this.forgotPasswordLink = page.getByRole('link', { name: 'Forgot password?' });
    this.errorMessage = page.getByText('Invalid email or password.');
    this.createAccount = page.getByText('Create new account');


  }

  async goto() {
    await this.navigate('https://architect-testing.projectsmate.com/login');
  }

  async login(email, password) {
    await this.type(this.emailInput, email);
    await this.type(this.passwordInput, password);
    await this.click(this.loginBtn);
  }

  async clickGoogleSignIn() {
    await this.click(this.googleSignInBtn);
  }

  async clickForgotPassword() {
    await this.click(this.forgotPasswordLink);
  }

  async clickCreateNew() {
    await this.click(this.createAccount);
  }
}
