import { describe, it, expect } from 'vitest';
import InventoryPage from './inventory-page.js';

describe('InventoryPage', () => {
  it('<app-inventory-page> is an instance of InventoryPage', async () => {
    const element = document.createElement('app-inventory-page');
    expect(element).to.be.instanceOf(InventoryPage);
  });
});
