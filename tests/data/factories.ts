import { faker } from "@faker-js/faker";
export interface Customer {
  firstName: string;
  lastName: string;
  postalCode: string;
}
export function hash(s: string) {
  let h = 0;
  for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) | 0;
  return h >>> 0;
}
export function seed(value: number) {
  faker.seed(value);
}
export function makeCustomer(overrides: Partial<Customer> = {}): Customer {
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    postalCode: faker.location.zipCode("#####"),
    ...overrides,
  };
}
