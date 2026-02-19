import { test, expect } from '@playwright/test';
import { SignupPage } from '../pages/signupPage';
import { LoginPage } from '../pages/loginPage';

test('Valid Signup Test', async ({ page }) => {
  const signupPage = new SignupPage(page);

  await signupPage.goto();

  const loginPage = new LoginPage(page);
  
    await loginPage.clickCreateNew();

  const email = `test${Date.now()}@gmail.com`;

  await signupPage.signup(
    "Amal Test",
    email,
    "TestOrg",
    "Password123"
  );

  await expect(signupPage.successMessage).toBeVisible();
});
