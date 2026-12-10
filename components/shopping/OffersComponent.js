export class OffersComponent {

    constructor(root) {

        this.root = root;

        this.title = root.getByRole('heading', {
            name: 'Available Offers'
        });

        this.flat10 = root.getByTestId('coupon-chip-FLAT10');

        this.speed20 = root.getByTestId('coupon-chip-SPEED20');

        this.first500 = root.getByTestId('coupon-chip-FIRST500');

        this.offers = root.locator('.shop-coupon-chip');
    }

    async getOfferCount() {
        return await this.offers.count();
    }

    async getAllOffers() {
        return await this.offers.allInnerTexts();
    }

    getOffer(code) {
        return this.root.getByTestId(`coupon-chip-${code}`);
    }

    async getOfferDescription(code) {
        return await this.getOffer(code).innerText();
    }
    
     async getOfferCode(code) {
        return await this.getOffer(code)
            .locator('.coupon-code')
            .innerText();
    }
}