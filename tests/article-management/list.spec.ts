import { expect, test } from '@playwright/test';

const baseURL = process.env.E2E_BASE_URL ?? 'http://localhost:5173';

test.describe('記事管理/記事一覧', () => {
  test('記事一覧表示', async ({ page }) => {
    await page.goto(`${baseURL}/posts`);

    await expect(page.getByRole('heading', { name: '投稿一覧' })).toBeVisible();
    await expect(page.getByRole('link', { name: '投稿を作成' })).toBeVisible();

    const postTitles = page.locator('h2');
    await expect(postTitles).toHaveCount(3);

    await expect(postTitles.filter({ hasText: 'Vue 3 + Supabase ではじめるブログアプリ' })).toHaveCount(1);
    await expect(postTitles.filter({ hasText: 'Composition API のベストプラクティス' })).toHaveCount(1);
    await expect(postTitles.filter({ hasText: 'Tailwind CSS でデザインを素早く整える' })).toHaveCount(1);
  });
});
