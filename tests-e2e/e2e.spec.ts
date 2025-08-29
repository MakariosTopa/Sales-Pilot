import { test, expect } from '@playwright/test';

// Use a random string for user credentials to ensure tests are isolated
const randomString = Math.random().toString(36).substring(7);
const user = {
  email: `testuser_${randomString}@example.com`,
  password: 'Password123',
  fullName: 'Test User',
  phone: '1234567890',
};

const client = {
    name: `Test Client ${randomString}`,
    address: '123 E2E Street',
}

test('Full user journey: Sign Up, Sign In, Create Client', async ({ page }) => {
  // 1. Sign Up
  await page.goto('/sign-up');
  await expect(page).toHaveTitle(/Vite \+ React \+ TS/); // Default Vite title
  await expect(page.getByRole('heading', { name: 'Create an Account' })).toBeVisible();

  await page.getByPlaceholder('Full Name').fill(user.fullName);
  await page.getByPlaceholder('Email').fill(user.email);
  await page.getByPlaceholder('Password').fill(user.password);
  await page.getByPlaceholder('Phone Number').fill(user.phone);
  await page.getByRole('button', { name: 'Create Account' }).click();

  // After sign up, Supabase usually requires email verification.
  // In a real test environment, we would use a tool like MailHog or the Supabase Management API
  // to programmatically get the verification link.
  // For this test, we assume the user is redirected to sign-in and can log in,
  // which is the behavior if email verification is disabled or auto-verified.
  await expect(page.getByRole('heading', { name: 'Sign In' })).toBeVisible();
  await expect(page.getByText('Account created.')).toBeVisible(); // Check for toast message

  // 2. Sign In
  await page.getByPlaceholder('Email').fill(user.email);
  await page.getByPlaceholder('Password').fill(user.password);
  await page.getByRole('button', { name: 'Sign In' }).click();

  // 3. Arrive at Dashboard and Navigate to Clients
  await expect(page.getByRole('heading', { name: 'Welcome to the Dashboard' })).toBeVisible();
  await page.getByRole('link', { name: 'Clients' }).click();

  // 4. Verify Empty Client List and Add New Client
  await expect(page.getByRole('heading', { name: 'Clients' })).toBeVisible();
  await expect(page.getByText('No clients found')).toBeVisible();
  await page.getByRole('button', { name: 'Add New Client' }).click();

  // 5. Fill and Submit Client Form
  await expect(page.getByRole('heading', { name: 'Add New Client' })).toBeVisible();
  await page.getByLabel('Name').fill(client.name);
  await page.getByLabel('Address').fill(client.address);

  // Select from Radix UI Select component
  await page.getByLabel('Governorate').click();
  await page.getByText('Cairo').click();

  await page.getByLabel('Status').click();
  await page.getByText('active').click();

  await page.getByRole('button', { name: 'Save Client' }).click();

  // 6. Verify Client in List
  await expect(page.getByRole('heading', { name: 'Clients' })).toBeVisible();
  await expect(page.getByText(client.name)).toBeVisible();
  await expect(page.getByText('No clients found')).not.toBeVisible();

  // 7. Sign Out
  await page.getByRole('button', { name: /test user/i }).click();
  await page.getByRole('button', { name: 'Sign Out' }).click();
  await expect(page.getByRole('heading', { name: 'Sign In' })).toBeVisible();
});
