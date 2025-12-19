import { expect, test } from '@playwright/test';

const baseURL = process.env.E2E_BASE_URL ?? 'http://localhost:5173';

test.describe('記事管理/記事作成', () => {
  test('記事作成', async ({ page }) => {
    const title = `E2E Draft ${Date.now()}`;
    const summary = 'Playwright で自動生成した記事の概要です。';
    const content = '本文: 自動テストで入力されたコンテンツです。';

    await page.goto(`${baseURL}/posts/create`);
    await expect(page.getByRole('heading', { name: '投稿を作成' })).toBeVisible();

    await page.getByPlaceholder('例: Supabase 連携ガイド').fill(title);
    await page.getByPlaceholder('概要を入力').fill(summary);
    await page.getByPlaceholder('記事本文を入力').fill(content);
    await page.locator('label:has-text("すぐに公開する") input[type="checkbox"]').check({ force: true });

    await page.getByRole('button', { name: '投稿を保存' }).click();

    const successMessage = page.getByText('サンプル送信が完了しました');
    await expect(successMessage).toBeVisible();
    await expect(successMessage).toContainText('サンプル送信が完了しました');
  });
});
