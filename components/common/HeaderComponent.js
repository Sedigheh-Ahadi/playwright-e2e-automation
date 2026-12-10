export class HeaderComponent {

    constructor(root) {

        this.root = root;

        this.logo = root.getByTestId('logo');

        this.locatorsLink = root.getByTestId('nav-locators');

        this.menu = root.getByTestId('nav-menu');

        this.dropdownMenu = root.getByTestId('dropdown-menu');

        this.loginButton = root.getByTestId('nav-login');

        this.logoutButton = root.getByTestId('nav-logout');

        this.themeToggle = root.getByTestId('theme-toggle');

        this.hamburgerButton = root.getByRole('button', {
            name: 'Toggle menu'
        });
    }

    async clickLogo() {
        await this.logo.click();
    }

    async clickLocators() {
        await this.locatorsLink.click();
    }

    async clickMenu() {
        await this.menu.click();
    }

    async hoverMenu() {
        await this.menu.hover();
    }

    getMenuItem(section) {
        return this.dropdownMenu.getByTestId(`nav-${section}`);
    }

    async clickMenuItem(section) {
        await this.getMenuItem(section).click();
    }

    async clickLogin() {
        await this.loginButton.click();
    }

    async clickLogout() {
        await this.logoutButton.click();
    }

    async toggleTheme() {
        await this.themeToggle.click();
    }

    async toggleMobileMenu() {
        await this.hamburgerButton.click();
    }
}