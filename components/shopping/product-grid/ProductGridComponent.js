import { ProductCardComponent } from './ProductCardComponent.js';

export class ProductGridComponent {

    constructor(root) {

        this.root = root;

        this.productCards = root.locator('.shop-card');
    }

    getProduct(productId) {

        const productRoot = this.root.getByTestId(
            `product-${productId}`
        );

        return new ProductCardComponent(productRoot);
    }

    async getAllProducts() {

        const products = await this.productCards.all();

        return products.map(
            product => new ProductCardComponent(product)
        );
    }

    async getProductCount() {
        return await this.productCards.count();
    }
}