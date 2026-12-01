import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('avatar：图片、文字回退、状态与错误回退', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);

  const basic = page.locator('#basic');
  await expect(basic.locator('.u-avatar')).toHaveCount(4);
  await expect(basic.locator('.u-avatar__status')).toHaveCount(3);
  await expect(basic.locator('.u-avatar__text')).toHaveText(['小明', 'An']);
  await expect(basic.locator('.u-avatar[role="img"]')).toHaveCount(3);
  await expect(basic.locator('.u-avatar__image')).toHaveCount(2);
  const image = basic.locator('.u-avatar__image').first();
  await expect(image).toHaveAttribute('alt', '');
  await expect(image).toHaveAttribute('draggable', 'true');
  await captureStep(page, testInfo, '01-basic');

  const features = page.locator('#features');
  await expect(features.locator('.u-avatar')).toHaveCount(3);
  await expect(features.locator('.u-avatar__image')).toHaveCount(1);
  await expect(features.locator('.u-avatar__text')).toHaveText(['用户', 'A']);
  await expect(features.getByRole('img', { name: '示例头像' })).toHaveCount(1);
  await expect(features.getByRole('img', { name: '示例用户' })).toHaveCount(1);
  await expect(features.getByRole('img', { name: 'Ada Lovelace' })).toHaveCount(1);
  await captureStep(page, testInfo, '02-features');

  const states = page.locator('#states');
  await expect(states.locator('.u-avatar')).toHaveCount(4);
  await expect(states.locator('.u-avatar__image')).toHaveCount(1);
  await expect(states.locator('.u-avatar__text')).toHaveText(['小明', '内']);
  await captureStep(page, testInfo, '03-states');

  expect(errors).toEqual([]);
});
