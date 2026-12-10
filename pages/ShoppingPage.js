import { HeaderComponent } from '../components/common/HeaderComponent.js';
import { ProductGridComponent } from '../components/shopping/product-grid/ProductGridComponent.js';
import { OffersComponent } from '../components/shopping/OffersComponent.js';
import { CartComponent } from '../components/shopping/cart/CartComponent.js';

export class ShoppingPage {

    constructor(page) {

        this.page = page;

        this.header = new HeaderComponent(
            page.locator('#navbar')
        );

        this.products = new ProductGridComponent(
            page.getByTestId('shop-products')
        );

        this.offers = new OffersComponent(
            page.getByTestId('shop-coupons-display')
        );

        this.cart = new CartComponent(
            page.getByTestId('shop-cart-panel')
        );
    }

    async goto() {
        await this.page.goto('/');
    }

     async openShoppingSection() {

        await this.products.scrollIntoViewIfNeeded();

    }
    
}