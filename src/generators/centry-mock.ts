import { phFaker } from '../utils/faker.js';
import { resetIdCounters, nextId } from '../utils/ids.js';
import type { GeneratedDataset } from './base.js';

/**
 * Centry POS Mock Data Generator
 * Matches the exact database schema from C# Entity classes and migrations
 * Tables: Items, Discounts, Taxes, Customers (NO Categories table)
 */

// Existing reference data from your database
const EXISTING_SOURCE_IDS = [
  '00FDFB8A-194D-4254-A045-E0D98DB9AE49',
  '01BC4584-1B45-4E8E-9CE9-8A118FB511E1',
  '02620F21-BFCD-4472-B441-35574D25D69F',
  '053AF8DE-9130-4D32-95F8-05F579C4C418',
  '075FAB42-FD48-4590-A52F-81AC84F74D24',
  '094E7A00-5ECD-45F1-9586-B8E0C01E78A6',
  '09BF77CE-18D8-4D7D-AF11-DD1D4B3768C5',
  '0BC19798-EE31-4899-9FAE-EB8BACFE88B5',
  '0BCB197F-C589-4199-9E78-1A00F1E9EA95',
  '0BCCB877-1AF2-421F-8283-1032660C9964',
  '0E352B13-133E-448E-AFF0-0D1297C8F9FD',
  '0E3903DC-C13B-4F33-8991-A24B3E55CC8E',
  '0E52BB9C-DC3A-40DC-A979-548B127D4376',
  '0F9C5C5F-EFA2-416C-8C12-A841AC04ABB4',
  '12AD3832-5D73-436B-86E5-213B8E2944A3',
  '131363BD-E05D-436B-B8F1-96C86822CFB9',
  '15E31C42-4CC4-43CF-A94D-BB8B1865E725',
  '16A81DEF-0F59-460E-9D39-1B23445D92DB',
  '16B60D3E-3817-4F28-9916-755B486EE213',
  '1AA32E3A-361A-4A1D-A032-E24FBD6D8649',
  '1E3026A8-2DD4-4FD1-A524-7F5D820B86AF',
  '1E902F8F-5507-4634-B4BA-C5F056DAC400',
  '1F7C21B3-2D29-4D16-A197-367D91B4D7AB',
  '20599B9B-CDB7-402F-A710-68D30A7236B2',
  '21C19C3A-0E48-4C3A-B2F3-51673F1C5E05',
  '235A4EE6-E751-42D1-9A46-539673D87E11',
  '23D1391F-1648-495F-929F-EE7EC9F8E586',
  '25607121-0ABC-40BD-B6A1-78D846201007',
  '2604B389-4532-4D5D-B0AD-B75864B869C7',
  '2669CB53-AFD9-499C-BB27-5767AF6289CA',
  '29DAD1A0-EFB7-4E96-8339-B059E52D5464',
  '2A6DDE7A-6469-46BD-B675-4D52651E52AC',
  '2AE0893B-0896-41C9-A8CB-CBCBB311687A',
  '2BB97F07-188E-4BA3-B2F6-480630356C67',
];

const EXISTING_TAX_SOURCE_ID = '5f6ee24f-9f93-4f36-8d4c-31df40751cfa';

// Existing discounts from database
const EXISTING_DISCOUNTS = [
  {
    id: 1, name: 'Senior Citizen Discount', value: 20, type: 'Percentage', scope: 'Order',
    bundleQuantity: null, startDate: null, endDate: null, requiredField: 'Name, ID#, TIN',
    isTaxExempt: true, isTemplate: false, isMandated: false,
    code: 'SC', sourceId: 'f4780deb-9f7f-4276-9f12-047d462ea23f'
  },
  {
    id: 2, name: 'PWD', value: 20, type: 'Percentage', scope: 'Order',
    bundleQuantity: null, startDate: null, endDate: null, requiredField: 'Name, ID#, TIN',
    isTaxExempt: true, isTemplate: false, isMandated: false,
    code: 'PWD', sourceId: '143e66a8-dabc-4c86-b0d7-7bce75367409'
  },
  {
    id: 3, name: 'Solo Parent Discount', value: 10, type: 'Percentage', scope: 'Order',
    bundleQuantity: null, startDate: null, endDate: null, requiredField: "Name, ID#, TIN, Child's name, Age",
    isTaxExempt: true, isTemplate: false, isMandated: false,
    code: 'SP', sourceId: '76898819-3d82-496b-a7eb-c0193eef7ec8'
  },
  {
    id: 4, name: 'NAAC', value: 20, type: 'Percentage', scope: 'Order',
    bundleQuantity: null, startDate: null, endDate: null, requiredField: 'Name, ID#, PNSTM ID No',
    isTaxExempt: false, isTemplate: false, isMandated: true,
    code: 'NAAC', sourceId: 'b5a0d09b-1e30-4d57-a42a-8e32733b5afe'
  },
];

const EXISTING_CUSTOMERS = [
  { id: 2, name: 'Walk-in', address: 'Davao', code: 'CODE-0001', phoneNumber: '12334545612', tin: '000-000-000-000' },
  { id: 3, name: 'GRAB', address: 'Davao', code: 'CODE-0001', phoneNumber: '12334545612', tin: '000-000-000-000' },
];

const EXISTING_TAXES = [
  { id: 4, name: 'VAT', rate: 0.12, description: 'Value Added Tax', code: 'VAT', sourceId: '5f6ee24f-9f93-4f36-8d4c-31df40751cfa' },
];

// Philippine item names by category (stored as Category string in Items table)
const ITEM_CATEGORIES = [
  'DESSERTS', 'Add-Ons', 'Drinks Ingredients', 'Matcha', 'DRINKS',
  'Grab Drinks', 'Appetizer', 'Packaging', 'Pasta', 'Blended Drinks',
  'Non Coffee Based', 'Mains', 'Grab Food', 'Rice Bowls',
  'Soda Based', 'Single Origin', 'HBT Desserts', 'BEEF', 'COFFEE',
  'Salads', 'Toasts and Sandwiches', 'Others', 'MEALS', 'PASTA',
  'Sauces', 'PORK', 'Breakfast', 'Silog Meals', 'Filipino Favorites',
  'Merienda', 'Healthy Options', 'Kids Meal', 'Party Trays', 'Catering',
  'Frozen Goods', 'Beverages - Hot', 'Beverages - Cold', 'Coffee Beans',
  'Tea Selection', 'Pastries', 'Cakes',
];

const ITEM_NAMES_BY_CATEGORY: Record<string, string[]> = {
  'DESSERTS': ['Leche Flan', 'Buko Pandan', 'Halo-Halo', 'Mais Con Yelo', 'Sago\'t Gulaman', 'Ube Halaya', 'Bibingka', 'Puto', 'Kutsinta', 'Maja Blanca', 'Turon', 'Banana Cue', 'Camote Cue'],
  'Add-Ons': ['Extra Rice', 'Extra Sauce', 'Extra Cheese', 'Extra Egg', 'Bacon Bits', 'Chili Flakes', 'Fried Garlic', 'Green Onions', 'Pickled Veggies', 'Atchara'],
  'Drinks Ingredients': ['Oat Milk', 'Almond Milk', 'Soy Milk', 'Coconut Milk', 'Fresh Milk', 'Condensed Milk', 'Evaporated Milk', 'Cream', 'Syrup - Vanilla', 'Syrup - Caramel', 'Syrup - Hazelnut', 'Pearls', 'Nata de Coco', 'Jelly'],
  'Matcha': ['Matcha Latte', 'Iced Matcha', 'Matcha Frappe', 'Matcha Float', 'Matcha Affogato', 'Matcha Tiramisu', 'Matcha Cheesecake', 'Matcha Ice Cream'],
  'DRINKS': ['Americano', 'Cappuccino', 'Latte', 'Mocha', 'Macchiato', 'Flat White', 'Cortado', 'Espresso', 'Long Black', 'Cold Brew', 'Nitro Coffee'],
  'COFFEE': ['Philippine Coffee', 'Barako', 'Benguet Blend', 'Sagada Coffee', 'Kalinga Brew', 'Arabica', 'Robusta', 'Liberica', 'Excelsa', 'Civet Coffee'],
  'Non Coffee Based': ['Hot Chocolate', 'Chai Latte', 'Green Tea', 'Black Tea', 'Earl Grey', 'Chamomile', 'Peppermint', 'Ginger Tea', 'Calamansi Tea', 'Lemongrass Tea'],
  'Blended Drinks': ['Mango Smoothie', 'Strawberry Banana', 'Avocado Shake', 'Chocolate Frappe', 'Caramel Frappe', 'Cookies & Cream', 'Matcha Frappe', 'Ube Frappe', 'Taro Frappe', 'Coffee Jelly Frappe'],
  'Soda Based': ['Coke Float', 'Root Beer Float', 'Sprite', 'Coke Zero', 'Royal', 'Mountain Dew', 'Iced Tea', 'Lemonade', 'Calamansi Soda', 'Dalandan Soda'],
  'Single Origin': ['Ethiopia Yirgacheffe', 'Colombia Supremo', 'Brazil Santos', 'Guatemala Antigua', 'Kenya AA', 'Sumatra Mandheling', 'Costa Rica Tarrazu', 'Panama Geisha', 'Jamaica Blue Mountain', 'Hawaii Kona'],
  'Mains': ['Chicken Adobo', 'Pork Adobo', 'Beef Caldereta', 'Kare-Kare', 'Sinigang', 'Nilaga', 'Tinola', 'Afritada', 'Mechado', 'Menudo', 'Picadillo', 'Giniling'],
  'Rice Bowls': ['Chicken Rice Bowl', 'Beef Rice Bowl', 'Pork Rice Bowl', 'Tofu Rice Bowl', 'Unagi Rice Bowl', 'Salmon Rice Bowl', 'Tempura Rice Bowl', 'Katsu Rice Bowl'],
  'Pasta': ['Spaghetti Bolognese', 'Carbonara', 'Aglio Olio', 'Pesto Pasta', 'Seafood Pasta', 'Creamy Mushroom', 'Arrabiata', 'Lasagna', 'Baked Mac', 'Mac & Cheese'],
  'Salads': ['Caesar Salad', 'Garden Salad', 'Greek Salad', 'Cobb Salad', 'Niçoise Salad', 'Wedge Salad', 'Fruit Salad', 'Potato Salad', 'Macaroni Salad', 'Chicken Salad'],
  'Toasts and Sandwiches': ['Club Sandwich', 'BLT', 'Grilled Cheese', 'Tuna Melt', 'Chicken Sandwich', 'Beef Sandwich', 'Egg Sandwich', 'Ham & Cheese', 'Roast Beef', 'Veggie Sandwich'],
  'Appetizer': ['Calamares', 'Sisig', 'Chicharon', 'Lumpiang Shanghai', 'Chicken Wings', 'Fish Balls', 'Kwek-Kwek', 'Tokneneng', 'Dynamite', 'Cheese Sticks'],
  'PORK': ['Lechon Kawali', 'Crispy Pata', 'Pork BBQ', 'Pork Sisig', 'Lechon Belly', 'Pork Humba', 'Pork Estofado', 'Pork Asado', 'Bicol Express', 'Laing'],
  'BEEF': ['Beef Tapa', 'Beef Steak', 'Bulalo', 'Beef Pares', 'Beef Stroganoff', 'Beef Salpicao', 'Beef with Broccoli', 'Beef Teriyaki', 'Corned Beef', 'Beef Nilaga'],
  'Sauces': ['Toyomansi', 'Spiced Vinegar', 'Banana Ketchup', 'Mang Tomas', 'Sweet Chili', 'Garlic Aioli', 'Cheese Sauce', 'BBQ Sauce', 'Teriyaki', 'Peanut Sauce'],
  'Packaging': ['Paper Bag', 'Plastic Bag', 'Takeout Box', 'Cup Holder', 'Sleeve', 'Straw', 'Spoon', 'Fork', 'Knife', 'Napkin'],
  'Others': ['Ice', 'Water', 'Tissue', 'Wet Wipes', 'Hand Sanitizer', 'Toothpick', 'Mint', 'Candy', 'Gum', 'Chocolate'],
  'Breakfast': ['Longsilog', 'Tapsilog', 'Baconsilog', 'Hamsilog', 'Cornsilog', 'Spamsilog', 'Chicksilog', 'Bangsilog', 'Porksilog', 'Beefsilog'],
  'Silog Meals': ['Tapsilog', 'Longsilog', 'Baconsilog', 'Hamsilog', 'Cornsilog', 'Spamsilog', 'Chicksilog', 'Bangsilog'],
  'Filipino Favorites': ['Adobo', 'Sinigang', 'Kare-Kare', 'Lechon', 'Crispy Pata', 'Sisig', 'Bicol Express', 'Laing', 'Pinakbet', 'Dinuguan'],
  'Merienda': ['Pancit', 'Palabok', 'Bihon', 'Sotanghon', 'Lugaw', 'Arroz Caldo', 'Goto', 'Champorado'],
  'Healthy Options': ['Grilled Chicken Salad', 'Quinoa Bowl', 'Steamed Fish', 'Vegetable Stir Fry', 'Brown Rice', 'Fresh Fruit Plate', 'Yogurt Parfait', 'Green Smoothie'],
  'Kids Meal': ['Chicken Nuggets', 'Spaghetti Kids', 'Burger Kids', 'Hotdog Meal', 'Chicken Fries', 'Mac & Cheese Kids', 'Mini Pancakes', 'Fruit Cup'],
  'Party Trays': ['Party Spaghetti', 'Party Pancit', 'Party Lumpiang Shanghai', 'Party Chicken', 'Party BBQ', 'Fruit Platter', 'Cheese Platter', 'Dessert Platter'],
  'Catering': ['Catering Package A', 'Catering Package B', 'Catering Package C', 'Buffet Setup', 'Plated Meals', 'Cocktail Reception', 'Corporate Lunch', 'Wedding Package'],
  'Frozen Goods': ['Frozen Lumpia', 'Frozen Siomai', 'Frozen Burger Patties', 'Frozen Nuggets', 'Frozen Fries', 'Frozen Dumplings', 'Frozen Springs Rolls', 'Ice Cream Tub'],
  'Beverages - Hot': ['Brewed Coffee', 'Tea', 'Hot Chocolate', 'Cappuccino', 'Latte', 'Americano', 'Mocha', 'Macchiato'],
  'Beverages - Cold': ['Iced Coffee', 'Iced Tea', 'Cold Brew', 'Frappe', 'Smoothie', 'Shake', 'Soda', 'Juice'],
  'Coffee Beans': ['Arabica Beans', 'Robusta Beans', 'Liberica Beans', 'Excelsa Beans', 'Blended Beans', 'Single Origin Beans', 'Decaf Beans', 'Flavored Beans'],
  'Tea Selection': ['Green Tea', 'Black Tea', 'Oolong Tea', 'White Tea', 'Herbal Tea', 'Chamomile', 'Peppermint', 'Earl Grey'],
  'Pastries': ['Croissant', 'Danish', 'Muffin', 'Scone', 'Cinnamon Roll', 'Donut', 'Eclair', 'Tart'],
  'Cakes': ['Chocolate Cake', 'Cheesecake', 'Red Velvet', 'Carrot Cake', 'Ube Cake', 'Mango Cake', 'Sans Rival', 'Mango Float'],
};

export class CentryMockGenerator {
  private options: {
    itemCount: number;
    startId: number;
    includeExisting: boolean;
  };

  private generatedItems: any[] = [];
  private generatedDiscounts: any[] = [];
  private generatedCustomers: any[] = [];
  private generatedTaxes: any[] = [];

  constructor(options: { itemCount?: number; startId?: number; includeExisting?: boolean } = {}) {
    this.options = {
      itemCount: options.itemCount || 100,
      startId: options.startId || 3000,
      includeExisting: options.includeExisting !== false,
    };
  }

  async generate(): Promise<GeneratedDataset> {
    resetIdCounters();

    // Generate items
    this.generateItems();

    // Generate discounts (existing + new)
    this.generateDiscounts();

    // Generate customers (existing + new)
    this.generateCustomers();

    // Generate taxes (existing)
    this.generateTaxes();

    return {
      industry: 'centry-pos',
      scale: 'custom',
      seed: Date.now(),
      generatedAt: new Date().toISOString(),
      businessName: 'Centry POS Demo Data',
      data: {
        items: this.generatedItems,
        discounts: this.generatedDiscounts,
        customers: this.generatedCustomers,
        taxes: this.generatedTaxes,
      },
    };
  }

  private getBaseEntityFields(id: number, createdAt: Date = new Date()): Record<string, any> {
    const sourceId = phFaker.string.uuid();
    const now = new Date();
    const createdDate = new Date(createdAt.getTime() - phFaker.number.int({ min: 0, max: 30 }) * 24 * 60 * 60 * 1000);
    const modifiedDate = phFaker.datatype.boolean(0.3) ? new Date(createdDate.getTime() + phFaker.number.int({ min: 1, max: 10 }) * 24 * 60 * 60 * 1000) : null;

    return {
      Id: id,
      Name: null, // Will be overridden by specific entity
      Description: null,
      IsDeleted: false,
      CreatedBy: 'System',
      CreatedDate: createdDate.toISOString(),
      CreatedByUserId: 1,
      ModifiedBy: modifiedDate ? 'System' : null,
      ModifiedDate: modifiedDate?.toISOString() || null,
      ModifiedById: modifiedDate ? 1 : null,
      DeletedBy: null,
      DeletedDate: null,
      DeletedByUserId: null,
      Remarks: null,
      Code: null, // Will be overridden
      SyncStateSourceId: phFaker.string.uuid(),
      DeviceId: phFaker.helpers.arrayElement(['POS-001', 'POS-002', 'POS-003', 'KIOSK-001', 'MOBILE-001']),
      SerialNo: `SN-${phFaker.string.alphanumeric(10).toUpperCase()}`,
      SourceId: sourceId,
      MachineId: phFaker.helpers.arrayElement(['MAIN-POS', 'KIOSK-1', 'KIOSK-2', 'MOBILE-APP']),
      Tin: '000-000-000-000',
      BranchCode: 'MAIN',
      BranchId: 1,
      BranchName: 'Main Branch',
      BranchSourceId: 'branch-main-001',
      CreateBySourceId: sourceId,
      OverridenBy: null,
      OverridenBySourceId: null,
      OverridenDate: null,
      IsDataGlobal: false,
      IsRejected: false,
      IsUnderRevision: false,
      IsVerified: true,
      TargetBranchSourceId: null,
      // TimeStamp and Version are database-generated, skip for mock data
    };
  }

  private generateItems() {
    const sourceIds = EXISTING_SOURCE_IDS;

    for (let i = 0; i < this.options.itemCount; i++) {
      const id = this.options.startId + i;
      const category = phFaker.helpers.arrayElement(ITEM_CATEGORIES);
      const sourceId = phFaker.helpers.arrayElement(sourceIds);
      const baseName = phFaker.helpers.arrayElement(ITEM_NAMES_BY_CATEGORY[category] || [`${category} Item`]);
      const name = `${baseName} ${id > 2500 ? id : ''}`.trim();

      const price = Math.round(phFaker.number.float({ min: 10, max: 1000, fractionDigits: 2 }) * 100) / 100;
      const costPrice = Math.round(price * phFaker.number.float({ min: 0.2, max: 0.6, fractionDigits: 2 }) * 100) / 100;
      const codePrefix = category.substring(0, 3).toUpperCase().replace(/[^A-Z]/g, '');
      const code = `${codePrefix}-${id}`;
      const categoryCode = category.toUpperCase().replace(/\s+/g, '_').replace(/[^A-Z0-9_]/g, '');

      const isTaxable = phFaker.datatype.boolean({ probability: 0.8 });
      const isAvailable = phFaker.datatype.boolean({ probability: 0.95 });

      const baseFields = this.getBaseEntityFields(id);

      this.generatedItems.push({
        ...baseFields,
        Name: name,
        Description: `Delicious ${name}`,
        Code: code,
        Price: price,
        CostPrice: costPrice,
        Category: category,
        CategoryCode: categoryCode,
        TaxSourceId: isTaxable ? EXISTING_TAX_SOURCE_ID : null,
        IsTaxable: isTaxable,
        IsAvailable: isAvailable,
        SyncSourceId: phFaker.string.uuid(),
        ItemCategorySourceId: phFaker.string.uuid(),
        TrackInventory: phFaker.datatype.boolean({ probability: 0.3 }) ? 1 : 0,
        CurrentStock: phFaker.number.int({ min: 0, max: 500 }),
        ReorderLevel: phFaker.number.int({ min: 0, max: 50 }),
        Unit: phFaker.helpers.arrayElement(['pc', 'kg', 'g', 'ml', 'L', 'box', 'pack', 'bottle']),
        Barcode: phFaker.string.numeric(13),
        ImageUrl: null,
        SortOrder: i + 1,
      });
    }
  }

  private generateDiscounts() {
    // Add existing discounts
    if (this.options.includeExisting) {
      EXISTING_DISCOUNTS.forEach(d => {
        const baseFields = this.getBaseEntityFields(d.id);
        this.generatedDiscounts.push({
          ...baseFields,
          Name: d.name,
          Description: `${d.name} - ${d.type} discount`,
          Code: d.code,
          Value: d.value,
          Type: d.type, // Fixed, Percentage
          Scope: d.scope, // Order, OrderLine, Item
          BundleQuantity: d.bundleQuantity,
          StartDate: d.startDate,
          EndDate: d.endDate,
          RequiredField: d.requiredField,
          IsTaxExempt: d.isTaxExempt,
          IsTemplate: d.isTemplate,
          IsMandated: d.isMandated,
          SourceId: d.sourceId,
        });
      });
    }

    // Add additional Philippine discounts
    const additionalDiscounts = [
      { name: 'Student Discount', value: 10, type: 'Percentage', scope: 'Order', code: 'STUD', requiredField: 'Student ID', isTaxExempt: true, isTemplate: false, isMandated: false },
      { name: 'Birthday Discount', value: 15, type: 'Percentage', scope: 'Order', code: 'BDAY', requiredField: 'Birth Certificate/ID', isTaxExempt: true, isTemplate: false, isMandated: false },
      { name: 'Loyalty Member', value: 5, type: 'Percentage', scope: 'Order', code: 'LOYAL', requiredField: 'Loyalty Card', isTaxExempt: false, isTemplate: false, isMandated: false },
      { name: 'Early Bird', value: 10, type: 'Percentage', scope: 'Order', code: 'EARLY', requiredField: 'Before 10 AM', isTaxExempt: false, isTemplate: false, isMandated: false },
      { name: 'Group Discount 10+', value: 10, type: 'Percentage', scope: 'Order', code: 'GRP10', requiredField: 'Min 10 pax', isTaxExempt: false, isTemplate: false, isMandated: false },
      { name: 'Fixed Amount Off', value: 50, type: 'Fixed', scope: 'Order', code: 'FIXED50', requiredField: 'Min 500 purchase', isTaxExempt: false, isTemplate: false, isMandated: false },
      { name: 'Free Delivery', value: 0, type: 'FreeDelivery', scope: 'Order', code: 'FREEDEL', requiredField: 'Min 300 purchase', isTaxExempt: false, isTemplate: false, isMandated: false },
      { name: 'Buy 1 Get 1', value: 100, type: 'Percentage', scope: 'Item', code: 'BOGO', requiredField: 'Selected Items', isTaxExempt: false, isTemplate: true, isMandated: false },
      { name: 'Employee Discount', value: 20, type: 'Percentage', scope: 'Order', code: 'EMP', requiredField: 'Employee ID', isTaxExempt: false, isTemplate: false, isMandated: false },
      { name: 'Senior Citizen Template', value: 20, type: 'Percentage', scope: 'Order', code: 'SC-TMPL', requiredField: 'Name, ID#, TIN', isTaxExempt: true, isTemplate: true, isMandated: false },
    ];

    let nextId = EXISTING_DISCOUNTS.length + 1;
    additionalDiscounts.forEach(d => {
      const baseFields = this.getBaseEntityFields(nextId);
      this.generatedDiscounts.push({
        ...baseFields,
        Name: d.name,
        Description: `${d.name} - ${d.type} discount`,
        Code: d.code,
        Value: d.value,
        Type: d.type,
        Scope: d.scope,
        BundleQuantity: d.type === 'Bundle' ? phFaker.number.int({ min: 2, max: 10 }) : null,
        StartDate: null,
        EndDate: null,
        RequiredField: d.requiredField,
        IsTaxExempt: d.isTaxExempt,
        IsTemplate: d.isTemplate,
        IsMandated: d.isMandated,
        SourceId: phFaker.string.uuid(),
      });
      nextId++;
    });
  }

  private generateCustomers() {
    // Add existing customers
    if (this.options.includeExisting) {
      EXISTING_CUSTOMERS.forEach(c => {
        const baseFields = this.getBaseEntityFields(c.id);
        this.generatedCustomers.push({
          ...baseFields,
          Name: c.name,
          Description: c.name,
          Code: c.code,
          CreatedAt: new Date('2024-01-01').toISOString().split('T')[0], // DateOnly format
          PhoneNumber: c.phoneNumber,
          Address: c.address,
          Tin: c.tin,
          Email: `${c.name.toLowerCase().replace(/\s+/g, '.')}@example.com`,
          LoyaltyPoints: phFaker.number.int({ min: 0, max: 5000 }),
          IsActive: true,
        });
      });
    }

    // Generate additional customers
    const additionalCount = 30;
    for (let i = 0; i < additionalCount; i++) {
      const id = 100 + i;
      const name = phFaker.person.fullName();
      const address = `${phFaker.helpers.arrayElement(['Davao', 'Cebu', 'Manila', 'Quezon City', 'Makati', 'Taguig', 'BGC', 'Pasig', 'Mandaluyong'])} City`;
      const code = `CODE-${String(1000 + i).padStart(4, '0')}`;
      const phone = `09${phFaker.string.numeric(9)}`;
      const tin = `${phFaker.string.numeric(3)}-${phFaker.string.numeric(3)}-${phFaker.string.numeric(3)}-${phFaker.string.numeric(3)}`;

      const baseFields = this.getBaseEntityFields(id);
      this.generatedCustomers.push({
        ...baseFields,
        Name: name,
        Description: name,
        Code: code,
        CreatedAt: phFaker.date.past({ years: 2 }).toISOString().split('T')[0],
        PhoneNumber: phone,
        Address: address,
        Tin: tin,
        Email: phFaker.internet.email({ firstName: name.split(' ')[0], lastName: name.split(' ').pop() }),
        LoyaltyPoints: phFaker.number.int({ min: 0, max: 10000 }),
        IsActive: phFaker.datatype.boolean({ probability: 0.9 }),
      });
    }
  }

  private generateTaxes() {
    if (this.options.includeExisting) {
      EXISTING_TAXES.forEach(t => {
        const baseFields = this.getBaseEntityFields(t.id);
        this.generatedTaxes.push({
          ...baseFields,
          Name: t.name,
          Description: t.description,
          Code: t.code,
          Rate: t.rate,
          SourceId: t.sourceId,
        });
      });
    }

    // Add additional Philippine tax types
    const additionalTaxes = [
      { name: 'VAT Exempt', rate: 0, description: 'VAT Exempt Transactions', code: 'VATEX' },
      { name: 'Zero Rated', rate: 0, description: 'Zero Rated VAT', code: 'ZERORATED' },
      { name: 'Percentage Tax', rate: 0.03, description: 'Percentage Tax (Non-VAT)', code: 'PCTTAX' },
      { name: 'Local Tax', rate: 0.01, description: 'Local Government Tax', code: 'LOCALTAX' },
    ];

    let nextId = EXISTING_TAXES.length + 1;
    additionalTaxes.forEach(t => {
      const baseFields = this.getBaseEntityFields(nextId);
      this.generatedTaxes.push({
        ...baseFields,
        Name: t.name,
        Description: t.description,
        Code: t.code,
        Rate: t.rate,
        SourceId: phFaker.string.uuid(),
      });
      nextId++;
    });
  }

  /**
   * Generate SQL INSERT statements matching the exact database schema
   */
  generateSQL(): string {
    let sql = '-- Centry POS Mock Data SQL Inserts\n';
    sql += `-- Generated: ${new Date().toISOString()}\n\n`;

    // Items
    sql += '-- ==================== ITEMS ====================\n';
    sql += 'SET IDENTITY_INSERT Items ON;\n';
    for (const item of this.generatedItems) {
      const cols = [
        'Id', 'Name', 'Description', 'IsDeleted', 'CreatedBy', 'CreatedDate', 'CreatedByUserId',
        'ModifiedBy', 'ModifiedDate', 'ModifiedById', 'DeletedBy', 'DeletedDate', 'DeletedByUserId',
        'Remarks', 'Code', 'SyncStateSourceId', 'DeviceId', 'SerialNo', 'SourceId', 'MachineId',
        'Tin', 'BranchCode', 'BranchId', 'BranchName', 'BranchSourceId', 'CreateBySourceId',
        'OverridenBy', 'OverridenBySourceId', 'OverridenDate', 'IsDataGlobal', 'IsRejected',
        'IsUnderRevision', 'IsVerified', 'TargetBranchSourceId',
        // Item-specific
        'Price', 'CostPrice', 'Category', 'CategoryCode', 'TaxSourceId', 'IsTaxable', 'IsAvailable',
        'SyncSourceId', 'ItemCategorySourceId', 'TrackInventory', 'CurrentStock', 'ReorderLevel',
        'Unit', 'Barcode', 'ImageUrl', 'SortOrder'
      ];

      const vals = cols.map(col => {
        const val = item[col];
        if (val === null || val === undefined) return 'NULL';
        if (typeof val === 'string') return `'${this.escape(val)}'`;
        if (typeof val === 'boolean') return val ? 1 : 0;
        if (val instanceof Date) return `'${val.toISOString()}'`;
        return val;
      });

      sql += `INSERT INTO Items (${cols.join(', ')}) VALUES (${vals.join(', ')});\n`;
    }
    sql += 'SET IDENTITY_INSERT Items OFF;\n\n';

    // Discounts
    sql += '-- ==================== DISCOUNTS ====================\n';
    sql += 'SET IDENTITY_INSERT Discounts ON;\n';
    for (const disc of this.generatedDiscounts) {
      const cols = [
        'Id', 'Name', 'Description', 'IsDeleted', 'CreatedBy', 'CreatedDate', 'CreatedByUserId',
        'ModifiedBy', 'ModifiedDate', 'ModifiedById', 'DeletedBy', 'DeletedDate', 'DeletedByUserId',
        'Remarks', 'Code', 'SyncStateSourceId', 'DeviceId', 'SerialNo', 'SourceId', 'MachineId',
        'Tin', 'BranchCode', 'BranchId', 'BranchName', 'BranchSourceId', 'CreateBySourceId',
        'OverridenBy', 'OverridenBySourceId', 'OverridenDate', 'IsDataGlobal', 'IsRejected',
        'IsUnderRevision', 'IsVerified', 'TargetBranchSourceId',
        // Discount-specific
        'Value', 'Type', 'Scope', 'BundleQuantity', 'StartDate', 'EndDate', 'RequiredField',
        'IsTaxExempt', 'IsTemplate', 'IsMandated'
      ];

      const vals = cols.map(col => {
        const val = disc[col];
        if (val === null || val === undefined) return 'NULL';
        if (typeof val === 'string') return `'${this.escape(val)}'`;
        if (typeof val === 'boolean') return val ? 1 : 0;
        if (val instanceof Date) return `'${val.toISOString()}'`;
        return val;
      });

      sql += `INSERT INTO Discounts (${cols.join(', ')}) VALUES (${vals.join(', ')});\n`;
    }
    sql += 'SET IDENTITY_INSERT Discounts OFF;\n\n';

    // Customers
    sql += '-- ==================== CUSTOMERS ====================\n';
    sql += 'SET IDENTITY_INSERT Customers ON;\n';
    for (const cust of this.generatedCustomers) {
      const cols = [
        'Id', 'Name', 'Description', 'IsDeleted', 'CreatedBy', 'CreatedDate', 'CreatedByUserId',
        'ModifiedBy', 'ModifiedDate', 'ModifiedById', 'DeletedBy', 'DeletedDate', 'DeletedByUserId',
        'Remarks', 'Code', 'SyncStateSourceId', 'DeviceId', 'SerialNo', 'SourceId', 'MachineId',
        'Tin', 'BranchCode', 'BranchId', 'BranchName', 'BranchSourceId', 'CreateBySourceId',
        'OverridenBy', 'OverridenBySourceId', 'OverridenDate', 'IsDataGlobal', 'IsRejected',
        'IsUnderRevision', 'IsVerified', 'TargetBranchSourceId',
        // Customer-specific
        'CreatedAt', 'PhoneNumber', 'Address', 'Email', 'LoyaltyPoints', 'IsActive'
      ];

      const vals = cols.map(col => {
        const val = cust[col];
        if (val === null || val === undefined) return 'NULL';
        if (typeof val === 'string') return `'${this.escape(val)}'`;
        if (typeof val === 'boolean') return val ? 1 : 0;
        if (val instanceof Date) return `'${val.toISOString()}'`;
        return val;
      });

      sql += `INSERT INTO Customers (${cols.join(', ')}) VALUES (${vals.join(', ')});\n`;
    }
    sql += 'SET IDENTITY_INSERT Customers OFF;\n\n';

    // Taxes
    sql += '-- ==================== TAXES ====================\n';
    sql += 'SET IDENTITY_INSERT Taxes ON;\n';
    for (const tax of this.generatedTaxes) {
      const cols = [
        'Id', 'Name', 'Description', 'IsDeleted', 'CreatedBy', 'CreatedDate', 'CreatedByUserId',
        'ModifiedBy', 'ModifiedDate', 'ModifiedById', 'DeletedBy', 'DeletedDate', 'DeletedByUserId',
        'Remarks', 'Code', 'SyncStateSourceId', 'DeviceId', 'SerialNo', 'SourceId', 'MachineId',
        'Tin', 'BranchCode', 'BranchId', 'BranchName', 'BranchSourceId', 'CreateBySourceId',
        'OverridenBy', 'OverridenBySourceId', 'OverridenDate', 'IsDataGlobal', 'IsRejected',
        'IsUnderRevision', 'IsVerified', 'TargetBranchSourceId',
        // Tax-specific
        'Rate'
      ];

      const vals = cols.map(col => {
        const val = tax[col];
        if (val === null || val === undefined) return 'NULL';
        if (typeof val === 'string') return `'${this.escape(val)}'`;
        if (typeof val === 'boolean') return val ? 1 : 0;
        if (val instanceof Date) return `'${val.toISOString()}'`;
        return val;
      });

      sql += `INSERT INTO Taxes (${cols.join(', ')}) VALUES (${vals.join(', ')});\n`;
    }
    sql += 'SET IDENTITY_INSERT Taxes OFF;\n';

    return sql;
  }

  private escape(str: string | null | undefined): string {
    if (str == null) return '';
    return String(str).replace(/'/g, "''");
  }

  getEntitySchemas(): Record<string, string[]> {
    const baseFields = [
      'Id', 'Name', 'Description', 'IsDeleted', 'CreatedBy', 'CreatedDate', 'CreatedByUserId',
      'ModifiedBy', 'ModifiedDate', 'ModifiedById', 'DeletedBy', 'DeletedDate', 'DeletedByUserId',
      'Remarks', 'Code', 'SyncStateSourceId', 'DeviceId', 'SerialNo', 'SourceId', 'MachineId',
      'Tin', 'BranchCode', 'BranchId', 'BranchName', 'BranchSourceId', 'CreateBySourceId',
      'OverridenBy', 'OverridenBySourceId', 'OverridenDate', 'IsDataGlobal', 'IsRejected',
      'IsUnderRevision', 'IsVerified', 'TargetBranchSourceId'
    ];

    return {
      items: [
        ...baseFields,
        'Price', 'CostPrice', 'Category', 'CategoryCode', 'TaxSourceId', 'IsTaxable', 'IsAvailable',
        'SyncSourceId', 'ItemCategorySourceId', 'TrackInventory', 'CurrentStock', 'ReorderLevel',
        'Unit', 'Barcode', 'ImageUrl', 'SortOrder'
      ],
      discounts: [
        ...baseFields,
        'Value', 'Type', 'Scope', 'BundleQuantity', 'StartDate', 'EndDate', 'RequiredField',
        'IsTaxExempt', 'IsTemplate', 'IsMandated'
      ],
      customers: [
        ...baseFields,
        'CreatedAt', 'PhoneNumber', 'Address', 'Email', 'LoyaltyPoints', 'IsActive'
      ],
      taxes: [
        ...baseFields,
        'Rate'
      ],
    };
  }
}