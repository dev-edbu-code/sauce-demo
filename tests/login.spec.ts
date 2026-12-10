import {expect, test} from "@playwright/test"
import { PageLogin } from "../pages/page-login"

test('Valid user test', async ({page}) => {
    const pageLogin = new PageLogin(page)
    await pageLogin.goTo()
    await pageLogin.login("standard_user", "secret_sauce")
    await expect(page.locator('[data-test="title"]')).toContainText("Products")
})

test('Locked user test', async ({page}) => {
    const pageLogin = new PageLogin(page)
    await pageLogin.goTo()
    await pageLogin.login("locked_out_user", "secret_sauce")
    await expect(page.locator('[data-test="error"]')).toContainText("Epic sadface: Sorry, this user has been locked out.")
})