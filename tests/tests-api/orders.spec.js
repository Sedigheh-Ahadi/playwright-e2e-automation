
import { test, expect } from '../../fixtures/api.fixtures.js';

test.describe('Orders API - Integration Tests', () => {

    // Test 1: Get all orders
    test('should return all orders created by the authenticated client',
        async ({ orderApi, cartApi, productsApi }) => {

            // Get available products
            const productsResponse = await productsApi.getAllProducts({
                available: true
            });

            expect(productsResponse.status()).toBe(200);

            const products = await productsResponse.json();
            expect(products.length).toBeGreaterThan(0);

            const selectedProduct = products[0];

            // Create a cart
            const cartResponse = await cartApi.createCart();

            expect(cartResponse.status()).toBe(201);

            const { cartId } = await cartResponse.json();

            // Add product to cart
            const addResponse = await cartApi.addItem(cartId, {
                productId: selectedProduct.id
            });

            expect(addResponse.status()).toBe(201);

            // Create an order
            const createOrderResponse = await orderApi.createOrder({
                cartId,
                customerName: 'Playwright Test User'
            });
            
          expect(createOrderResponse.status()).toBe(201);

            // Get all orders
            const response = await orderApi.getAllOrders();

            expect(response.status()).toBe(200);

            const orders = await response.json();

            expect(Array.isArray(orders)).toBe(true);
            expect(orders.length).toBeGreaterThan(0);
        }
    );


    // Test 2: Create a new order
    test('should create a new order successfully',
        async ({ orderApi, cartApi, productsApi }) => {

            const productsResponse = await productsApi.getAllProducts({
                available: true
            });

            expect(productsResponse.status()).toBe(200);

            const products = await productsResponse.json();
            expect(products.length).toBeGreaterThan(0);

            const selectedProduct = products[0];

            const cartResponse = await cartApi.createCart();

            expect(cartResponse.status()).toBe(201);

            const { cartId } = await cartResponse.json();

            const addResponse = await cartApi.addItem(cartId, {
                productId: selectedProduct.id
            });

            expect(addResponse.status()).toBe(201);

            const response = await orderApi.createOrder({
                cartId,
                customerName: 'Playwright Test User',
                comment: 'First automated order'
            });

            expect(response.status()).toBe(201);

            const order = await response.json();

            expect(order.orderId).toBeTruthy();

            // Verify cart deletion after order creation
            const cartAfterOrder = await cartApi.getCart(cartId);

            expect(cartAfterOrder.status()).toBe(404);
        }
    );


    // Test 3: Get a specific order
    test('should retrieve an existing order',
        async ({ orderApi, cartApi, productsApi }) => {

            const productsResponse = await productsApi.getAllProducts({
                available: true
            });

            const products = await productsResponse.json();

            expect(products.length).toBeGreaterThan(0);

            const selectedProduct = products[0];

            const cartResponse = await cartApi.createCart();

            const { cartId } = await cartResponse.json();

            const addResponse = await cartApi.addItem(cartId, {
                productId: selectedProduct.id
            });

            expect(addResponse.status()).toBe(201);

            const createOrderResponse = await orderApi.createOrder({
                cartId,
                customerName: 'Playwright Test User'
            });

            expect(createOrderResponse.status()).toBe(201);

            const { orderId } = await createOrderResponse.json();

            // Get the created order
            const response = await orderApi.getOrder(orderId);

            expect(response.status()).toBe(200);

            const order = await response.json();

            expect(order).toBeTruthy();
        }
    );


   

});
