import { Page } from '@playwright/test';

export class DashboardPage {

    constructor(private page: Page) {}

    async logout() {await this.page.getByRole('button', { name: 'Logout', exact: true }).click();
    }

   async searchBooks(title: string) {
    await this.page.getByRole('searchbox', { name: 'Search' }).fill(title);
    await this.page.getByRole('button', { name: 'Search', exact: true }).click();
}

getBookTitles() {return this.page.locator('h5.card-title');
}

async nextPage() {await this.page.getByRole('button', { name: 'Next', exact: true }).click();
}

async previousPage() {await this.page.getByRole('button', { name: 'Previous', exact: true }).click();
}

async openBookDetails(title: string) {await this.page.getByAltText(title, { exact: true }).first().click();
}



}