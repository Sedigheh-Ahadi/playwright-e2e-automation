export class ProductCardComponent {

    constructor(root) {

        this.root = root;

        this.image = root.locator('.shop-card-img img');

        this.badge = root.locator('.shop-badge');

        this.title = root.locator('.shop-card-title');

        this.description = root.locator('.shop-card-desc');

        this.price = root.locator('.shop-card-price');

        this.addToCartButton = root.getByRole('button', {
            name: 'Add to Cart',
            exact: true
        });

        this.buyNowButton = root.getByRole('button', {
            name: 'Buy Now',
            exact: true
        });
    }

    async getTitle() {
        return await this.title.innerText();
    }

    async getDescription() {
        return await this.description.innerText();
    }

    async getPrice() {
        return await this.price.innerText();
    }

    async getBadge() {
        return await this.badge.innerText();
    }

    async addToCart() {
        await this.addToCartButton.click();
    }

    async buyNow() {
        await this.buyNowButton.click();
    }
}