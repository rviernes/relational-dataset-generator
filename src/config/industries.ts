import type { IndustryConfig, ScaleConfig } from '../generators/base.js';

/**
 * Scale configurations for dataset generation
 */
export const SCALE_CONFIGS: Record<string, ScaleConfig> = {
  small: {
    customers: { min: 50, max: 100 },
    products: { min: 100, max: 200 },
    suppliers: { min: 5, max: 10 },
    ordersPerMonth: { min: 200, max: 500 },
    monthsOfHistory: 6,
  },
  medium: {
    customers: { min: 200, max: 500 },
    products: { min: 500, max: 1000 },
    suppliers: { min: 15, max: 30 },
    ordersPerMonth: { min: 1000, max: 3000 },
    monthsOfHistory: 12,
  },
  large: {
    customers: { min: 1000, max: 2000 },
    products: { min: 2000, max: 5000 },
    suppliers: { min: 50, max: 100 },
    ordersPerMonth: { min: 10000, max: 20000 },
    monthsOfHistory: 24,
  },
};

/**
 * Industry configurations
 */
export const INDUSTRY_CONFIGS: Record<string, IndustryConfig> = {
  'sari-sari': {
    id: 'sari-sari',
    name: 'Sari-sari Store',
    description: 'Neighborhood convenience store',
    entities: ['customers', 'suppliers', 'products', 'sales', 'saleItems'],
    entityOrder: ['suppliers', 'products', 'customers', 'sales', 'saleItems'],
    nameGenerator: 'generateSariSariName',
  },
  'carinderia': {
    id: 'carinderia',
    name: 'Carinderia / Food Stall',
    description: 'Small eatery serving Filipino meals',
    entities: ['menuItems', 'recipes', 'customers', 'orders', 'orderItems'],
    entityOrder: ['menuItems', 'recipes', 'customers', 'orders', 'orderItems'],
    nameGenerator: 'generateCarinderiaName',
  },
  'mini-grocery': {
    id: 'mini-grocery',
    name: 'Mini Grocery / Convenience Store',
    description: 'Small grocery with organized categories',
    entities: ['categories', 'suppliers', 'products', 'customers', 'sales', 'saleItems'],
    entityOrder: ['categories', 'suppliers', 'products', 'customers', 'sales', 'saleItems'],
    nameGenerator: 'generateGroceryName',
  },
  'pharmacy': {
    id: 'pharmacy',
    name: 'Pharmacy / Drugstore',
    description: 'Licensed pharmacy with prescription handling',
    entities: ['categories', 'manufacturers', 'medicines', 'customers', 'prescriptions', 'sales', 'saleItems'],
    entityOrder: ['categories', 'manufacturers', 'medicines', 'customers', 'prescriptions', 'sales', 'saleItems'],
    nameGenerator: 'generatePharmacyName',
  },
  'hardware': {
    id: 'hardware',
    name: 'Hardware / Construction Supply',
    description: 'Construction materials and hardware store',
    entities: ['categories', 'suppliers', 'materials', 'contractors', 'purchaseOrders', 'poItems', 'deliveries', 'sales', 'saleItems'],
    entityOrder: ['categories', 'suppliers', 'materials', 'contractors', 'purchaseOrders', 'poItems', 'deliveries', 'sales', 'saleItems'],
    nameGenerator: 'generateHardwareName',
  },
};

/**
 * Get industry config by ID
 */
export function getIndustryConfig(industryId: string): IndustryConfig | undefined {
  return INDUSTRY_CONFIGS[industryId];
}

/**
 * Get all industry IDs
 */
export function getAllIndustryIds(): string[] {
  return Object.keys(INDUSTRY_CONFIGS);
}

/**
 * Validate industry ID
 */
export function isValidIndustry(industryId: string): boolean {
  return industryId in INDUSTRY_CONFIGS;
}