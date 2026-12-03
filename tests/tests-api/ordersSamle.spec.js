
import { test, expect } from '@playwright/test';
import { randomUUID } from 'node:crypto';

import { AuthAPI } from '../../apis/AuthAPI.js';
import { ProductsAPI } from '../../apis/ProductsAPI.js';
import { CartAPI } from '../../apis/CartAPI.js';
import { OrdersAPI } from '../../apis/OrdersAPI.js';

const BASE_URL = 'https://simple-grocery-store-api.glitch.me';

test.describe('Orders API - Authentication Integration', () => {

    test('should create an order using a valid bearer token',
        async ({ playwright }) => {

            let apiRequest;
            let authenticatedApiRequest;

            try {

                // STEP 1: Create unauthenticated API context

                apiRequest = await playwright.request.newContext({
                    baseURL: BASE_URL
                });


                // STEP 2: Register API client

                const authApi = new AuthAPI(apiRequest);

                const registrationResponse = await authApi.registerClient({
                    clientName: 'Playwright Automation',
                    clientEmail: `playwright-${randomUUID()}@example.com`
                });

                expect(registrationResponse.ok()).toBe(true);


                console.log('Registration status:', registrationResponse.status());
                // STEP 3: Extract access token

                const registrationBody = await registrationResponse.json();

                const accessToken = registrationBody.accessToken;

                expect(accessToken).toBeTruthy();





                // STEP 4: Create authenticated API context

                authenticatedApiRequest =
                    await playwright.request.newContext({
                        baseURL: BASE_URL,
                        extraHTTPHeaders: {
                            Authorization: `Bearer ${accessToken}`
                        }
                    });


                // STEP 5: Verify authentication

                const authenticationResponse =
                    await authenticatedApiRequest.get('/orders');

                const authenticationBody =
                    await authenticationResponse.text();

                expect(
                    authenticationResponse.status(),
                    `Authentication failed: ${authenticationBody}`
                ).toBe(200);


                // STEP 6: Create API class instances

                const productsApi = new ProductsAPI(apiRequest);

                const cartApi = new CartAPI(apiRequest);

                const ordersApi =
                    new OrdersAPI(authenticatedApiRequest);


                // STEP 7: Get available products

                const productsResponse =
                    await productsApi.getAllProducts({
                        available: true
                    });

                expect(productsResponse.status()).toBe(200);

                const products = await productsResponse.json();

                expect(products.length).toBeGreaterThan(0);

                const selectedProduct = products[0];


                // STEP 8: Create a cart

                const cartResponse = await cartApi.createCart();

                expect(cartResponse.status()).toBe(201);

                const { cartId } = await cartResponse.json();

                expect(cartId).toBeTruthy();


                // STEP 9: Add selected product to cart

                const addItemResponse = await cartApi.addItem(
                    cartId,
                    {
                        productId: selectedProduct.id
                    }
                );

                expect(addItemResponse.status()).toBe(201);


                // STEP 10: Create order using authenticated context

                const orderResponse = await ordersApi.createOrder({
                    cartId,
                    customerName: 'Playwright Test User',
                    comment: 'Authentication integration test'
                });

                expect(orderResponse.status()).toBe(201);


                // STEP 11: Verify cart deletion

                const cartAfterOrderResponse =
                    await cartApi.getCart(cartId);

                expect(cartAfterOrderResponse.status()).toBe(404);

            }

            finally {

                if (authenticatedApiRequest) {
                    await authenticatedApiRequest.dispose();
                }

                if (apiRequest) {
                    await apiRequest.dispose();
                }

            }

        }
    );

});
