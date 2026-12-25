import { Page } from '@playwright/test';

export class LoginPage {

    constructor(private page: Page) {}

    async navigate() {
    await this.page.goto('https://mango-glacier-0795fcd0f.6.azurestaticapps.net/');
}

async login(email: string, password: string) {
    await this.page.getByPlaceholder('Email', { exact: true }).fill(email);
    await this.page.getByPlaceholder('Password', { exact: true }).fill(password);
    await this.page.getByRole('button', { name: 'Login', exact: true }).click();
}

}

