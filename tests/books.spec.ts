import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';

test('TC-015 - Search for an existing book title', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    const email = process.env.GENERAL_USER_EMAIL;
    const password = process.env.GENERAL_USER_PASSWORD;

    if (!email || !password) {
        throw new Error('General User credentials are not configured.');
    }

    await loginPage.navigate();
    await loginPage.login(email, password);

    const title = 'Anne of Green Gables';

    await dashboardPage.searchBooks(title);

    const bookTitles = dashboardPage.getBookTitles();

    await expect(bookTitles.filter({ hasText: title }).first()).toBeVisible();
    await expect(bookTitles.filter({ hasNotText: title })).toHaveCount(0);

    
});

test('TC-018 - Navigate Next and Previous pages', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    const email = process.env.GENERAL_USER_EMAIL;
    const password = process.env.GENERAL_USER_PASSWORD;

    if (!email || !password) {
        throw new Error('General User credentials are not configured.');
    }

    await loginPage.navigate();
    await loginPage.login(email, password);

    const bookTitles = dashboardPage.getBookTitles();

    await expect(bookTitles.first()).toBeVisible();

    const firstPageTitles = await bookTitles.allTextContents();

    await dashboardPage.nextPage();

    await expect.poll(async () => {
        const titles = await bookTitles.allTextContents();

        return titles.length > 0 &&
            JSON.stringify(titles) !== JSON.stringify(firstPageTitles);
    }).toBe(true);

    await dashboardPage.previousPage();

    await expect(bookTitles).toHaveText(firstPageTitles);
});

test('TC-023 - General User cannot edit a book', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    const email = process.env.GENERAL_USER_EMAIL;
    const password = process.env.GENERAL_USER_PASSWORD;

    if (!email || !password) {
        throw new Error('General User credentials are not configured.');
    }

    await loginPage.navigate();
    await loginPage.login(email, password);

    const title = 'Adventures of Huckleberry Finn';

    await dashboardPage.searchBooks(title);
    await dashboardPage.openBookDetails(title);

    await expect(page.getByRole('heading', {
        name: title,
        level: 2,
        exact: true
    })).toBeVisible();

    await expect(page.getByRole('link', {
        name: 'Edit',
        exact: true
    })).toHaveCount(0);
});