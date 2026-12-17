import { phFaker, formatPHP, generatePHAddress, generatePHName, generatePHMobile, generatePHLandline } from '../utils/faker.js';
import { resetIdCounters, nextId, generatePrefixedId, generateSku, generateBarcode } from '../utils/ids.js';

/**
 * Scale configuration
 */
export interface ScaleConfig {
  customers: { min: number; max: number };
  products: { min: number; max: number };
  suppliers: { min: number; max: number };
  ordersPerMonth: { min: number; max: number };
  monthsOfHistory: number;
}

/**
 * Industry configuration
 */
export interface IndustryConfig {
  id: string;
  name: string;
  description: string;
  entities: string[];
  entityOrder: string[];
  nameGenerator: string;
}

/**
 * Base record interface
 */
export interface BaseRecord {
  id: string | number;
  created_at?: string;
}

/**
 * Generated dataset
 */
export interface GeneratedDataset {
  industry: string;
  scale: string;
  seed: number;
  generatedAt: string;
  businessName: string;
  data: Record<string, BaseRecord[]>;
}

/**
 * Generator options
 */
export interface GeneratorOptions {
  industry: string;
  scale: 'small' | 'medium' | 'large';
  seed?: number;
  monthsOfHistory?: number;
}

/**
 * Base generator class
 */
export abstract class BaseGenerator {
  protected options: GeneratorOptions;
  protected scaleConfig: ScaleConfig;
  protected rng: () => number;

  constructor(options: GeneratorOptions, scaleConfig: ScaleConfig) {
    this.options = options;
    this.scaleConfig = scaleConfig;
    this.rng = () => phFaker.number.float({ min: 0, max: 1 });
  }

  /**
   * Get random integer in range
   */
  protected randomInt(min: number, max: number): number {
    return Math.floor(this.rng() * (max - min + 1)) + min;
  }

  /**
   * Get random element from array
   */
  protected randomElement<T>(array: T[]): T {
    return array[this.randomInt(0, array.length - 1)];
  }

  /**
   * Get random subset of array
   */
  protected randomSubset<T>(array: T[], minCount: number, maxCount: number): T[] {
    const count = this.randomInt(minCount, maxCount);
    const shuffled = [...array].sort(() => this.rng() - 0.5);
    return shuffled.slice(0, count);
  }

  /**
   * Generate random date within months of history
   */
  protected randomDateWithinHistory(): Date {
    const now = new Date();
    const monthsAgo = this.randomInt(0, this.scaleConfig.monthsOfHistory);
    const daysAgo = monthsAgo * 30 + this.randomInt(0, 29);
    const date = new Date(now);
    date.setDate(date.getDate() - daysAgo);
    date.setHours(this.randomInt(8, 20), this.randomInt(0, 59), this.randomInt(0, 59));
    return date;
  }

  /**
   * Format date as ISO string
   */
  protected formatDate(date: Date): string {
    return date.toISOString();
  }

  /**
   * Generate Philippine address
   */
  protected generateAddress() {
    return generatePHAddress();
  }

  /**
   * Generate Philippine name
   */
  protected generateName() {
    return generatePHName();
  }

  /**
   * Generate Philippine mobile
   */
  protected generateMobile() {
    return generatePHMobile();
  }

  /**
   * Generate Philippine landline
   */
  protected generateLandline() {
    return generatePHLandline();
  }

  /**
   * Generate formatted PHP amount
   */
  protected formatPHP(amount: number): string {
    return formatPHP(amount);
  }

  /**
   * Generate raw PHP amount (number)
   */
  protected randomPHP(min: number, max: number, decimals: number = 2): number {
    const value = this.rng() * (max - min) + min;
    return Math.round(value * Math.pow(10, decimals)) / Math.pow(10, decimals);
  }

  /**
   * Reset ID counters before generation
   */
  protected resetCounters(): void {
    resetIdCounters();
  }

  /**
   * Get next sequential ID
   */
  protected nextId(entityType: string): number {
    return nextId(entityType);
  }

  /**
   * Generate prefixed ID
   */
  protected prefixedId(prefix: string, entityType: string, padLength?: number): string {
    return generatePrefixedId(prefix, entityType, padLength);
  }

  /**
   * Generate SKU
   */
  protected sku(category: string, entityType: string): string {
    return generateSku(category, entityType);
  }

  /**
   * Generate barcode
   */
  protected barcode(): string {
    return generateBarcode();
  }

  /**
   * Abstract method to generate all data
   */
  abstract generate(): Promise<GeneratedDataset>;

  /**
   * Abstract method to get entity schemas for export
   */
  abstract getEntitySchemas(): Record<string, string[]>;
}