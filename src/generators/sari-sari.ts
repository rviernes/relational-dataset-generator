import { phFaker } from '../utils/faker.js';
import { BaseGenerator, type GeneratorOptions, type GeneratedDataset, type ScaleConfig } from './base.js';
import { SCALE_CONFIGS } from '../config/industries.js';

/**
 * Sari-sari Store Generator
 */
export class SariSariGenerator extends BaseGenerator {
  private categories = [
    'Canned Goods', 'Noodles', 'Snacks', 'Beverages', 'Condiments',
    'Cooking Essentials', 'Personal Care', 'Household', 'School Supplies', 'Others'
  ];

  private brands = [
    'Universal Robina', 'San Miguel', 'Nestle', 'Unilever', 'P&G',
    'Colgate-Palmolive', 'Liwayway', 'Monde Nissin', 'CDO', 'Purefoods',
    'Century Pacific', 'Mega', 'Argentina', '555', 'Lucky Me',
  ];

  private units = ['pc', 'pack', 'box', 'bottle', 'sachet', 'can', 'kg', 'liter'];

  constructor(options: GeneratorOptions) {
    const scale = options.scale || 'medium';
    super(options, SCALE_CONFIGS[scale]);
  }

  async generate(): Promise<GeneratedDataset> {
    this.resetCounters();

    const businessName = phFaker.helpers.arrayElement([
      "Aling Nena's Sari-sari Store",
      "Mang Juan's Variety Store",
      "Tita Rosa's Mini Mart",
      "Lola Coring's Convenience Store",
      "Kuya Ben's General Merchandise",
    ]);

    // Generate in dependency order
    const suppliers = this.generateSuppliers();
    const products = this.generateProducts(suppliers);
    const customers = this.generateCustomers();
    const sales = this.generateSales(customers);
    const saleItems = this.generateSaleItems(sales, products);

    return {
      industry: 'sari-sari',
      scale: this.options.scale,
      seed: this.options.seed || Date.now(),
      generatedAt: new Date().toISOString(),
      businessName,
      data: {
        suppliers,
        products,
        customers,
        sales,
        saleItems,
      },
    };
  }

  private generateSuppliers() {
    const count = this.randomInt(this.scaleConfig.suppliers.min, this.scaleConfig.suppliers.max);
    const suppliers = [];

    for (let i = 0; i < count; i++) {
      const name = this.generateSupplierName();
      const address = this.generateAddress();
      suppliers.push({
        id: this.prefixedId('SUP', 'suppliers'),
        name,
        contact_person: this.generateName().fullName,
        phone: this.generateMobile(),
        email: phFaker.internet.email({ provider: 'gmail.com' }),
        address: `${address.barangay}, ${address.city}, ${address.province}`,
        payment_terms: this.randomElement(['COD', 'Net 15', 'Net 30', 'Net 45', 'Net 60']),
        created_at: this.formatDate(this.randomDateWithinHistory()),
      });
    }

    return suppliers;
  }

  private generateProducts(suppliers: any[]) {
    const count = this.randomInt(this.scaleConfig.products.min, this.scaleConfig.products.max);
    const products = [];

    for (let i = 0; i < count; i++) {
      const category = this.randomElement(this.categories);
      const brand = this.randomElement(this.brands);
      const unit = this.randomElement(this.units);
      const costPrice = this.randomPHP(5, 500);
      const markup = 1.15 + this.rng() * 0.5; // 15-65% markup
      const sellingPrice = Math.round(costPrice * markup * 100) / 100;
      const supplier = this.randomElement(suppliers);

      products.push({
        id: this.prefixedId('PROD', 'products'),
        sku: this.sku(category, 'products'),
        name: `${brand} ${this.generateProductName(category)}`,
        category,
        brand,
        unit,
        cost_price: costPrice,
        selling_price: sellingPrice,
        supplier_id: supplier.id,
        created_at: this.formatDate(this.randomDateWithinHistory()),
      });
    }

    return products;
  }

  private generateCustomers() {
    const count = this.randomInt(this.scaleConfig.customers.min, this.scaleConfig.customers.max);
    const customers = [];

    for (let i = 0; i < count; i++) {
      const name = this.generateName();
      const address = this.generateAddress();
      const isRegular = this.rng() < 0.3; // 30% regular customers

      customers.push({
        id: this.prefixedId('CUST', 'customers'),
        name: name.fullName,
        phone: this.generateMobile(),
        address_barangay: address.barangay,
        address_city: address.city,
        address_province: address.province,
        region: address.region,
        created_at: this.formatDate(this.randomDateWithinHistory()),
      });
    }

    return customers;
  }

  private generateSales(customers: any[]) {
    const totalMonths = this.scaleConfig.monthsOfHistory;
    const ordersPerMonth = this.randomInt(this.scaleConfig.ordersPerMonth.min, this.scaleConfig.ordersPerMonth.max);
    const totalSales = ordersPerMonth * totalMonths;
    const sales = [];
    const paymentMethods = ['Cash', 'GCash', 'Maya', 'Credit Card', 'Debit Card'];
    const statuses = ['completed', 'completed', 'completed', 'completed', 'voided']; // 80% completed

    for (let i = 0; i < totalSales; i++) {
      const customer = this.randomElement(customers);
      const saleDate = this.randomDateWithinHistory();
      const subtotal = this.randomPHP(20, 2000);
      const discount = this.rng() < 0.1 ? this.randomPHP(0, subtotal * 0.1) : 0; // 10% chance of discount
      const tax = subtotal * 0.12; // 12% VAT
      const total = subtotal - discount + tax;

      sales.push({
        id: this.prefixedId('SALE', 'sales'),
        customer_id: customer.id,
        sale_date: this.formatDate(saleDate),
        subtotal: Math.round(subtotal * 100) / 100,
        discount: Math.round(discount * 100) / 100,
        tax: Math.round(tax * 100) / 100,
        total: Math.round(total * 100) / 100,
        payment_method: this.randomElement(paymentMethods),
        status: this.randomElement(statuses),
        created_at: this.formatDate(saleDate),
      });
    }

    // Sort by date
    sales.sort((a, b) => new Date(a.sale_date).getTime() - new Date(b.sale_date).getTime());
    return sales;
  }

  private generateSaleItems(sales: any[], products: any[]) {
    const saleItems = [];

    for (const sale of sales) {
      const saleDate = new Date(sale.sale_date);
      const itemCount = this.randomInt(1, 8);
      const selectedProducts = this.randomSubset(products, 1, Math.min(itemCount, products.length));

      for (const product of selectedProducts) {
        const quantity = this.randomInt(1, 5);
        const unitPrice = product.selling_price;
        const lineTotal = quantity * unitPrice;

        saleItems.push({
          id: this.prefixedId('SI', 'saleItems'),
          sale_id: sale.id,
          product_id: product.id,
          quantity,
          unit_price: unitPrice,
          line_total: Math.round(lineTotal * 100) / 100,
          created_at: this.formatDate(saleDate),
        });
      }
    }

    return saleItems;
  }

  private generateSupplierName(): string {
    const types = ['Trading', 'Distributors', 'Wholesale', 'Supply Co.', 'Enterprises', 'Marketing'];
    const names = ['Metro', 'Philippine', 'Luzon', 'Visayas', 'Mindanao', 'National', 'Capital', 'City', 'Provincial', 'Regional'];
    const suffixes = ['Inc.', 'Corp.', 'LLC', 'Co.'];
    return `${this.randomElement(names)} ${this.randomElement(types)} ${this.randomElement(suffixes)}`;
  }

  private generateProductName(category: string): string {
    const namesByCategory: Record<string, string[]> = {
      'Canned Goods': ['Sardines', 'Corned Beef', 'Vienna Sausage', 'Tuna', 'Meat Loaf', 'Evaporated Milk', 'Condensed Milk'],
      'Noodles': ['Pancit Canton', 'Bihon', 'Sotanghon', 'Miki', 'Lomi', 'Spaghetti', 'Macaroni'],
      'Snacks': ['Chicharon', 'Chips', 'Crackers', 'Biscuits', 'Candy', 'Chocolate', 'Peanuts'],
      'Beverages': ['Soft Drinks', 'Juice', 'Coffee', 'Tea', 'Water', 'Sports Drink', 'Energy Drink'],
      'Condiments': ['Soy Sauce', 'Vinegar', 'Fish Sauce', 'Ketchup', 'Mayonnaise', 'Chili Sauce', 'Oyster Sauce'],
      'Cooking Essentials': ['Oil', 'Salt', 'Sugar', 'Flour', 'Baking Powder', 'Yeast', 'MSG'],
      'Personal Care': ['Shampoo', 'Soap', 'Toothpaste', 'Deodorant', 'Lotion', 'Tissue', 'Sanitary Napkin'],
      'Household': ['Detergent', 'Fabric Conditioner', 'Bleach', 'Dishwashing Liquid', 'Trash Bag', 'Sponge'],
      'School Supplies': ['Notebook', 'Ballpen', 'Pencil', 'Paper', 'Eraser', 'Ruler', 'Glue'],
      'Others': ['Battery', 'Light Bulb', 'Match', 'Candle', 'Plastic Bag', 'Rubber Band'],
    };

    const names = namesByCategory[category] || ['Product'];
    return this.randomElement(names);
  }

  getEntitySchemas(): Record<string, string[]> {
    return {
      suppliers: ['id', 'name', 'contact_person', 'phone', 'email', 'address', 'payment_terms', 'created_at'],
      products: ['id', 'sku', 'name', 'category', 'brand', 'unit', 'cost_price', 'selling_price', 'supplier_id', 'created_at'],
      customers: ['id', 'name', 'phone', 'address_barangay', 'address_city', 'address_province', 'region', 'created_at'],
      sales: ['id', 'customer_id', 'sale_date', 'subtotal', 'discount', 'tax', 'total', 'payment_method', 'status', 'created_at'],
      saleItems: ['id', 'sale_id', 'product_id', 'quantity', 'unit_price', 'line_total'],
    };
  }
}