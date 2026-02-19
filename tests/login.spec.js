import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';

test('Invalid Login Test', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login("wrong@gmail.com", "wrongpass");

  await expect(loginPage.errorMessage).toBeVisible();
});


test('Valid Login Test', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login("amal.abraham1508@gmail.com", "Amalktu@123");

  await expect(loginPage.errorMessage).toBeUndefined;
});
