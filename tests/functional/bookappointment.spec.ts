import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://katalon-demo-cura.herokuapp.com/');
  let makeButton =  page.getByRole("link", { name: "Make Appointment" })
  await makeButton.click();
  await expect(page.locator('#login')).toContainText('Please login to make appointment.');
  await page.getByLabel('Username').fill('John Doe');
  await page.getByLabel('Password').fill('ThisIsNotAPassword');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('heading', { name: 'Make Appointment' }).click();
  await expect(page.locator('h2')).toContainText('Make Appointment');
  await page.getByLabel('Facility').selectOption('Hongkong CURA Healthcare Center');
  await page.getByText('Medicaid').click();
  await page.getByRole('radio', { name: 'Medicaid' }).check();
  await page.locator('span').click();
  await page.getByRole('cell', { name: '23' }).click();
  await page.getByRole('textbox', { name: 'Comment' }).fill('Test');
  await page.locator('form div').filter({ hasText: 'Comment' }).click();
  await page.getByRole('button', { name: 'Book Appointment' }).click();
  await expect(page.locator('h2')).toContainText('Appointment Confirmation');
  await expect(page.locator('#summary')).toContainText('Please be informed that your appointment has been booked as following:');
  await page.getByRole('link', { name: 'Go to Homepage' }).click();
});