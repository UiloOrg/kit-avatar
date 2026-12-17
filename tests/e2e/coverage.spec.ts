import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('avatar：图片失败后切换 src 恢复显示', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/?coverage=1');
  const scope = page.locator('#coverage-avatar');
  await expect(scope.locator('.u-avatar')).toHaveCount(1);
  await expect(scope.locator('.u-avatar__image')).toHaveCount(0);
  await expect(scope.locator('.u-avatar__text')).toHaveText('重试');
  await scope.scrollIntoViewIfNeeded();
  await captureStep(page, testInfo, '01-image-error-fallback', {
    selector: '#coverage-avatar .u-avatar',
    kind: 'before',
  });

  await scope.locator('#coverage-avatar-switch').click();
  const image = scope.locator('.u-avatar__image');
  await expect(image).toHaveCount(1);
  await expect(image).toHaveAttribute('src', /^data:image\/svg\+xml/);
  await expect
    .poll(async () => image.evaluate((element) => (element as HTMLImageElement).naturalWidth))
    .toBeGreaterThan(0);
  await captureStep(page, testInfo, '02-image-recovered', {
    selector: '#coverage-avatar .u-avatar',
    kind: 'after',
  });

  expect(errors).toEqual([]);
});
