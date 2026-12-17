import { Page, expect } from '@playwright/test';

const CHECK_PAGE_TITLE = 'One moment, please...';

// Open a page. If the site shows its bot check page ("One moment, please..."),
// open it again, up to 'attempts' times, then fail with a clear message.
export async function gotoWithCheckRetry(page: Page, url: string, attempts = 4): Promise<void> {
    for (let i = 1; ; i++) {
        await page.goto(url);
        try {
            // web-first assertion: waits until the title is no longer the check page
            await expect(page).not.toHaveTitle(CHECK_PAGE_TITLE, { timeout: 10_000 });
            return;
        } catch (error) {
            if (i === attempts) {
                throw new Error(`The site kept showing its bot check page ("${CHECK_PAGE_TITLE}") for ${url} after ${attempts} attempts`);
            }
        }
    }
}