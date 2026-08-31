import { faker } from '@faker-js/faker';

export type CheckoutCustomer = {
  firstName: string;
  lastName: string;
  postalCode: string;
};

export type ApiUser = {
  name: string;
  job: string;
};

export const createCheckoutCustomer = (): CheckoutCustomer => ({
  firstName: faker.person.firstName(),
  lastName: faker.person.lastName(),
  postalCode: faker.location.zipCode('#####'),
});

export const createApiUser = (): ApiUser => ({
  name: faker.person.fullName(),
  job: faker.person.jobTitle(),
});

export const selectProductIndexes = (availableProducts: number, count = 2): number[] => {
  if (availableProducts < count) {
    throw new Error(`Expected at least ${count} products, received ${availableProducts}.`);
  }

  return faker.helpers.arrayElements(
    Array.from({ length: availableProducts }, (_, index) => index),
    count,
  );
};