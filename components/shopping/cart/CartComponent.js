import { CartItemComponent } from './CartItemComponent.js';

export class CartComponent {

    constructor(root) {

        this.root = root;

        this.title = root.getByRole('heading', {
            name: 'Shopping Cart'
        });

        this.count = root.getByTestId('shop-cart-count');

        this.items = root.locator('.shop-cart-item');

        this.emptyMessage = root.locator('.shop-cart-empty');

        this.summary = root.getByTestId('shop-cart-summary');

        this.couponInput = root.getByTestId('shop-coupon-input');

        this.applyCouponButton = root.getByTestId('shop-apply-coupon');

        this.couponMessage = root.getByTestId('shop-coupon-msg');

        this.subtotal = root.getByTestId('shop-subtotal');

        this.discount = root.getByTestId('shop-discount');

        this.total = root.getByTestId('shop-total');

        this.checkoutButton = root.getByTestId('shop-checkout-btn');
    }

    getItem(productId) {

        const itemRoot = this.root.getByTestId(
            `cart-item-${productId}`
        );

        return new CartItemComponent(itemRoot);
    }

    async getAllItems() {

        const items = await this.items.all();

        return items.map(
            item => new CartItemComponent(item)
        );
    }

    async getItemCount() {
        return await this.items.count();
    }

    async applyCoupon(code) {

        await this.couponInput.fill(code);

        await this.applyCouponButton.click();
    }

    async getCouponMessage() {
        return await this.couponMessage.innerText();
    }

    async getSubtotal() {
        return await this.subtotal.innerText();
    }

    async getDiscount() {
        return await this.discount.innerText();
    }

    async getTotal() {
        return await this.total.innerText();
    }

    async proceedToCheckout() {
        await this.checkoutButton.click();
    }
}