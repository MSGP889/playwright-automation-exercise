import { test as teardown } from '@fixtures/base';
import { deleteUserViaApi } from '@utils/apiHelpers';
import { UserData } from '@utils/userData';
import fs from 'fs';

const USER_FILE = 'playwright/.auth/user-data.json';

// When the site blocks us, deleteUserViaApi can wait 30s between its attempts
teardown.describe.configure({ timeout: 120_000 });

teardown('delete the setup user',async ({ request }) => {
    teardown.skip(!fs.existsSync(USER_FILE), 'Setup did not save a user, so there is nothing to delete');

    const user: UserData = JSON.parse(fs.readFileSync(USER_FILE, 'utf-8'));
    await deleteUserViaApi(request, user);
});