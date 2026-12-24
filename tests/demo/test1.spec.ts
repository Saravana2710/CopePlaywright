import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://katalon-demo-cura.herokuapp.com/');
  await page.getByRole('link', { name: 'Make Appointment' }).click();
  await page.getByLabel('Username').fill('John Doe');
  await page.getByLabel('Password').fill('ThisIsNotAPassword');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('button', { name: 'Book Appointment' }).click();

  await expect(page.locator("h2")).toContainText("Make Appointment");
  
  await page.getByRole('cell', { name: '30' }).nth(1).click();
  await page.getByRole('button', { name: 'Book Appointment' }).click();
  await page.getByRole('link', { name: 'Go to Homepage' }).click();
});