
import { test, expect } from '@playwright/test';
import { NetworkPage } from '../pages/NetworkPage.js';

const USERS_API_URL = 'https://jsonplaceholder.typicode.com/users';

test.describe('Network & API - Fetch Users', () => {

    // Test 1: Verify GET request
    test('should send a GET request when Fetch Users button is clicked',
        async ({ page }) => {

            const networkPage = new NetworkPage(page);

            await networkPage.goto();
            await networkPage.openNetworkSection();

            // Register request listener before clicking
            const requestPromise = page.waitForRequest(request =>
                request.url() === USERS_API_URL &&
                request.method() === 'GET'
            );

            await networkPage.fetchUsers();

            const request = await requestPromise;

            // Verify request URL and method
            expect(request.url()).toBe(USERS_API_URL);
            expect(request.method()).toBe('GET');

        }
    );


    // Test 2: Verify API response
    test('should receive a successful response when fetching users',
        async ({ page }) => {

            const networkPage = new NetworkPage(page);

            await networkPage.goto();
            await networkPage.openNetworkSection();

            // Register response listener before clicking
            const responsePromise = page.waitForResponse(response =>
                response.url() === USERS_API_URL &&
                response.request().method() === 'GET'
            );

            await networkPage.fetchUsers();

            const response = await responsePromise;

            // Verify response status
            expect(response.status()).toBe(200);

            // Verify response body
            const users = await response.json();

            expect(Array.isArray(users)).toBe(true);
            expect(users.length).toBeGreaterThan(0);

            // Verify that API data is displayed in the UI
            await networkPage.expectFetchUsersResultToContain(
                users[0].name
            );

            await networkPage.expectFetchUsersStatusToShow(
                response.status(),
                users.length
            );

        }
    );

});
