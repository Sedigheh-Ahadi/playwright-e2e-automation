
import { test as base, expect } from '@playwright/test';
import { RegistrationPage } from '../pages/RegistrationPage.js';
import { NetworkPage } from '../pages/NetworkPage.js';
import { ShoppingPage } from '../pages/ShoppingPage.js';


export const test = base.extend({

    // Fixture 1: Authenticated Page
    authenticatedPage: async ({ browser, baseURL }, use) => {

        // Create a new browser context
        const context = await browser.newContext({

            baseURL: baseURL,

            // Inject authentication data into local storage
            storageState: {
                cookies: [],
                origins: [
                    {
                        origin: baseURL,

                        localStorage: [
                            {
                                name: 'playlab-auth',
                                value: 'true'
                            },
                            {
                                name: 'playlab-user',
                                value: 'test@playlab.com'
                            }
                        ]
                    }
                ]
            }
        });

        // Create a new page
        const page = await context.newPage();

        try {
            await use(page);

        }
        finally {

            // Close the browser context
            await context.close();
        }

    },


    // Fixture 2: Registration Page
    registrationPage: async ({ authenticatedPage }, use) => {

        // Create an instance of RegistrationPage
        const registrationPage = new RegistrationPage(authenticatedPage);

        // Provide the RegistrationPage object to the test
        await use(registrationPage);
    },

    networkPage: async ({ authenticatedPage }, use) => {

        // Create an instance of RegistrationPage
        const networkPage = new NetworkPage(authenticatedPage);

        // Provide the RegistrationPage object to the test
        await use(networkPage);
    },
    shoppingPage: async ({ authenticatedPage }, use) => {

        // Create an instance of RegistrationPage
        const shoppingPage = new ShoppingPage(authenticatedPage);

        // Provide the RegistrationPage object to the test
        await use(shoppingPage);
    }
});

export { expect };
