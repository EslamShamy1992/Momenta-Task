import { expect, test as setup } from '@playwright/test';
import { AUTH_STORAGE_STATE } from '../../src/config/test-constants';
import { LoginPage } from '../../src/pages/login.page';

setup('authenticate standard user', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await page.goto('/');
  await loginPage.login(process.env.SAUCE_USERNAME!, process.env.SAUCE_PASSWORD!);
  await expect(page).toHaveURL(/inventory.html/);
  await page.context().storageState({ path: AUTH_STORAGE_STATE });
});