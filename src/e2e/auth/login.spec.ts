import { expect, Page, test } from '@playwright/test';

const baseURL = process.env.E2E_BASE_URL ?? 'http://localhost:5173';
const validEmail = process.env.E2E_USER_EMAIL ?? 'e2e@example.com';
const validPassword = process.env.E2E_USER_PASSWORD ?? 'P@ssw0rd!';

const openLoginPage = async (page: Page) => {
  await page.goto(`${baseURL}/login`);
  await expect(page.getByLabel('メールアドレス')).toBeVisible();
};

test.describe('認証', () => {
  test('ログイン成功', async ({ page }) => {
    await openLoginPage(page);

    await page.getByLabel('メールアドレス').fill(validEmail);
    await page.getByLabel('パスワード').fill(validPassword);
    await page.getByRole('button', { name: '送信' }).click();

    await expect(page).toHaveURL(`${baseURL}/`);
    await expect(page.getByRole('link', { name: '投稿一覧ページへ' })).toBeVisible();
  });
});
