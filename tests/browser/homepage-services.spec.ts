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
