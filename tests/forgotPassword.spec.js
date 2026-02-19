import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { ForgotPasswordPage } from '../pages/forgotPasswordPage';

test('Forgot Password Flow', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const forgotPage = new ForgotPasswordPage(page);

  await loginPage.goto();
  await loginPage.clickForgotPassword();

  await forgotPage.resetPassword("test@gmail.com");

  await expect(forgotPage.successMessage).toBeVisible();
});
