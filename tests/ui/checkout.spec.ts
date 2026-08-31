import { expect, test } from '@playwright/test';
import { AUTH_STORAGE_STATE, PRODUCTS_TO_ADD } from '../../src/config/test-constants';
import { CartPage } from '../../src/pages/cart.page';
import { CheckoutPage } from '../../src/pages/checkout.page';
import { createCheckoutCustomer, type CheckoutCustomer } from '../../src/data/test-data';
import { InventoryPage } from '../../src/pages/inventory.page';

test.use({ storageState: AUTH_STORAGE_STATE });

test.describe('authenticated checkout', () => {
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;
  let selectedProductCount: number;
  let checkoutCustomer: CheckoutCustomer;

  test.beforeEach(async ({ page }) => {
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);
    selectedProductCount = PRODUCTS_TO_ADD;
    checkoutCustomer = createCheckoutCustomer();
    await page.goto('/inventory.html');
  });

  test('standard user completes checkout with randomly selected products', async () => {
    await expect(inventoryPage.productCards.first()).toBeVisible();
    await inventoryPage.addRandomProducts(selectedProductCount);
    await expect(inventoryPage.cartBadge).toHaveText(String(selectedProductCount));
    await inventoryPage.cartLink.click();
    await expect(cartPage.itemRemoveButtons).toHaveCount(selectedProductCount);
    await cartPage.checkout();
    await checkoutPage.submitCustomerDetails(checkoutCustomer);
    await checkoutPage.finish();
    await expect(checkoutPage.confirmationMessage).toHaveText('Thank you for your order!');
    await inventoryPage.cartLink.click();
    await expect(cartPage.itemRemoveButtons).toHaveCount(0);
  });
});

test.describe('checkout validation', () => {
  let checkoutPage: CheckoutPage;
  test.beforeEach(async ({ page }) => {
    checkoutPage = new CheckoutPage(page);
    await page.goto('/checkout-step-one.html');
  });

  test('checkout rejects missing required customer details', async () => {
    await checkoutPage.submitCustomerDetails({ firstName: '', lastName: '', postalCode: '' });
    await expect(checkoutPage.errorMessage).toContainText('First Name is required');
  });
});