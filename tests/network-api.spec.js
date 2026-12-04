
import { test, expect } from '../fixtures/app.fixtures.js';

const USERS_API_URL = 'https://jsonplaceholder.typicode.com/users';
const POSTS_API_URL = 'https://jsonplaceholder.typicode.com/posts';


test.describe('Network & API - Fetch Users', () => {

    // Test 1: Verify GET request
    test('should send a GET request when Fetch Users button is clicked',
        async ({ networkPage, authenticatedPage }) => {

            await networkPage.goto();
            await networkPage.openNetworkSection();

            // Register request listener before clicking
            const requestPromise = authenticatedPage.waitForRequest(request =>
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
        async ({ networkPage, authenticatedPage }) => {


            await networkPage.goto();
            await networkPage.openNetworkSection();

            // Register response listener before clicking
            const responsePromise = authenticatedPage.waitForResponse(response =>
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

    test('should submit post data and display the result', async ({ networkPage, authenticatedPage }) => {

        const postData = {
            title: 'My Playwright Test',
            body: 'Testing POST requests with Playwright',
        };

        await networkPage.goto();
        await networkPage.openNetworkSection();

        // Start waiting for the POST response before clicking
        const responsePromise = authenticatedPage.waitForResponse(response =>
            response.url() === POSTS_API_URL &&
            response.request().method() === 'POST'
        );

        // Enter data and submit
        await networkPage.fillPostForm(postData.title, postData.body);
        await networkPage.submitPost();

        // Verify the network response
        const response = await responsePromise;

        expect(response.status()).toBe(201);

        const responseData = await response.json();

        // Verify the response data
        expect(responseData.title).toBe(postData.title);
        expect(responseData.body).toBe(postData.body);

        // Verify the displayed result
        await networkPage.expectPostResultToContain(
            postData.title,
            postData.body
        );
    });


    test('should display mocked users using route.fulfill',
        async ({ networkPage, authenticatedPage }) => {

            const mockUsers = [
                {
                    id: 101,
                    name: 'Mocked User',
                    username: 'mockuser',
                    email: 'mock@example.com'
                },
                {
                    id: 102,
                    name: 'Test User',
                    username: 'testuser',
                    email: 'test@example.com'
                }
            ];

            await networkPage.goto();
            await networkPage.openNetworkSection();

            // Intercept the GET request
            await authenticatedPage.route(
                USERS_API_URL,
                async route => {

                    await route.fulfill({
                        status: 200,
                        contentType: 'application/json',
                        body: JSON.stringify(mockUsers)
                    });

                }
            );

            await networkPage.fetchUsers();

            // Verify mocked data is displayed
            await expect(
                authenticatedPage.getByTestId('fetch-users-result')
            ).toContainText('Mocked User');

        }
    );

    test('should handle network failure when fetching users',
        async ({ networkPage, authenticatedPage }) => {

            await networkPage.goto();
            await networkPage.openNetworkSection();

            // 1. Intercept the API request
            await authenticatedPage.route(USERS_API_URL, async route => {

                // 2. Simulate an internet connection failure
                await route.abort('internetdisconnected');

            });

            // 3. Listen for the failed request
            const failedRequestPromise = authenticatedPage.waitForEvent(
                'requestfailed',
                request => request.url() === USERS_API_URL
            );

            // 4. Click Fetch Users
            await networkPage.fetchUsers();

            // 5. Wait for the failed request
            const failedRequest = await failedRequestPromise;

            // 6. Verify that the request failed
            expect(failedRequest.url()).toBe(USERS_API_URL);
            expect(failedRequest.failure()).toBeTruthy();

            // 7. Verify that the UI displays an error
            await networkPage.expectFetchUsersErrorToShow();

        }
    );

});
