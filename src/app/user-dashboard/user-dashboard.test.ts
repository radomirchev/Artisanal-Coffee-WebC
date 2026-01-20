import { describe, it, expect } from 'vitest';
import UserDashboard from './user-dashboard.js';

describe('UserDashboard', () => {
  it('<app-user-dashboard> is an instance of UserDashboard', async () => {
    const element = document.createElement('app-user-dashboard');
    expect(element).to.be.instanceOf(UserDashboard);
  });
});
