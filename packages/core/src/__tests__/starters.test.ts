import { describe, it, expect } from 'vitest';
import { expoStarterCatalog, getStarterById, listStartersByCategory } from '../starters';

describe('Expo Starter Catalog', () => {
  it('should export all 5 canonical starters', () => {
    expect(expoStarterCatalog.length).toBe(5);
    const ids = expoStarterCatalog.map((s) => s.id);
    expect(ids).toContain('blank-starter');
    expect(ids).toContain('auth-app');
    expect(ids).toContain('ecommerce-app');
    expect(ids).toContain('task-manager');
    expect(ids).toContain('admin-dashboard');
  });

  it('should retrieve a starter by id', () => {
    const starter = getStarterById('ecommerce-app');
    expect(starter).toBeDefined();
    expect(starter?.category).toBe('commerce');
    expect(starter?.recommendedFeatures).toContain('sqlite');
    expect(starter?.defaultScreens).toContain('Cart');
  });

  it('should filter starters by category', () => {
    const authStarters = listStartersByCategory('auth');
    expect(authStarters.length).toBe(1);
    expect(authStarters[0].id).toBe('auth-app');
  });
});
