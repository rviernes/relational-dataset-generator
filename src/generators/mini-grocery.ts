import { phFaker } from '../utils/faker.js';
import { BaseGenerator, type GeneratorOptions, type GeneratedDataset, type ScaleConfig } from './base.js';
import { SCALE_CONFIGS } from '../config/industries.js';

/**
 * Mini Grocery / Convenience Store Generator
 */
export class MiniGroceryGenerator extends BaseGenerator {
  private categories = [
    { id: 'cat-1', name: 'Food & Beverages', parent_id: null, description: 'Packaged food, drinks, snacks' },
    { id: 'cat-2', name: 'Personal Care', parent_id: null, description: 'Toiletries, hygiene products' },
    { id: 'cat-3', name: 'Household Essentials', parent_id: null, description: 'Cleaning, laundry, home care' },
    { id: 'cat-4', name: 'Health & Wellness', parent_id: null, description: 'OTC medicines, vitamins, supplements' },
    { id: 'cat-5', name: 'Baby & Kids', parent_id: null, description: 'Diapers, wipes, baby food, toys' },
    { id: 'cat-6', name: 'Pet Care', parent_id: null, description: 'Pet food, litter, accessories' },
    { id: 'cat-7', name: 'Stationery', parent_id: null, description: 'Office and school supplies' },
    // Subcategories
    { id: 'cat-8', name: 'Canned & Packaged', parent_id: 'cat-1', description: 'Canned goods, instant noodles, ready meals' },
    { id: 'cat-9', name: 'Snacks & Sweets', parent_id: 'cat-1', description: 'Chips, biscuits, candies, chocolates' },
    { id: 'cat-10', name: 'Beverages', parent_id: 'cat-1', description: 'Water, juices, sodas, coffee, tea' },
    { id: 'cat-11', name: 'Dairy & Frozen', parent_id: 'cat-1', description: 'Milk, cheese, yogurt, frozen meals' },
    { id: 'cat-12', name: 'Bread & Bakery', parent_id: 'cat-1', description: 'Bread, pastries, cakes' },
    { id: 'cat-13', name: 'Hair & Body', parent_id: 'cat-2', description: 'Shampoo, soap, lotion, deodorant' },
    { id: 'cat-14', name: 'Oral Care', parent_id: 'cat-2', description: 'Toothpaste, toothbrush, mouthwash' },
    { id: 'cat-15', name: 'Feminine Care', parent_id: 'cat-2', description: 'Sanitary pads, liners, washes' },
    { id: 'cat-16', name: 'Laundry', parent_id: 'cat-3', description: 'Detergent, fabric conditioner, bleach' },
    { id: 'cat-17', name: 'Cleaning', parent_id: 'cat-3', description: 'Multi-surface, bathroom, glass cleaners' },
    { id: 'cat-18', name: 'Paper Goods', parent_id: 'cat-3', description: 'Tissue, paper towels, trash bags' },
    { id: 'cat-19', name: 'Vitamins & Supplements', parent_id: 'cat-4', description: 'Multivitamins, vitamin C, herbal' },
    { id: 'cat-20', name: 'First Aid', parent_id: 'cat-4', description: 'Bandages, antiseptic, ointments' },
    { id: 'cat-21', name: 'Diapers & Wipes', parent_id: 'cat-5', description: 'Baby diapers, wet wipes' },
    { id: 'cat-22', name: 'Baby Food & Milk', parent_id: 'cat-5', description: 'Formula, cereals, purees' },
  ];

  private brands = [
    'Nestle', 'Unilever', 'P&G', 'San Miguel', 'Universal Robina', 'Monde Nissin',
    'CDO', 'Purefoods', 'Century Pacific', 'Mega', 'Argentina', '555', 'Lucky Me',
    'Alaska', 'Magnolia', 'Selecta', 'Cowhead', 'Anchor', 'Dutch Mill',
    'Colgate', 'Closeup', 'Hapee', 'Sensodyne', 'Oral-B',
    'Pampers', 'Huggies', 'Baby Love', 'Sweet Baby',
    'Downy', 'Surf', 'Tide', 'Champion', 'Breeze',
    'Zonrox', 'Domex', 'Mr. Muscle', 'Lysol', 'Kleenex', 'Scott',
    'Enervon', 'Conzace', 'Berocca', 'Centrum', 'Iberet',
    'Johnson & Johnson', 'Cetaphil', 'Nivea', 'Vaseline', 'Human Nature',
  ];

  private units = ['pc', 'pack', 'box', 'bottle', 'can', 'sachet', 'kg', 'g', 'liter', 'ml', 'roll', 'dozen'];

  private vatRates = [0, 0.12]; // VAT-exempt or 12% VAT

  constructor(options: GeneratorOptions) {
    const scale = options.scale || 'medium';
    super(options, SCALE_CONFIGS[scale]);
  }

  async generate(): Promise<GeneratedDataset> {
    this.resetCounters();

    const businessName = phFaker.helpers.arrayElement([
      "Aling Nena's Mini Grocery",
      "Mang Juan's Convenience Store",
      "FreshMart Daily Essentials",
      "Prime Neighborhood Market",
      "Metro Family Supermarket",
    ]);

    // Generate in dependency order
    const categories = this.generateCategories();
    const suppliers = this.generateSuppliers();
    const products = this.generateProducts(categories, suppliers);
    const customers = this.generateCustomers();
    const sales = this.generateSales(customers);
    const saleItems = this.generateSaleItems(sales, products);

    return {
      industry: 'mini-grocery',
      scale: this.options.scale,
      seed: this.options.seed || Date.now(),
      generatedAt: new Date().toISOString(),
      businessName,
      data: {
        categories,
        suppliers,
        products,
        customers,
        sales,
        saleItems,
      },
    };
  }

  private generateCategories() {
    return this.categories.map(cat => ({
      ...cat,
      created_at: this.formatDate(this.randomDateWithinHistory()),
    }));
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

  private generateProducts(categories: any[], suppliers: any[]) {
    const count = this.randomInt(this.scaleConfig.products.min, this.scaleConfig.products.max);
    const products = [];
    const subCategories = categories.filter(c => c.parent_id !== null);

    for (let i = 0; i < count; i++) {
      const category = this.randomElement(subCategories);
      const brand = this.randomElement(this.brands);
      const unit = this.randomElement(this.units);
      const costPrice = this.randomPHP(10, 800);
      const markup = 1.2 + this.rng() * 0.6; // 20-80% markup
      const sellingPrice = Math.round(costPrice * markup * 100) / 100;
      const supplier = this.randomElement(suppliers);
      const vatRate = this.randomElement(this.vatRates);
      const isVatable = vatRate > 0;

      products.push({
        id: this.prefixedId('PROD', 'products'),
        sku: this.sku(category.name, 'products'),
        barcode: this.barcode(),
        name: `${brand} ${this.generateProductName(category.name)}`,
        category_id: category.id,
        brand,
        unit,
        cost_price: costPrice,
        selling_price: sellingPrice,
        supplier_id: supplier.id,
        tax_rate: vatRate,
        is_vatable: isVatable,
        created_at: this.formatDate(this.randomDateWithinHistory()),
      });
    }

    return products;
  }

  private generateCustomers() {
    const count = this.randomInt(this.scaleConfig.customers.min, this.scaleConfig.customers.max);
    const customers = [];
    const loyaltyTiers = ['None', 'Silver', 'Gold', 'Platinum'];

    for (let i = 0; i < count; i++) {
      const name = this.generateName();
      const address = this.generateAddress();
      const tier = this.randomElement(loyaltyTiers);
      const points = tier === 'None' ? 0 : this.randomInt(100, 5000);

      customers.push({
        id: this.prefixedId('CUST', 'customers'),
        name: name.fullName,
        phone: this.generateMobile(),
        email: phFaker.internet.email({ firstName: name.givenName, lastName: name.familyName }),
        address: `${address.barangay}, ${address.city}, ${address.province}`,
        loyalty_tier: tier,
        points_balance: points,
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
    const paymentMethods = ['Cash', 'GCash', 'Maya', 'Credit Card', 'Debit Card', 'Gift Card'];
    const statuses = ['completed', 'completed', 'completed', 'completed', 'completed', 'voided', 'refunded'];

    for (let i = 0; i < totalSales; i++) {
      const customer = this.randomElement(customers);
      const saleDate = this.randomDateWithinHistory();
      const subtotal = this.randomPHP(50, 3000);
      const discount = this.rng() < 0.15 ? this.randomPHP(0, subtotal * 0.15) : 0; // 15% chance of discount
      const vatAmount = subtotal * 0.12; // Simplified - assume all vatable
      const total = subtotal - discount + vatAmount;

      sales.push({
        id: this.prefixedId('SALE', 'sales'),
        customer_id: customer.id,
        sale_date: this.formatDate(saleDate),
        subtotal: Math.round(subtotal * 100) / 100,
        vat_amount: Math.round(vatAmount * 100) / 100,
        discount: Math.round(discount * 100) / 100,
        total: Math.round(total * 100) / 100,
        payment_method: this.randomElement(paymentMethods),
        cashier_id: `CSHR-${this.randomInt(1, 5).toString().padStart(3, '0')}`,
        created_at: this.formatDate(saleDate),
      });
    }

    sales.sort((a, b) => new Date(a.sale_date).getTime() - new Date(b.sale_date).getTime());
    return sales;
  }

  private generateSaleItems(sales: any[], products: any[]) {
    const saleItems = [];

    for (const sale of sales) {
      const saleDate = new Date(sale.sale_date);
      const itemCount = this.randomInt(1, 12);
      const selectedProducts = this.randomSubset(products, 1, Math.min(itemCount, products.length));

      for (const product of selectedProducts) {
        const quantity = this.randomInt(1, 6);
        const unitPrice = product.selling_price;
        const vatRate = product.tax_rate;
        const lineTotal = quantity * unitPrice * (1 + vatRate);

        saleItems.push({
          id: this.prefixedId('SI', 'saleItems'),
          sale_id: sale.id,
          product_id: product.id,
          quantity,
          unit_price: unitPrice,
          vat_rate: vatRate,
          line_total: Math.round(lineTotal * 100) / 100,
          created_at: this.formatDate(saleDate),
        });
      }
    }

    return saleItems;
  }

  private generateSupplierName(): string {
    const types = ['Trading', 'Distributors', 'Wholesale', 'Supply Co.', 'Enterprises', 'Marketing', 'Consumer Goods'];
    const names = ['Metro', 'Philippine', 'Luzon', 'Visayas', 'Mindanao', 'National', 'Capital', 'City', 'Provincial', 'Regional', 'Island', 'Archipelago'];
    const suffixes = ['Inc.', 'Corp.', 'LLC', 'Co.', 'Ltd.'];
    return `${this.randomElement(names)} ${this.randomElement(types)} ${this.randomElement(suffixes)}`;
  }

  private generateProductName(categoryName: string): string {
    const namesByCategory: Record<string, string[]> = {
      'Canned & Packaged': ['Sardines in Tomato Sauce', 'Corned Beef', 'Vienna Sausage', 'Tuna Flakes', 'Meat Loaf', 'Evaporated Milk', 'Condensed Milk', 'Fruit Cocktail', 'Mushrooms', 'Corn Kernels'],
      'Snacks & Sweets': ['Potato Chips', 'Corn Chips', 'Cheese Curls', 'Pretzels', 'Chocolate Cookies', 'Cream Filled Biscuits', 'Candy Mix', 'Chocolate Bar', 'Peanut Brittle', 'Polvoron'],
      'Beverages': ['Cola 1.5L', 'Orange Juice 1L', 'Iced Tea 500ml', 'Coffee 3-in-1', 'Tea Bags 25s', 'Mineral Water 500ml', 'Sports Drink 500ml', 'Energy Drink 250ml', 'Soy Milk 1L', 'Coconut Water 330ml'],
      'Dairy & Frozen': ['Fresh Milk 1L', 'Cheddar Cheese 165g', 'Yogurt Drink', 'Butter 200g', 'Margarine 250g', 'Frozen Nuggets', 'Frozen Fries', 'Ice Cream 1.5L', 'Frozen Vegetables', 'Cheese Sticks'],
      'Bread & Bakery': ['Sliced Bread', 'Hotdog Buns', 'Hamburger Buns', 'Ensaymada', 'Pan de Sal', 'Chiffon Cake', 'Mamon', 'Spanish Bread', 'Cheese Bread', 'Ube Roll'],
      'Hair & Body': ['Shampoo 180ml', 'Conditioner 180ml', 'Body Wash 250ml', 'Bar Soap 135g', 'Lotion 200ml', 'Deodorant Roll-on', 'Hair Oil', 'Body Scrub', 'Hand Soap', 'Talc Powder'],
      'Oral Care': ['Toothpaste 145g', 'Toothbrush Soft', 'Mouthwash 250ml', 'Dental Floss', 'Interdental Brush', 'Toothpaste Twin Pack', 'Kids Toothpaste', 'Whitening Toothpaste', 'Gum Care Toothpaste', 'Mouth Spray'],
      'Feminine Care': ['Sanitary Pads 8s', 'Panty Liners 20s', 'Feminine Wash 150ml', 'Tampons 8s', 'Overnight Pads 6s', 'Daily Liners 30s', 'Menstrual Cup', 'Period Panty', 'Heating Patch', 'Intimate Wipes'],
      'Laundry': ['Detergent Powder 1kg', 'Detergent Liquid 1L', 'Fabric Conditioner 900ml', 'Bleach 1L', 'Stain Remover', 'Detergent Pods 15s', 'Bar Soap Laundry', 'Color Safe Bleach', 'Delicate Wash', 'Laundry Sanitizer'],
      'Cleaning': ['Multi-Surface Cleaner 500ml', 'Bathroom Cleaner 500ml', 'Glass Cleaner 500ml', 'Floor Cleaner 1L', 'Toilet Bowl Cleaner 500ml', 'Kitchen Degreaser 500ml', 'Disinfectant Spray 300ml', 'Air Freshener 320ml', 'Mold Remover', 'Drain Cleaner'],
      'Paper Goods': ['Bath Tissue 12 rolls', 'Facial Tissue 3-ply', 'Paper Towels 2 rolls', 'Trash Bags XL 10s', 'Trash Bags L 25s', 'Wet Wipes 80 pulls', 'Kitchen Towels', 'Napkins 50s', 'Table Napkins', 'Cotton Balls 100s'],
      'Vitamins & Supplements': ['Vitamin C 500mg 30s', 'Multivitamins 30s', 'Vitamin D3 1000IU', 'Zinc 30s', 'Fish Oil 30s', 'Collagen 30s', 'Glutathione 30s', 'B-Complex 30s', 'Iron 30s', 'Calcium 30s'],
      'First Aid': ['Band-Aid 50s', 'Cotton Balls 150s', 'Alcohol 500ml', 'Betadine 60ml', 'Burn Ointment', 'Muscle Pain Patch', 'Gauze Pad', 'Medical Tape', 'Cotton Buds 200s', 'Thermometer'],
      'Diapers & Wipes': ['Diapers NB 24s', 'Diapers S 34s', 'Diapers M 30s', 'Diapers L 26s', 'Diapers XL 22s', 'Wipes 80 pulls', 'Wipes Refill 60s', 'Swim Diapers 12s', 'Cloth Diapers', 'Diaper Rash Cream'],
      'Baby Food & Milk': ['Formula Stage 1 900g', 'Formula Stage 2 900g', 'Formula Stage 3 900g', 'Cereal Rice 200g', 'Cereal Wheat 200g', 'Puree Apple 113g', 'Puree Banana 113g', 'Snacks Puffs', 'Teething Biscuits', 'Growing Up Milk 1.8kg'],
      'Pet Care': ['Dog Food 1kg', 'Cat Food 1kg', 'Dog Treats', 'Cat Litter 5kg', 'Pet Shampoo', 'Flea Powder', 'Pet Wipes', 'Dog Vitamins', 'Cat Vitamins', 'Pet Bed'],
      'Stationery': ['Ballpen 12s', 'Notebook 80 leaves', 'Pencil 12s', 'Bond Paper A4', 'Scissors', 'Glue 130g', 'Tape 24mm', 'Stapler', 'Staple Wire', 'Highlighter'],
    };

    const names = namesByCategory[categoryName] || ['Assorted Product'];
    return this.randomElement(names);
  }

  getEntitySchemas(): Record<string, string[]> {
    return {
      categories: ['id', 'name', 'parent_id', 'description', 'created_at'],
      suppliers: ['id', 'name', 'contact_person', 'phone', 'email', 'address', 'payment_terms', 'created_at'],
      products: ['id', 'sku', 'barcode', 'name', 'category_id', 'brand', 'unit', 'cost_price', 'selling_price', 'supplier_id', 'tax_rate', 'is_vatable', 'created_at'],
      customers: ['id', 'name', 'phone', 'email', 'address', 'loyalty_tier', 'points_balance', 'created_at'],
      sales: ['id', 'customer_id', 'sale_date', 'subtotal', 'vat_amount', 'discount', 'total', 'payment_method', 'cashier_id', 'created_at'],
      saleItems: ['id', 'sale_id', 'product_id', 'quantity', 'unit_price', 'vat_rate', 'line_total'],
    };
  }
}