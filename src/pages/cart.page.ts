import { type Locator, type Page } from '@playwright/test';

export class CartPage {
  readonly checkoutButton: Locator;
  readonly itemRemoveButtons: Locator;

  constructor(page: Page) {
    this.checkoutButton = page.getByTestId('checkout');
    this.itemRemoveButtons = page.getByRole('button', { name: 'Remove' });
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }
}