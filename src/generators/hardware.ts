import { phFaker } from '../utils/faker.js';
import { BaseGenerator, type GeneratorOptions, type GeneratedDataset, type ScaleConfig } from './base.js';
import { SCALE_CONFIGS } from '../config/industries.js';
import { generatePONumber, generateDRNumber } from '../utils/ids.js';

/**
 * Hardware / Construction Supply Generator
 */
export class HardwareGenerator extends BaseGenerator {
  private categories = [
    { id: 'cat-1', name: 'Cement & Aggregates', parent_id: null, description: 'Cement, sand, gravel, hollow blocks' },
    { id: 'cat-2', name: 'Rebar & Steel', parent_id: null, description: 'Rebar, wire mesh, steel bars, angle bars' },
    { id: 'cat-3', name: 'Lumber & Plywood', parent_id: null, description: 'Construction lumber, plywood, hardwood' },
    { id: 'cat-4', name: 'Roofing', parent_id: null, description: 'GI sheets, roof tiles, gutters, accessories' },
    { id: 'cat-5', name: 'Plumbing', parent_id: null, description: 'PVC pipes, fittings, valves, faucets' },
    { id: 'cat-6', name: 'Electrical', parent_id: null, description: 'Wires, cables, switches, breakers, panels' },
    { id: 'cat-7', name: 'Paint & Coatings', parent_id: null, description: 'Paints, primers, thinners, sealants' },
    { id: 'cat-8', name: 'Hardware & Tools', parent_id: null, description: 'Nails, screws, hand tools, power tools' },
    { id: 'cat-9', name: 'Adhesives & Sealants', parent_id: null, description: 'Construction adhesives, silicone, epoxy' },
    { id: 'cat-10', name: 'Safety & PPE', parent_id: null, description: 'Hard hats, gloves, boots, harnesses' },
    // Subcategories
    { id: 'cat-11', name: 'Cement', parent_id: 'cat-1', description: 'Portland, masonry, blended cement' },
    { id: 'cat-12', name: 'Aggregates', parent_id: 'cat-1', description: 'Sand, gravel, crushed stone' },
    { id: 'cat-13', name: 'Concrete Blocks', parent_id: 'cat-1', description: 'CHB 4", 5", 6"' },
    { id: 'cat-14', name: 'Rebar', parent_id: 'cat-2', description: 'Grade 33, 40, 60 rebar' },
    { id: 'cat-15', name: 'Wire Mesh', parent_id: 'cat-2', description: 'Welded wire mesh, masonry mesh' },
    { id: 'cat-16', name: 'Structural Steel', parent_id: 'cat-2', description: 'Angle bar, flat bar, round bar, C-purlins' },
    { id: 'cat-17', name: 'Lumber', parent_id: 'cat-3', description: 'S4S, coco lumber, scaffolding' },
    { id: 'cat-18', name: 'Plywood', parent_id: 'cat-3', description: 'Marine, ordinary, formply, hardiflex' },
    { id: 'cat-19', name: 'GI Roofing', parent_id: 'cat-4', description: 'Corrugated, rib-type, tile span' },
    { id: 'cat-20', name: 'Roof Accessories', parent_id: 'cat-4', description: 'Ridge roll, flashing, gutters, tekscrew' },
    { id: 'cat-21', name: 'PVC Pipes', parent_id: 'cat-5', description: 'Series 600, 800, 1000 pipes' },
    { id: 'cat-22', name: 'PVC Fittings', parent_id: 'cat-5', description: 'Elbows, tees, couplings, adapters' },
    { id: 'cat-23', name: 'Valves & Faucets', parent_id: 'cat-5', description: 'Gate valve, ball valve, faucets, shower' },
    { id: 'cat-24', name: 'Wires & Cables', parent_id: 'cat-6', description: 'THHN, TW, Romex, service entrance' },
    { id: 'cat-25', name: 'Switches & Outlets', parent_id: 'cat-6', description: 'Switches, outlets, plates, boxes' },
    { id: 'cat-26', name: 'Circuit Protection', parent_id: 'cat-6', description: 'Breakers, fuse, panel boards' },
    { id: 'cat-27', name: 'Architectural Paint', parent_id: 'cat-7', description: 'Latex, enamel, QDE, flat latex' },
    { id: 'cat-28', name: 'Industrial Paint', parent_id: 'cat-7', description: 'Epoxy, polyurethane, marine paint' },
    { id: 'cat-29', name: 'Nails & Screws', parent_id: 'cat-8', description: 'Common, concrete, roofing nails; wood, metal screws' },
    { id: 'cat-30', name: 'Hand Tools', parent_id: 'cat-8', description: 'Hammer, wrench, pliers, saw, level' },
    { id: 'cat-31', name: 'Power Tools', parent_id: 'cat-8', description: 'Drill, grinder, circular saw, planer' },
  ];

  private brands = [
    'Holcm', 'Republic Cement', 'Cemex', 'Apo Cement', 'Rizal Cement',
    'SteelAsia', 'Philippine Steel', 'Atlantic Steel', 'YKK Steel',
    'Mariwasa', 'Siam', 'Century', 'Classic', 'Hardiflex',
    'Union Galvasteel', 'Philippine Roof', 'Multirib', 'Ribmaster',
    'Moldex', 'Neltex', 'Atlanta', 'Crown', 'Tiger Pipes',
    'Phelps Dodge', 'Philippine Cables', 'Tokyo Wire', 'PHELPS',
    'Royu', 'Panasonic', 'Schneider', 'GE', 'Chint',
    'Boysen', 'Davies', 'Nippon', 'Island', 'Primocoat',
    'Stanley', 'Makita', 'Bosch', 'DeWalt', 'Ingco', 'Total Tools',
    'Pioneer', 'Bostik', 'Sika', 'Den Braven', 'Elastosil',
    '3M', 'Honeywell', 'Uvex', 'Mallcom', 'Safetyware',
  ];

  private units = ['bag', 'pc', 'length', 'sheet', 'roll', 'box', 'set', 'pack', 'kg', 'ton', 'cu.m.', 'liter', 'gal', 'pair'];

  private specifications: Record<string, string[]> = {
    'Cement': ['Type 1P 40kg', 'Type 1P 50kg', 'Masonry 40kg', 'Blended 40kg'],
    'Aggregates': ['Sand (cu.m.)', 'Gravel 3/4" (cu.m.)', 'Crushed Stone (cu.m.)', 'Boulders (cu.m.)'],
    'Concrete Blocks': ['CHB 4" x 8" x 16"', 'CHB 5" x 8" x 16"', 'CHB 6" x 8" x 16"'],
    'Rebar': ['10mm Grade 33', '10mm Grade 40', '12mm Grade 40', '16mm Grade 60', '20mm Grade 60', '25mm Grade 60'],
    'Wire Mesh': ['4" x 4" x 10ft', '6" x 6" x 10ft', 'Masonry Mesh 2" x 2"'],
    'Structural Steel': ['Angle Bar 1/4" x 2" x 20ft', 'Flat Bar 1/4" x 2" x 20ft', 'C-Purlins 2" x 3" x 6m'],
    'Lumber': ['2" x 2" x 10ft S4S', '2" x 3" x 10ft S4S', '2" x 4" x 10ft S4S', 'Coco Lumber 2" x 2" x 10ft'],
    'Plywood': ['Marine 1/4" x 4" x 8"', 'Marine 1/2" x 4" x 8"', 'Ordinary 3/4" x 4" x 8"', 'Hardiflex 1/4" x 4" x 8"'],
    'GI Roofing': ['Corrugated GA 24 8ft', 'Corrugated GA 26 8ft', 'Rib-Type GA 24 8ft', 'Tile Span GA 24 8ft'],
    'Roof Accessories': ['Ridge Roll 8ft', 'Flashing 8ft', 'Gutter 8ft', 'TekscREW 2" (1000pcs)'],
    'PVC Pipes': ['Series 600 1/2" x 3m', 'Series 600 1" x 3m', 'Series 800 2" x 3m', 'Series 1000 4" x 3m'],
    'PVC Fittings': ['Elbow 1/2"', 'Elbow 1"', 'Tee 1/2"', 'Coupling 1"', 'Adapter 1/2"', 'P-Trap 2"'],
    'Valves & Faucets': ['Gate Valve 1/2"', 'Ball Valve 1/2"', 'Lavatory Faucet', 'Kitchen Faucet', 'Shower Set'],
    'Wires & Cables': ['THHN 2.0mm² (150m)', 'THHN 3.5mm² (150m)', 'THHN 5.5mm² (150m)', 'Romex 12/2 (50m)'],
    'Switches & Outlets': ['1-Gang Switch', '2-Gang Switch', 'Universal Outlet', 'Weatherproof Outlet'],
    'Circuit Protection': ['Breaker 30A 2P', 'Breaker 60A 2P', 'Panel Board 12 Branch', 'Fuse 30A'],
    'Architectural Paint': ['Flat Latex White 16L', 'Gloss Latex White 16L', 'QDE White 16L', 'Semi-Gloss 16L'],
    'Industrial Paint': ['Epoxy Primer Gray 16L', 'PU Topcoat 16L', 'Red Oxide Primer 16L', 'Marine Paint 16L'],
    'Nails & Screws': ['CW Nail 1" (1kg)', 'CW Nail 2" (1kg)', 'Roofing Nail 2" (1kg)', 'Wood Screw 1" (100pcs)', 'Metal Screw 1" (100pcs)'],
    'Hand Tools': ['Claw Hammer 16oz', 'Adjustable Wrench 10"', 'Combination Pliers 8"', 'Hacksaw 12"', 'Spirit Level 24"'],
    'Power Tools': ['Angle Grinder 4"', 'Electric Drill 1/2"', 'Circular Saw 7-1/4"', 'Planer 3-1/4"', 'Rotary Hammer 1"'],
  };

  constructor(options: GeneratorOptions) {
    const scale = options.scale || 'medium';
    super(options, SCALE_CONFIGS[scale]);
  }

  async generate(): Promise<GeneratedDataset> {
    this.resetCounters();

    const businessName = phFaker.helpers.arrayElement([
      "Mang Juan's Hardware",
      "Builders' Depot Construction Supply",
      "Tito Danny's Building Supply",
      "Kuya Ben's Industrial Supply",
      "Construction Hub Hardware",
    ]);

    // Generate in dependency order
    const categories = this.generateCategories();
    const suppliers = this.generateSuppliers();
    const materials = this.generateMaterials(categories, suppliers);
    const contractors = this.generateContractors();
    const purchaseOrders = this.generatePurchaseOrders(suppliers, materials);
    const poItems = this.generatePOItems(purchaseOrders, materials);
    const deliveries = this.generateDeliveries(purchaseOrders);
    const sales = this.generateSales(contractors, materials);
    const saleItems = this.generateSaleItems(sales, materials);

    return {
      industry: 'hardware',
      scale: this.options.scale,
      seed: this.options.seed || Date.now(),
      generatedAt: new Date().toISOString(),
      businessName,
      data: {
        categories,
        suppliers,
        materials,
        contractors,
        purchaseOrders,
        poItems,
        deliveries,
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
        payment_terms: this.randomElement(['COD', 'Net 15', 'Net 30', 'Net 45', 'Net 60', 'Net 90']),
        created_at: this.formatDate(this.randomDateWithinHistory()),
      });
    }

    return suppliers;
  }

  private generateMaterials(categories: any[], suppliers: any[]) {
    const count = this.randomInt(this.scaleConfig.products.min, this.scaleConfig.products.max);
    const materials = [];
    const subCategories = categories.filter(c => c.parent_id !== null);

    for (let i = 0; i < count; i++) {
      const category = this.randomElement(subCategories);
      const brand = this.randomElement(this.brands);
      const unit = this.randomElement(this.units);
      const costPrice = this.randomPHP(50, 15000);
      const markup = 1.15 + this.rng() * 0.35; // 15-50% markup
      const sellingPrice = Math.round(costPrice * markup * 100) / 100;
      const supplier = this.randomElement(suppliers);
      const specs = this.specifications[category.name] || ['Standard'];
      const specification = this.randomElement(specs);

      materials.push({
        id: this.prefixedId('MAT', 'materials'),
        sku: this.sku(category.name.replace(/\s+/g, ''), 'materials'),
        name: `${brand} ${specification}`,
        category_id: category.id,
        brand,
        unit,
        specifications: specification,
        cost_price: costPrice,
        selling_price: sellingPrice,
        supplier_id: supplier.id,
        created_at: this.formatDate(this.randomDateWithinHistory()),
      });
    }

    return materials;
  }

  private generateContractors() {
    const count = this.randomInt(
      Math.max(10, Math.floor(this.scaleConfig.customers.min * 0.3)),
      Math.max(20, Math.floor(this.scaleConfig.customers.max * 0.3))
    );
    const contractors = [];
    const companyTypes = ['Construction', 'Builders', 'Development', 'Contracting', 'Engineering', 'Trading'];

    for (let i = 0; i < count; i++) {
      const name = this.generateName();
      const address = this.generateAddress();
      const companyName = `${name.familyName} ${this.randomElement(companyTypes)}`;
      const creditLimit = this.randomPHP(50000, 2000000);

      contractors.push({
        id: this.prefixedId('CONT', 'contractors'),
        company_name: companyName,
        contact_person: name.fullName,
        phone: this.generateMobile(),
        email: phFaker.internet.email({ firstName: name.givenName, lastName: name.familyName, provider: 'gmail.com' }),
        address: `${address.barangay}, ${address.city}, ${address.province}`,
        tin: `${phFaker.string.numeric(3)}-${phFaker.string.numeric(3)}-${phFaker.string.numeric(3)}-${phFaker.string.numeric(3)}`,
        credit_limit: Math.round(creditLimit * 100) / 100,
        payment_terms: this.randomElement(['COD', 'Net 15', 'Net 30', 'Net 45', 'Net 60']),
        created_at: this.formatDate(this.randomDateWithinHistory()),
      });
    }

    return contractors;
  }

  private generatePurchaseOrders(suppliers: any[], materials: any[]) {
    const count = this.randomInt(
      Math.floor(this.scaleConfig.ordersPerMonth.min * 0.2),
      Math.floor(this.scaleConfig.ordersPerMonth.max * 0.2)
    ) * this.scaleConfig.monthsOfHistory;

    const purchaseOrders = [];
    const statuses = ['draft', 'sent', 'confirmed', 'partial', 'received', 'cancelled'];

    for (let i = 0; i < count; i++) {
      const supplier = this.randomElement(suppliers);
      const poDate = this.randomDateWithinHistory();
      const expectedDelivery = new Date(poDate);
      expectedDelivery.setDate(expectedDelivery.getDate() + this.randomInt(3, 30));
      const status = this.randomElement(statuses);

      purchaseOrders.push({
        id: this.prefixedId('PO', 'purchaseOrders'),
        supplier_id: supplier.id,
        po_date: this.formatDate(poDate),
        expected_delivery: this.formatDate(expectedDelivery),
        status,
        subtotal: 0, // Will be calculated from POItems
        tax: 0,
        total: 0,
        po_number: generatePONumber(),
        created_at: this.formatDate(poDate),
      });
    }

    return purchaseOrders;
  }

  private generatePOItems(purchaseOrders: any[], materials: any[]) {
    const poItems = [];

    for (const po of purchaseOrders) {
      const poDate = new Date(po.po_date);
      const itemCount = this.randomInt(3, 15);
      const selectedMaterials = this.randomSubset(materials, itemCount, Math.min(itemCount, materials.length));
      let subtotal = 0;

      for (const material of selectedMaterials) {
        const quantity = this.randomInt(10, 500);
        const unitPrice = material.cost_price;
        const lineTotal = quantity * unitPrice;
        subtotal += lineTotal;

        poItems.push({
          id: this.prefixedId('POI', 'poItems'),
          po_id: po.id,
          material_id: material.id,
          quantity_ordered: quantity,
          unit_price: unitPrice,
          line_total: Math.round(lineTotal * 100) / 100,
          created_at: this.formatDate(poDate),
        });
      }

      // Update PO totals
      po.subtotal = Math.round(subtotal * 100) / 100;
      po.tax = Math.round(subtotal * 0.12 * 100) / 100;
      po.total = Math.round((subtotal * 1.12) * 100) / 100;
    }

    return poItems;
  }

  private generateDeliveries(purchaseOrders: any[]) {
    const deliveries = [];
    const statuses = ['pending', 'partial', 'completed', 'returned'];

    for (const po of purchaseOrders) {
      if (po.status === 'received' || po.status === 'partial') {
        const deliveryCount = po.status === 'partial' ? this.randomInt(1, 2) : 1;

        for (let d = 0; d < deliveryCount; d++) {
          const deliveryDate = new Date(po.expected_delivery);
          deliveryDate.setDate(deliveryDate.getDate() + this.randomInt(-2, 5));

          deliveries.push({
            id: this.prefixedId('DEL', 'deliveries'),
            po_id: po.id,
            delivery_date: this.formatDate(deliveryDate),
            received_by: this.generateName().fullName,
            status: this.randomElement(statuses),
            dr_number: generateDRNumber(),
            notes: this.rng() < 0.3 ? 'Partial delivery - remaining items backordered' : '',
            created_at: this.formatDate(deliveryDate),
          });
        }
      }
    }

    return deliveries;
  }

  private generateSales(contractors: any[], materials: any[]) {
    const totalMonths = this.scaleConfig.monthsOfHistory;
    const ordersPerMonth = this.randomInt(this.scaleConfig.ordersPerMonth.min, this.scaleConfig.ordersPerMonth.max);
    const totalSales = ordersPerMonth * totalMonths;
    const sales = [];
    const paymentMethods = ['Cash', 'Check', 'Bank Transfer', 'Credit Terms'];
    const statuses = ['completed', 'completed', 'completed', 'completed', 'completed', 'voided', 'returned'];

    for (let i = 0; i < totalSales; i++) {
      const contractor = this.randomElement(contractors);
      const saleDate = this.randomDateWithinHistory();
      const termsDays = this.randomElement([0, 15, 30, 45, 60]);
      const subtotal = this.randomPHP(5000, 200000);
      const discount = this.rng() < 0.2 ? this.randomPHP(0, subtotal * 0.05) : 0; // 20% chance of volume discount
      const vatAmount = subtotal * 0.12;
      const total = subtotal - discount + vatAmount;

      sales.push({
        id: this.prefixedId('SALE', 'sales'),
        contractor_id: contractor.id,
        sale_date: this.formatDate(saleDate),
        subtotal: Math.round(subtotal * 100) / 100,
        vat_amount: Math.round(vatAmount * 100) / 100,
        discount: Math.round(discount * 100) / 100,
        total: Math.round(total * 100) / 100,
        payment_method: this.randomElement(paymentMethods),
        terms_days: termsDays,
        status: this.randomElement(statuses),
        created_at: this.formatDate(saleDate),
      });
    }

    sales.sort((a, b) => new Date(a.sale_date).getTime() - new Date(b.sale_date).getTime());
    return sales;
  }

  private generateSaleItems(sales: any[], materials: any[]) {
    const saleItems = [];

    for (const sale of sales) {
      const saleDate = new Date(sale.sale_date);
      const itemCount = this.randomInt(2, 20);
      const selectedMaterials = this.randomSubset(materials, itemCount, Math.min(itemCount, materials.length));

      for (const material of selectedMaterials) {
        const quantity = this.randomInt(5, 200);
        const unitPrice = material.selling_price;
        const vatRate = 0.12;
        const lineTotal = quantity * unitPrice * (1 + vatRate);

        saleItems.push({
          id: this.prefixedId('SI', 'saleItems'),
          sale_id: sale.id,
          material_id: material.id,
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
    const types = ['Construction Supply', 'Building Materials', 'Hardware', 'Industrial Supply', 'Trading', 'Enterprises', 'Corporation'];
    const names = ['Metro', 'Philippine', 'Luzon', 'Visayas', 'Mindanao', 'National', 'Capital', 'City', 'Provincial', 'Regional', 'Island', 'Pacific', 'Atlantic', 'Oriental', 'Western'];
    const suffixes = ['Inc.', 'Corp.', 'LLC', 'Co.', 'Ltd.', 'Enterprises'];
    return `${this.randomElement(names)} ${this.randomElement(types)} ${this.randomElement(suffixes)}`;
  }

  getEntitySchemas(): Record<string, string[]> {
    return {
      categories: ['id', 'name', 'parent_id', 'description', 'created_at'],
      suppliers: ['id', 'name', 'contact_person', 'phone', 'email', 'address', 'payment_terms', 'created_at'],
      materials: ['id', 'sku', 'name', 'category_id', 'brand', 'unit', 'specifications', 'cost_price', 'selling_price', 'supplier_id', 'created_at'],
      contractors: ['id', 'company_name', 'contact_person', 'phone', 'email', 'address', 'tin', 'credit_limit', 'payment_terms', 'created_at'],
      purchaseOrders: ['id', 'supplier_id', 'po_date', 'expected_delivery', 'status', 'subtotal', 'tax', 'total', 'po_number', 'created_at'],
      poItems: ['id', 'po_id', 'material_id', 'quantity_ordered', 'unit_price', 'line_total'],
      deliveries: ['id', 'po_id', 'delivery_date', 'received_by', 'status', 'dr_number', 'notes', 'created_at'],
      sales: ['id', 'contractor_id', 'sale_date', 'subtotal', 'vat_amount', 'discount', 'total', 'payment_method', 'terms_days', 'status', 'created_at'],
      saleItems: ['id', 'sale_id', 'material_id', 'quantity', 'unit_price', 'vat_rate', 'line_total'],
    };
  }
}