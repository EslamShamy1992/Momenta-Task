import { expect, test } from '@playwright/test';
import { LoginPage } from '../../src/pages/login.page';

test.use({ storageState: { cookies: [], origins: [] } });

test.describe('login validation', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await page.goto('/');
  });

  test('locked out user sees a login error', async () => {
    await loginPage.login('locked_out_user', process.env.SAUCE_PASSWORD!);

    await expect(loginPage.errorMessage).toContainText('Sorry, this user has been locked out.');
  });
});