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

        // POST API section
        this.postCard = this.networkSection.getByTestId('api-post-card');

        this.postTitleInput = this.postCard.getByTestId('post-title');
        this.postBodyInput = this.postCard.getByTestId('post-body');
        this.submitPostButton = this.postCard.getByTestId('submit-post-btn');

        this.postStatus = this.postCard.getByTestId('post-status');
        this.postResult = this.postCard.getByTestId('post-result');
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

    async enterPostTitle(title) {
        await this.postTitleInput.fill(title);
    }

    async enterPostBody(body) {
        await this.postBodyInput.fill(body);
    }

    async submitPost() {
        await this.submitPostButton.click();
    }

    async getPostStatus() {
        return await this.postStatus.innerText();
    }

    async getPostResult() {
        return await this.postResult.innerText();
    }
    async fillPostForm(title, body) {
        await this.postTitleInput.fill(title);
        await this.postBodyInput.fill(body);
    }
    async expectPostResultToContain(title, body) {
        await expect(this.postResult).toContainText(title);
        await expect(this.postResult).toContainText(body);
    }

    async expectFetchUsersErrorToShow() {
    await expect(this.page.getByTestId('fetch-users-status'))
        .toContainText(/error|failed|network/i);
}
}
