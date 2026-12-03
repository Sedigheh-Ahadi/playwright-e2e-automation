import { expect } from '@playwright/test';
export class NetworkPage {

    constructor(page) {

        this.page = page;

        // Network & API section
        this.networkSection = page.locator('#network');

        this.networkHeading = this.networkSection.locator(
            '#networkTitle'
        );

        // Fetch Users API
        this.fetchUsersHeading = this.networkSection.locator(
            '#fetchUsersTitle'
        );

        this.fetchUsersButton = this.networkSection.getByTestId(
            'fetch-users-btn'
        );

        this.fetchUsersStatus = this.networkSection.getByTestId(
            'fetch-users-status'
        );

        this.fetchUsersResult = this.networkSection.getByTestId(
            'fetch-users-result'
        );
    }


    async goto() {

        await this.page.goto('https://playwrightlab.github.io/');

    }


    async openNetworkSection() {

        await this.networkSection.scrollIntoViewIfNeeded();

    }


    async fetchUsers() {

        await this.fetchUsersButton.click();

    }

    async expectFetchUsersResultToContain(expectedText) {

        await expect(this.fetchUsersResult)
            .toContainText(expectedText);

    }

    async expectFetchUsersStatusToShow(statusCode, userCount) {

    await expect(this.fetchUsersStatus)
        .toContainText(String(statusCode));

    await expect(this.fetchUsersStatus)
        .toContainText(String(userCount));
}

}
