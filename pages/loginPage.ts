import { Page } from '@playwright/test';

export class LoginPage {
    constructor(private page: Page) {}

    async navigate() {
        await this.page.goto('https://demoqa.com/login'); 
    }

    async login(username: string, password: string) {
        await this.page.fill('#userName', username);
        await this.page.fill('#password', password);
        await this.page.click('#login');
        await this.page.waitForURL('https://demoqa.com/profile', { timeout: 10000 });
    }

    async getUserNameValue() {
        return this.page.locator('#userName-value');
    }
}
