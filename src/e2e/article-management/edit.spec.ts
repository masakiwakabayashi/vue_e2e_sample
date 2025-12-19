import { expect, test } from '@playwright/test';

const baseURL = process.env.E2E_BASE_URL ?? 'http://localhost:5173';

test.describe('記事管理/記事編集', () => {
  test('記事編集・更新', async ({ page }) => {
    const updatedTitle = `更新済みタイトル ${Date.now()}`;
    const updatedSummary = 'E2E で上書きした概要です。';
    const updatedContent = 'E2E で上書きした本文です。';

    await page.goto(`${baseURL}/posts/edit/1`);
    await expect(page.getByRole('heading', { name: '投稿を編集' })).toBeVisible();

    const titleInput = page.locator('label:has-text("タイトル") + input');
    const summaryTextarea = page.locator('label:has-text("概要") + textarea');
    const contentTextarea = page.locator('label:has-text("本文") + textarea');
    const statusSelect = page.locator('label:has-text("公開ステータス") + select');

    await titleInput.fill(updatedTitle);
    await summaryTextarea.fill(updatedSummary);
    await contentTextarea.fill(updatedContent);
    await statusSelect.selectOption('published');
    await page.locator('label:has-text("コメントを許可する") input[type="checkbox"]').check({ force: true });

    await page.getByRole('button', { name: '変更を保存' }).click();

    await expect(page.getByText('最終保存:', { exact: false })).toBeVisible();
    await expect(titleInput).toHaveValue(updatedTitle);
    await expect(summaryTextarea).toHaveValue(updatedSummary);
    await expect(contentTextarea).toHaveValue(updatedContent);
  });
});
