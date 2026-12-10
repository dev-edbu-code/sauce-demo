import { expect, type Locator, type Page } from "@playwright/test";

export class PageLogin {
    readonly page: Page
    readonly userField: Locator
    readonly passwordField: Locator
    readonly loginButton: Locator

    constructor(page: Page) {
        this.page = page
        this.userField = page.locator("#user-name")
        this.passwordField = page.locator("#password")
        this.loginButton = page.locator("#login-button")
    }

    async goTo() {
        await this.page.goto("https://www.saucedemo.com/?utm_source=chatgpt.com")
    }

    async login(user: string, password: string) {
        await this.userField.fill(user)
        await this.passwordField.fill(password)
        await this.loginButton.click()
    }
}