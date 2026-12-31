import { test, expect } from './fixtures';

test('shows Epoxy as a service and keeps the garage as a project', async ({ page }) => {
  await page.goto('/');
  const services = page.getByRole('region', { name: 'What can we help with?' });
  await expect(services.getByRole('heading', { level: 3 })).toHaveText([
    'Epoxy', 'Commercial', 'Residential',
  ]);
  await expect(page.getByRole('button', { name: 'Garage Flake Finish' })).toBeVisible();
  await services.getByRole('link', { name: /^Epoxy\b/ }).click();
  await expect(page.locator('#hero-service')).toHaveValue('Epoxy');
});

test('residential card selects home painting and both pages show the completed project', async ({ page }) => {
  await page.goto('/');
  await page.locator('#what-we-do').getByRole('link', { name: /^Residential\b/ }).click();
  await expect(page.locator('#hero-service')).toHaveValue('Interior & Exterior Residential Painting');

  for (const path of ['/', '/services/residential-painting/']) {
    if (path !== '/') await page.goto(path);
    const project = page.locator('#residential-exterior');
    await expect(project.getByText(/Terena T/)).toBeVisible();
    const photos = project.getByRole('img');
    await expect(photos).toHaveCount(3);
    for (const photo of await photos.all()) {
      await photo.scrollIntoViewIfNeeded();
      await expect.poll(() => photo.evaluate(img => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    }
  }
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
