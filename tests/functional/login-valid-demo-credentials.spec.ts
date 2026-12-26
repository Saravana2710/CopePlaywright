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

  test('Positive: login with valid demo credentials', async ({ page }) => {
    // 3. Enter the valid demo username and password, then submit.
    await loginPage.login(loginCredentials.valid.username, loginCredentials.valid.password);

    // Verify successful navigation to the appointment view.
    await expect(page).toHaveURL(/#appointment$/);
    await expect(page.getByRole('heading', { name: 'Make Appointment' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Book Appointment' })).toBeVisible();
    await expect(loginPage.loginError).toBeHidden();
  });
});