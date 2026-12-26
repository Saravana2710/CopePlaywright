import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { loginCredentials } from '../data/loginCredentials';

test.describe('Login', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    // 1. Open the CURA homepage and verify its title.
    await loginPage.openHomePage();
    // 2. Click Make Appointment and verify the login form is ready.
    await loginPage.openLoginPage();
  });

  test('Negative: reject an unknown username with the valid demo password', async ({ page }) => {
    // 3. Submit an unknown username with the valid demo password.
    await loginPage.login(loginCredentials.invalid.username, loginCredentials.valid.password);

    // Verify the failed login stays on the login page and exposes the error.
    await expect(page).toHaveURL(/profile\.php#login$/);
    await expect(loginPage.loginError).toContainText(loginCredentials.errorMessage);
    await expect(page.getByRole('button', { name: 'Book Appointment' })).toBeHidden();
  });
});