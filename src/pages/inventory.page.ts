import { type Locator, type Page } from '@playwright/test';
import { selectProductIndexes } from '../data/test-data';

export class InventoryPage {
  readonly productCards: Locator;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    this.productCards = page.getByTestId('inventory-item');
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
  }

  async addRandomProducts(productCount = 2): Promise<number> {
    const productIndexes = selectProductIndexes(await this.productCards.count(), productCount);

    for (const index of productIndexes) {
      await this.productCards.nth(index).getByRole('button', { name: 'Add to cart' }).click();
    }

    return productIndexes.length;
  }
}