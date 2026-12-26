import { expect, type Locator, type Page } from '@playwright/test';
import { loginCredentials } from '../data/loginCredentials';

const baseUrl = 'https://katalon-demo-cura.herokuapp.com/';

export class LoginPage {
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly loginError: Locator;

  constructor(private readonly page: Page) {
    this.username = page.locator('#txt-username');
    this.password = page.locator('#txt-password');
    this.loginButton = page.locator('#btn-login');
    this.loginError = page.getByText(loginCredentials.errorMessage, { exact: true });
  }

  async openHomePage(): Promise<void> {
    await this.page.goto(baseUrl);
    await expect(this.page).toHaveTitle('CURA Healthcare Service');
  }

  async openLoginPage(): Promise<void> {
    await this.page.getByRole('link', { name: 'Make Appointment' }).click();
    await expect(this.page.getByRole('heading', { name: 'Login' })).toBeVisible();
    await expect(this.username).toBeVisible();
    await expect(this.password).toBeVisible();
  }

  async login(username: string, password: string): Promise<void> {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }
}