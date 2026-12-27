import { test, expect } from './fixtures';

test('shows Epoxy as a service and keeps the garage as a project', async ({ page }) => {
  await page.goto('/');
  const services = page.getByRole('region', { name: 'What can we help with?' });
  await expect(services.getByRole('heading', { level: 3 })).toHaveText([
    'Epoxy', 'Commercial', 'Building Exteriors',
  ]);
  await expect(page.getByRole('button', { name: 'Garage Flake Finish' })).toBeVisible();
  await services.getByRole('link', { name: /^Epoxy\b/ }).click();
  await expect(page.locator('#hero-service')).toHaveValue('Epoxy');
});

test('restores the evergreen theme without losing the current homepage', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).not.toHaveClass(/xmas-theme/);
  await expect(page.locator('[class*="xmas-"], [data-xmas-snow]')).toHaveCount(0);
  await expect(page.locator('.hero-title-painted .paint-word--red')).toHaveCount(2);
  await expect(page.locator('.hero-title-painted .paint-word--blue')).toHaveCount(2);
  await expect(page.locator('.hero-title-painted .paint-word--yellow')).toHaveCount(2);
  await expect(page.locator('.hero-banner > .spectrum-bar')).toBeVisible();
  await page.goto('/painting-estimates/');
  await expect(page.locator('html')).not.toHaveClass(/xmas-theme/);
  await expect(page.locator('[class*="xmas-"], [data-xmas-snow]')).toHaveCount(0);
});
