import { expect, test } from '@playwright/test';

const baseURL = process.env.E2E_BASE_URL ?? 'http://localhost:5173';

test.describe('記事管理/記事削除', () => {
  test('記事削除', async ({ page }) => {
    const targetTitle = 'Vue 3 + Supabase ではじめるブログアプリ';

    await page.goto(`${baseURL}/posts/1`);
    await expect(page.getByRole('heading', { name: targetTitle })).toBeVisible();

    await page.getByRole('button', { name: '削除' }).click();

    const confirmationDialog = page.getByRole('dialog');
    await expect(confirmationDialog).toBeVisible();
    await confirmationDialog.getByRole('button', { name: 'OK' }).click();

    await expect(page).toHaveURL(`${baseURL}/posts`);
    await expect(page.getByRole('heading', { name: targetTitle })).toHaveCount(0);
  });
});
