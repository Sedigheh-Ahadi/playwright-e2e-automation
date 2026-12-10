export class CartItemComponent {

    constructor(root) {

        this.root = root;

        this.name = root.locator('.shop-cart-item-name');

        this.price = root.locator('.shop-cart-item-price');

        this.removeButton = root.locator('.shop-cart-item-remove');
    }

    async getName() {
        return await this.name.innerText();
    }

    async getPrice() {
        return await this.price.innerText();
    }

    async remove() {
        await this.removeButton.click();
    }
}