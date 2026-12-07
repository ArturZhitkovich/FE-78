import { test, expect } from '@playwright/test';

test('гость попадает на вход при открытии постов', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Посты' }).click();

  await expect(page).toHaveURL(/\/login$/);
  await expect(page.getByRole('heading', { name: 'Вход' })).toBeVisible();
});

test('неверный пароль', async ({ page }) => {
  // подменяем ответ сервера прямо в браузере
  await page.route('**/auth/jwt/create/', (route) =>
    route.fulfill({ status: 401, json: { detail: 'No active account' } }),
  );

  await page.goto('/login');
  await page.getByLabel('Пароль').fill('wrong');
  await page.getByRole('button', { name: 'Войти' }).click();

  await expect(page.getByRole('alert')).toContainText('Неверный email или пароль');
});