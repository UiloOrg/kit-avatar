import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('avatar：示例渲染', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('.example-row .u-avatar')).toHaveCount(4);
  await captureStep(page, testInfo, '01-entry');
  await expect(page.locator('.u-avatar__status')).toHaveCount(3);
  await expect(page.locator('.u-avatar__text')).toHaveText(['小明', 'An']);
  await captureStep(page, testInfo, '02-result');
  expect(errors).toEqual([]);
});
