import { test as setup, expect } from '@fixtures/base';
import { buildUser } from '@utils/userData';
import { createUserViaApi } from '@utils/apiHelpers';
import fs from 'fs';

// When the site blocks us, createUserViaApi alone can wait 30s between its attempts,
// so the default 30s test timeout is too short here
setup.describe.configure({ timeout: 120_000, retries: 2 });

setup('authenticate',async ({ homePage, loginPage, page, request }) => {
    const user = buildUser();
    await createUserViaApi(request, user);

    await homePage.navigateToHomePage();
    await homePage.signupLoginLink.click();
    await loginPage.login(user.email, user.password);
    await expect(homePage.loggedInAs).toHaveText(`Logged in as ${user.name}`);

    fs.mkdirSync('playwright/.auth', { recursive: true });
    await page.context().storageState({ path: 'playwright/.auth/user.json' });
    fs.writeFileSync('playwright/.auth/user-data.json', JSON.stringify(user));
});