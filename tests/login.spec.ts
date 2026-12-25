import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';

test('TC-001 - Successful login with valid credentials', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login(
        process.env.TEST_USERNAME!,
        process.env.TEST_PASSWORD!
    );

    //verify user was logged in by checking that the greeting message is visible
    await expect(    page.getByText(`Hello, ${process.env.TEST_USERNAME}`, { exact: true })).toBeVisible();

});

test('TC-002 - Invalid login with incorrect password', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login(
        process.env.TEST_USERNAME!,
        'DeliberatelyWrong987!'
    );

    await expect(page.getByText('Login failed. Please check your credentials.', { exact: true })).toBeVisible();
    //verify user was not logged in by checking that the greeting message is not visible
    await expect(page.getByText(`Hello, ${process.env.TEST_USERNAME}`, { exact: true })).not.toBeVisible();

});

test('TC-003 - Successful logout', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginPage.navigate();

    await loginPage.login(
        process.env.TEST_USERNAME!,
        process.env.TEST_PASSWORD!
    );

    await expect(page.getByText(`Hello, ${process.env.TEST_USERNAME}`, { exact: true })    ).toBeVisible();

    await dashboardPage.logout();
    //verify user was logged out by checking that the login form is visible and the greeting message is not visible
    await expect(page.getByPlaceholder('Email', { exact: true })).toBeVisible();
    //verify user was logged out by checking that the greeting message is not visible
    await expect(page.getByRole('button', { name: 'Logout', exact: true })).not.toBeVisible();

});