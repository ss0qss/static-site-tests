import { test, expect } from '@playwright/test';
import path from 'path';

const pagesDir = path.resolve(__dirname, '..');
const getPageUrl = (fileName) => `file://${path.join(pagesDir, fileName)}`;

test.describe('Статический сайт', () => {
  test('переход с главной на О нас', async ({ page }) => {
    await page.goto(getPageUrl('index.html'));
    await expect(page.locator('h1')).toHaveText('Главная');
    await page.getByRole('link', { name: 'О нас' }).click();
    await expect(page.locator('h1')).toHaveText('О нас');
  });

  test('переход с главной на Контакты', async ({ page }) => {
    await page.goto(getPageUrl('index.html'));
    await expect(page.locator('h1')).toHaveText('Главная');
    await page.getByRole('link', { name: 'Контакты' }).click();
    await expect(page.locator('h1')).toHaveText('Контакты');
  });

  test('переход с О нас на Главную', async ({ page }) => {
    await page.goto(getPageUrl('about.html'));
    await expect(page.locator('h1')).toHaveText('О нас');
    await page.getByRole('link', { name: 'Главная' }).click();
    await expect(page.locator('h1')).toHaveText('Главная');
  });

  test('переход с Контакты на О нас', async ({ page }) => {
    await page.goto(getPageUrl('contact.html'));
    await expect(page.locator('h1')).toHaveText('Контакты');
    await page.getByRole('link', { name: 'О нас' }).click();
    await expect(page.locator('h1')).toHaveText('О нас');
  });
});