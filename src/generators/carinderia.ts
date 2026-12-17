import { phFaker } from '../utils/faker.js';
import { BaseGenerator, type GeneratorOptions, type GeneratedDataset, type ScaleConfig } from './base.js';
import { SCALE_CONFIGS } from '../config/industries.js';

/**
 * Carinderia / Food Stall Generator
 */
export class CarinderiaGenerator extends BaseGenerator {
  private menuCategories = [
    'Silog Meals', 'Rice Meals', 'Noodles', 'Soups', 'Grilled',
    'Fried', 'Vegetables', 'Merenda', 'Beverages', 'Extras'
  ];

  private cookingMethods = ['Fried', 'Grilled', 'Stewed', 'Sautéed', 'Steamed', 'Boiled'];

  private mainIngredients = [
    'Chicken', 'Pork', 'Beef', 'Fish', 'Egg', 'Tofu', 'Vegetables',
    'Chorizo', 'Longganisa', 'Tapa', 'Tocino', 'Bangs', 'Tilapia',
  ];

  private ingredientNames = [
    'Rice', 'Cooking Oil', 'Garlic', 'Onion', 'Tomato', 'Soy Sauce', 'Vinegar',
    'Fish Sauce', 'Salt', 'Pepper', 'Sugar', 'Flour', 'Cornstarch',
    'Chicken', 'Pork Belly', 'Ground Pork', 'Beef', 'Eggs', 'Tofu',
    'Cabbage', 'Carrots', 'Green Beans', 'Potatoes', 'Sayote', 'Kangkong',
    'Calamansi', 'Chili', 'Ginger', 'Bay Leaf', 'Peppercorns',
    'Chorizo', 'Longganisa', 'Tapa', 'Tocino', 'Hotdog', 'Spam',
    'Bangs', 'Tilapia', 'Galunggong', 'Shrimp', 'Squid',
    'Miki Noodles', 'Bihon', 'Sotanghon', 'Canton', 'Spaghetti Pasta',
    'Tomato Sauce', 'Liver Spread', 'Cheese', 'Milk', 'Butter',
  ];

  private units = ['kg', 'g', 'liter', 'ml', 'pc', 'pack', 'bundle'];

  constructor(options: GeneratorOptions) {
    const scale = options.scale || 'medium';
    super(options, SCALE_CONFIGS[scale]);
  }

  async generate(): Promise<GeneratedDataset> {
    this.resetCounters();

    const businessName = phFaker.helpers.arrayElement([
      "Kusina ni Lola",
      "Lutong Bahay ni Aling Rosa",
      "Karinderya ni Mang Juan",
      "Tapsihan ni Tita",
      "Pares at Silog ni Kuya",
    ]);

    // Generate in dependency order
    const menuItems = this.generateMenuItems();
    const recipes = this.generateRecipes(menuItems);
    const customers = this.generateCustomers();
    const orders = this.generateOrders(customers, menuItems);
    const orderItems = this.generateOrderItems(orders, menuItems);

    return {
      industry: 'carinderia',
      scale: this.options.scale,
      seed: this.options.seed || Date.now(),
      generatedAt: new Date().toISOString(),
      businessName,
      data: {
        menuItems,
        recipes,
        customers,
        orders,
        orderItems,
      },
    };
  }

  private generateMenuItems() {
    const count = this.randomInt(this.scaleConfig.products.min, this.scaleConfig.products.max);
    const menuItems = [];

    for (let i = 0; i < count; i++) {
      const category = this.randomElement(this.menuCategories);
      const cost = this.randomPHP(15, 120);
      const markup = 1.8 + this.rng() * 1.2; // 80-200% markup for food
      const price = Math.round(cost * markup * 100) / 100;
      const prepTime = this.randomInt(3, 30);

      menuItems.push({
        id: this.prefixedId('MI', 'menuItems'),
        name: this.generateMenuName(category),
        category,
        description: this.generateDescription(category),
        price,
        cost: Math.round(cost * 100) / 100,
        prep_time_minutes: prepTime,
        is_available: this.rng() < 0.95, // 95% available
        created_at: this.formatDate(this.randomDateWithinHistory()),
      });
    }

    return menuItems;
  }

  private generateRecipes(menuItems: any[]) {
    const recipes = [];

    for (const item of menuItems) {
      // Each menu item has 3-8 ingredients
      const ingredientCount = this.randomInt(3, 8);
      const selectedIngredients = this.randomSubset(this.ingredientNames, ingredientCount, ingredientCount);

      for (const ingredientName of selectedIngredients) {
        const quantity = this.generateQuantity(ingredientName);
        const unit = this.getUnitForIngredient(ingredientName);

        recipes.push({
          id: this.prefixedId('REC', 'recipes'),
          menu_item_id: item.id,
          ingredient_name: ingredientName,
          quantity,
          unit,
          created_at: this.formatDate(this.randomDateWithinHistory()),
        });
      }
    }

    return recipes;
  }

  private generateCustomers() {
    const count = this.randomInt(this.scaleConfig.customers.min, this.scaleConfig.customers.max);
    const customers = [];
    const mealTimes = ['Breakfast', 'Lunch', 'Dinner', 'Merienda', 'Anytime'];

    for (let i = 0; i < count; i++) {
      const name = this.generateName();
      const address = this.generateAddress();
      const isRegular = this.rng() < 0.4; // 40% regulars (suki)

      customers.push({
        id: this.prefixedId('CUST', 'customers'),
        name: name.fullName,
        phone: this.generateMobile(),
        address: `${address.barangay}, ${address.city}, ${address.province}`,
        preferred_meal_time: this.randomElement(mealTimes),
        created_at: this.formatDate(this.randomDateWithinHistory()),
      });
    }

    return customers;
  }

  private generateOrders(customers: any[], menuItems: any[]) {
    const totalMonths = this.scaleConfig.monthsOfHistory;
    const ordersPerMonth = this.randomInt(this.scaleConfig.ordersPerMonth.min, this.scaleConfig.ordersPerMonth.max);
    const totalOrders = ordersPerMonth * totalMonths;
    const orders = [];
    const orderTypes = ['Dine-in', 'Takeout', 'Delivery'];
    const statuses = ['completed', 'completed', 'completed', 'completed', 'completed', 'cancelled']; // ~83% completed
    const paymentMethods = ['Cash', 'GCash', 'Maya'];

    for (let i = 0; i < totalOrders; i++) {
      const customer = this.randomElement(customers);
      const orderDate = this.randomDateWithinHistory();
      const orderType = this.randomElement(orderTypes);
      const subtotal = this.randomPHP(50, 800);
      const discount = this.rng() < 0.05 ? this.randomPHP(0, subtotal * 0.1) : 0; // 5% senior/PWD discount
      const total = subtotal - discount;

      orders.push({
        id: this.prefixedId('ORD', 'orders'),
        customer_id: customer.id,
        order_date: this.formatDate(orderDate),
        order_type: orderType,
        status: this.randomElement(statuses),
        subtotal: Math.round(subtotal * 100) / 100,
        discount: Math.round(discount * 100) / 100,
        total: Math.round(total * 100) / 100,
        payment_method: this.randomElement(paymentMethods),
        created_at: this.formatDate(orderDate),
      });
    }

    orders.sort((a, b) => new Date(a.order_date).getTime() - new Date(b.order_date).getTime());
    return orders;
  }

  private generateOrderItems(orders: any[], menuItems: any[]) {
    const orderItems = [];

    for (const order of orders) {
      const orderDate = new Date(order.order_date);
      const itemCount = this.randomInt(1, 5);
      const selectedItems = this.randomSubset(menuItems, 1, Math.min(itemCount, menuItems.length));

      for (const item of selectedItems) {
        const quantity = this.randomInt(1, 3);
        const unitPrice = item.price;
        const specialInstructions = this.generateSpecialInstructions();

        orderItems.push({
          id: this.prefixedId('OI', 'orderItems'),
          order_id: order.id,
          menu_item_id: item.id,
          quantity,
          unit_price: unitPrice,
          special_instructions: specialInstructions,
          created_at: this.formatDate(orderDate),
        });
      }
    }

    return orderItems;
  }

  private generateMenuName(category: string): string {
    const namesByCategory: Record<string, string[]> = {
      'Silog Meals': ['Tapsilog', 'Tocilog', 'Longsilog', 'Bangsilog', 'Spamsilog', 'Hamsilog', 'Cornsilog', 'Porksilog'],
      'Rice Meals': ['Chicken Adobo', 'Pork Adobo', 'Beef Caldereta', 'Menudo', 'Afritada', 'Mechado', 'Kare-Kare', 'Sinigang', 'Nilaga', 'Tinola'],
      'Noodles': ['Pancit Canton', 'Pancit Bihon', 'Sotanghon Guisado', 'Lomi', 'Miki', 'Batchoy', 'Mami', 'Spaghetti', 'Carbonara'],
      'Soups': ['Sinigang na Baboy', 'Sinigang na Bangus', 'Tinolang Manok', 'Nilagang Baka', 'Bulalo', 'Chicken Soup'],
      'Grilled': ['Inihaw na Liempo', 'Inihaw na Puso', 'Inihaw na Isda', 'Chicken Inasal', 'Pork BBQ', 'Isaw', 'Betamax'],
      'Fried': ['Crispy Pata', 'Lechon Kawali', 'Fried Chicken', 'Fish Fillet', 'Lumpiang Shanghai', 'Ukoy', 'Tokwa\'t Baboy'],
      'Vegetables': ['Pinakbet', 'Chopsuey', 'Ginisang Gulay', 'Laing', 'Ginataang Gulay', 'Ensaladang Talong'],
      'Merenda': ['Pancit', 'Spaghetti', 'Carbonara', 'Bihon', 'Lomi', 'Goto', 'Arroz Caldo', 'Champorado'],
      'Beverages': ['Soft Drinks', 'Bottled Water', 'Iced Tea', 'Coffee', 'Hot Chocolate', 'Sago\'t Gulaman', 'Buko Juice'],
      'Extras': ['Rice', 'Extra Rice', 'Fried Egg', 'Atchara', 'Sawsawan', 'Soup'],
    };

    const names = namesByCategory[category] || ['Special'];
    return this.randomElement(names);
  }

  private generateDescription(category: string): string {
    const descriptions: Record<string, string[]> = {
      'Silog Meals': ['Garlic rice, fried egg, and meat', 'Served with atchara and sawsawan'],
      'Rice Meals': ['Served with steamed rice and soup', 'Includes vegetable side dish'],
      'Noodles': ['Stir-fried with vegetables and meat', 'Served hot with calamansi'],
      'Soups': ['Hearty broth with meat and vegetables', 'Perfect for rainy days'],
      'Grilled': ['Charcoal-grilled to perfection', 'Served with vinegar dipping sauce'],
      'Fried': ['Crispy and golden brown', 'Served with spiced vinegar'],
      'Vegetables': ['Fresh vegetables sautéed in garlic', 'Healthy and flavorful'],
      'Merenda': ['Afternoon snack favorite', 'Great with coffee or tea'],
      'Beverages': ['Refreshing cold drinks', 'Hot beverages available'],
      'Extras': ['Add-ons for your meal', 'Complete your order'],
    };

    const descs = descriptions[category] || ['Delicious Filipino dish'];
    return this.randomElement(descs);
  }

  private generateQuantity(ingredientName: string): number {
    // Reasonable quantities per serving
    if (['Rice', 'Cooking Oil', 'Soy Sauce', 'Vinegar', 'Fish Sauce'].includes(ingredientName)) {
      return this.randomPHP(0.05, 0.2, 3); // Small amounts per serving
    }
    if (['Garlic', 'Onion', 'Tomato', 'Ginger', 'Chili'].includes(ingredientName)) {
      return this.randomPHP(5, 30, 1); // grams
    }
    if (['Chicken', 'Pork Belly', 'Ground Pork', 'Beef', 'Tofu', 'Fish'].some(m => ingredientName.includes(m))) {
      return this.randomPHP(50, 200, 1); // grams of protein
    }
    if (['Noodles', 'Pasta'].some(m => ingredientName.includes(m))) {
      return this.randomPHP(50, 150, 1);
    }
    return this.randomPHP(1, 5, 1); // pieces or small units
  }

  private getUnitForIngredient(ingredientName: string): string {
    if (['Rice', 'Chicken', 'Pork', 'Beef', 'Fish', 'Flour', 'Sugar', 'Salt'].some(m => ingredientName.includes(m))) {
      return 'g';
    }
    if (['Cooking Oil', 'Soy Sauce', 'Vinegar', 'Fish Sauce', 'Milk'].some(m => ingredientName.includes(m))) {
      return 'ml';
    }
    if (['Egg', 'Tomato', 'Onion', 'Potato', 'Carrot', 'Hotdog', 'Spam', 'Chorizo', 'Longganisa'].some(m => ingredientName.includes(m))) {
      return 'pc';
    }
    if (['Cabbage', 'Kangkong', 'Sayote', 'Green Beans'].some(m => ingredientName.includes(m))) {
      return 'g';
    }
    return this.randomElement(this.units);
  }

  private generateSpecialInstructions(): string {
    const instructions = [
      '',
      'Less salt',
      'No chili',
      'Extra rice',
      'Well done',
      'Sauce on the side',
      'No vegetables',
      'Extra sauce',
      'Cut into small pieces',
      'No ice (for drinks)',
    ];
    return this.randomElement(instructions);
  }

  getEntitySchemas(): Record<string, string[]> {
    return {
      menuItems: ['id', 'name', 'category', 'description', 'price', 'cost', 'prep_time_minutes', 'is_available', 'created_at'],
      recipes: ['id', 'menu_item_id', 'ingredient_name', 'quantity', 'unit'],
      customers: ['id', 'name', 'phone', 'address', 'preferred_meal_time', 'created_at'],
      orders: ['id', 'customer_id', 'order_date', 'order_type', 'status', 'subtotal', 'discount', 'total', 'payment_method', 'created_at'],
      orderItems: ['id', 'order_id', 'menu_item_id', 'quantity', 'unit_price', 'special_instructions'],
    };
  }
}