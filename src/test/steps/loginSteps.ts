import {Given, When, Then, setDefaultTimeout} from "@cucumber/cucumber"
import {chromium, Page, Browser, expect} from "@playwright/test"
let browser:Browser
let page:Page
setDefaultTimeout(60*1000)

Given('User navigates to the application', async function () {
  browser = await chromium.launch({headless:true})
  page = await browser.newPage()
  await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
});

Given('User enter the username as {string}', async function (username) {
    await page.getByPlaceholder("Username").fill(username)
});

Given('User enter the password as {string}', async function (password) {
  await page.getByPlaceholder("Password").fill(password)
});

When('User click on the login button', async function () {
  await page.locator("button[type='submit']").click()
});

Then('Login should be success', async function () {
  const element = await page.locator("div#app header span h6")
  await expect(element).toContainText("Dashboard")
  await page.close()
});