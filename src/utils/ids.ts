/**
 * ID generation utilities for referential integrity
 */

let idCounters: Record<string, number> = {};

/**
 * Reset all ID counters (useful for testing/seeding)
 */
export function resetIdCounters(): void {
  idCounters = {};
}

/**
 * Get next sequential ID for a given entity type
 */
export function nextId(entityType: string): number {
  if (!idCounters[entityType]) {
    idCounters[entityType] = 0;
  }
  return ++idCounters[entityType];
}

/**
 * Generate a prefixed ID (e.g., "CUST-0001", "PROD-0042")
 */
export function generatePrefixedId(prefix: string, entityType: string, padLength: number = 4): string {
  const num = nextId(entityType);
  return `${prefix}-${String(num).padStart(padLength, '0')}`;
}

/**
 * Generate SKU for products
 */
export function generateSku(category: string, entityType: string): string {
  const catPrefix = category.slice(0, 3).toUpperCase();
  const num = nextId(entityType);
  return `${catPrefix}-${String(num).padStart(5, '0')}`;
}

/**
 * Generate barcode (EAN-13 format simulation)
 */
export function generateBarcode(): string {
  // EAN-13: 13 digits, first 2-3 are country code (480 for Philippines)
  const countryCode = '480';
  const manufacturerCode = String(Math.floor(Math.random() * 100000)).padStart(5, '0');
  const productCode = String(Math.floor(Math.random() * 100000)).padStart(5, '0');
  const checkDigit = Math.floor(Math.random() * 10);
  return `${countryCode}${manufacturerCode}${productCode}${checkDigit}`;
}

/**
 * Generate batch number for pharmacy
 */
export function generateBatchNumber(): string {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randomPart = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `B${datePart}-${randomPart}`;
}

/**
 * Generate prescription number
 */
export function generatePrescriptionNumber(): string {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randomPart = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `RX-${datePart}-${randomPart}`;
}

/**
 * Generate PO number
 */
export function generatePONumber(): string {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randomPart = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `PO-${datePart}-${randomPart}`;
}

/**
 * Generate delivery receipt number
 */
export function generateDRNumber(): string {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randomPart = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `DR-${datePart}-${randomPart}`;
}

/**
 * Get current count for an entity type
 */
export function getIdCount(entityType: string): number {
  return idCounters[entityType] || 0;
}