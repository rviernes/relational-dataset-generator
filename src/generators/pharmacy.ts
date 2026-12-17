import { phFaker } from '../utils/faker.js';
import { BaseGenerator, type GeneratorOptions, type GeneratedDataset, type ScaleConfig } from './base.js';
import { SCALE_CONFIGS } from '../config/industries.js';
import { generateBatchNumber, generatePrescriptionNumber } from '../utils/ids.js';

/**
 * Pharmacy / Drugstore Generator
 */
export class PharmacyGenerator extends BaseGenerator {
  private categories = [
    { id: 'cat-1', name: 'Prescription Medicines', parent_id: null, description: 'Rx-only medications' },
    { id: 'cat-2', name: 'Over-the-Counter (OTC)', parent_id: null, description: 'Non-prescription medicines' },
    { id: 'cat-3', name: 'Vitamins & Supplements', parent_id: null, description: 'Dietary supplements' },
    { id: 'cat-4', name: 'Personal Care', parent_id: null, description: 'Skincare, hygiene, derma' },
    { id: 'cat-5', name: 'Medical Devices', parent_id: null, description: 'BP monitor, glucometer, thermometer' },
    { id: 'cat-6', name: 'Mother & Baby', parent_id: null, description: 'Prenatal, infant care' },
    // Subcategories
    { id: 'cat-7', name: 'Antibiotics', parent_id: 'cat-1', description: 'Anti-infective agents' },
    { id: 'cat-8', name: 'Cardiovascular', parent_id: 'cat-1', description: 'Heart and blood pressure meds' },
    { id: 'cat-9', name: 'Diabetes', parent_id: 'cat-1', description: 'Anti-diabetic medications' },
    { id: 'cat-10', name: 'Respiratory', parent_id: 'cat-1', description: 'Asthma, COPD, allergy meds' },
    { id: 'cat-11', name: 'Pain & Inflammation', parent_id: 'cat-2', description: 'Analgesics, NSAIDs' },
    { id: 'cat-12', name: 'Cough & Cold', parent_id: 'cat-2', description: 'Expectorants, decongestants' },
    { id: 'cat-13', name: 'Digestive Health', parent_id: 'cat-2', description: 'Antacids, anti-diarrheals, laxatives' },
    { id: 'cat-14', name: 'Allergy', parent_id: 'cat-2', description: 'Antihistamines' },
    { id: 'cat-15', name: 'Multivitamins', parent_id: 'cat-3', description: 'Complete vitamin formulations' },
    { id: 'cat-16', name: 'Single Vitamins', parent_id: 'cat-3', description: 'Vitamin C, D, E, B-complex' },
    { id: 'cat-17', name: 'Minerals', parent_id: 'cat-3', description: 'Iron, Calcium, Zinc, Magnesium' },
    { id: 'cat-18', name: 'Herbal/Traditional', parent_id: 'cat-3', description: 'Herbal supplements' },
    { id: 'cat-19', name: 'Skincare', parent_id: 'cat-4', description: 'Moisturizers, sunscreen, treatment' },
    { id: 'cat-20', name: 'Oral Care', parent_id: 'cat-4', description: 'Toothpaste, mouthwash, dental' },
    { id: 'cat-21', name: 'Feminine Hygiene', parent_id: 'cat-4', description: 'Washes, pads, liners' },
    { id: 'cat-22', name: 'Monitoring Devices', parent_id: 'cat-5', description: 'BP cuff, glucose meter, thermometer' },
    { id: 'cat-23', name: 'Support & Braces', parent_id: 'cat-5', description: 'Knee, ankle, wrist supports' },
    { id: 'cat-24', name: 'Prenatal', parent_id: 'cat-6', description: 'Prenatal vitamins, folic acid' },
    { id: 'cat-25', name: 'Infant Care', parent_id: 'cat-6', description: 'Baby oil, powder, diaper cream' },
  ];

  private manufacturers = [
    { name: 'Unilab', country: 'Philippines', license: 'LTO-CFR-001' },
    { name: 'Pascual Laboratories', country: 'Philippines', license: 'LTO-CFR-002' },
    { name: 'RiteMed', country: 'Philippines', license: 'LTO-CFR-003' },
    { name: 'Pharex HealthCorp', country: 'Philippines', license: 'LTO-CFR-004' },
    { name: 'Natrapharm', country: 'Philippines', license: 'LTO-CFR-005' },
    { name: 'United American Pharmaceuticals', country: 'Philippines', license: 'LTO-CFR-006' },
    { name: 'Gloria Pharmaceuticals', country: 'Philippines', license: 'LTO-CFR-007' },
    { name: 'Pfizer', country: 'USA', license: 'LTO-CFR-101' },
    { name: 'GSK', country: 'UK', license: 'LTO-CFR-102' },
    { name: 'Sanofi', country: 'France', license: 'LTO-CFR-103' },
    { name: 'Novartis', country: 'Switzerland', license: 'LTO-CFR-104' },
    { name: 'AstraZeneca', country: 'UK/Sweden', license: 'LTO-CFR-105' },
    { name: 'Merck', country: 'Germany', license: 'LTO-CFR-106' },
    { name: 'Boehringer Ingelheim', country: 'Germany', license: 'LTO-CFR-107' },
    { name: 'Johnson & Johnson', country: 'USA', license: 'LTO-CFR-108' },
    { name: 'Abbott', country: 'USA', license: 'LTO-CFR-109' },
    { name: 'Bayer', country: 'Germany', license: 'LTO-CFR-110' },
  ];

  private genericNames = [
    // Antibiotics
    'Amoxicillin', 'Cefalexin', 'Ciprofloxacin', 'Azithromycin', 'Clindamycin', 'Doxycycline', 'Metronidazole', 'Co-Amoxiclav',
    // Cardiovascular
    'Amlodipine', 'Losartan', 'Metoprolol', 'Enalapril', 'Hydrochlorothiazide', 'Rosuvastatin', 'Atorvastatin', 'Clopidogrel', 'Aspirin',
    // Diabetes
    'Metformin', 'Glimepiride', 'Gliclazide', 'Sitagliptin', 'Empagliflozin', 'Insulin Glargine', 'Insulin Aspart',
    // Respiratory
    'Salbutamol', 'Montelukast', 'Budesonide', 'Formoterol', 'Theophylline', 'Cetirizine', 'Loratadine', 'Fexofenadine',
    // Pain
    'Paracetamol', 'Ibuprofen', 'Mefenamic Acid', 'Naproxen', 'Celecoxib', 'Ettericoxib', 'Tramadol',
    // Cough/Cold
    'Carbocisteine', 'Ambroxol', 'Phenylpropanolamine', 'Dextromethorphan', 'Guaifenesin', 'Phenylephrine',
    // Digestive
    'Omeprazole', 'Ranitidine', 'Loperamide', 'Metoclopramide', 'Domperidone', 'Hyoscine',
    // Vitamins
    'Ascorbic Acid', 'Cholecalciferol', 'Tocopherol', 'B-Complex', 'Ferrous Sulfate', 'Calcium Carbonate', 'Zinc Sulfate',
    // Others
    'Lagundi', 'Tsaang Gubat', 'Yerba Buena', 'Sambong', 'Ampalaya', 'Gotu Kola', 'Ginseng',
  ];

  private brandNames = [
    'Amoclav', 'Cephalex', 'Ciprobay', 'Zithromax', 'Dalacin', 'Doxy', 'Flagyl', 'Augmentin',
    'Norvasc', 'Cozaar', 'Betaloc', 'Renitec', 'Esidrix', 'Crestor', 'Lipitor', 'Plavix', 'Aspilet',
    'Glucophage', 'Amaryl', 'Diamicron', 'Januvia', 'Jardiance', 'Lantus', 'NovoRapid',
    'Ventolin', 'Singulair', 'Pulmicort', 'Foradil', 'Theodur', 'Zyrtec', 'Claritin', 'Telfast',
    'Biogesic', 'Medicol', 'Ponstan', 'Naprosyn', 'Celebrex', 'Arcoxia', 'Tramal',
    'Solmux', 'Mucosolvan', 'Decolgen', 'Robitussin', 'Expel', 'Neozep',
    'Losec', 'Zantac', 'Imodium', 'Plasil', 'Motilium', 'Buscopan',
    'Cecon', 'Forti-D', 'Myra-E', 'Neurobion', 'Ferrochel', 'Caltrate', 'Zinvit',
    'Ascof', 'Lagundex', 'Tsaang Gubat', 'Yerba Buena', 'Releaf', 'Ampalaya Plus', 'Centella', 'Ginsana',
    'Cetaphil', 'Physiogel', 'Biore', 'Neutrogena', 'La Roche-Posay', 'Eucerin',
    'Colgate', 'Sensodyne', 'Oral-B', 'Listerine', 'Hapee',
    'Lactacyd', 'Betadine', 'Gynae', 'Modess', 'Whisper',
    'Omron', 'Accu-Chek', 'OneTouch', 'Braun', 'Yuwell',
    'Mueller', 'Futuro', 'Bauerfeind', 'LP Support',
    'Prenatal', 'Materna', 'Obimin', 'Folic Acid',
    'Johnson\'s', 'Baby Dove', 'Sebamed', 'Mustela', 'Bepanthen',
  ];

  private strengths = ['5mg', '10mg', '20mg', '40mg', '80mg', '100mg', '200mg', '400mg', '500mg', '800mg', '1g', '500mcg', '1000IU', '2000IU', '5000IU'];
  private forms = ['Tablet', 'Capsule', 'Syrup', 'Suspension', 'Injection', 'Cream', 'Ointment', 'Gel', 'Drops', 'Inhaler', 'Patch', 'Suppository', 'Effervescent', 'Softgel', 'Chewable'];
  private units = ['box', 'bottle', 'tube', 'vial', 'ampule', 'pack', 'strip', 'blister', 'pc'];

  constructor(options: GeneratorOptions) {
    const scale = options.scale || 'medium';
    super(options, SCALE_CONFIGS[scale]);
  }

  async generate(): Promise<GeneratedDataset> {
    this.resetCounters();

    const businessName = phFaker.helpers.arrayElement([
      "Botika ni Lola",
      "Farmacia HealthFirst",
      "MediCare Pharmacy",
      "LifeLine Drugstore",
      "Wellness Botika",
    ]);

    // Generate in dependency order
    const categories = this.generateCategories();
    const manufacturers = this.generateManufacturers();
    const medicines = this.generateMedicines(categories, manufacturers);
    const customers = this.generateCustomers();
    const prescriptions = this.generatePrescriptions(customers, medicines);
    const sales = this.generateSales(customers, prescriptions, medicines);
    const saleItems = this.generateSaleItems(sales, medicines);

    return {
      industry: 'pharmacy',
      scale: this.options.scale,
      seed: this.options.seed || Date.now(),
      generatedAt: new Date().toISOString(),
      businessName,
      data: {
        categories,
        manufacturers,
        medicines,
        customers,
        prescriptions,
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

  private generateManufacturers() {
    return this.manufacturers.map((mfr, index) => ({
      id: this.prefixedId('MFR', 'manufacturers', 3),
      name: mfr.name,
      country: mfr.country,
      license_number: mfr.license,
      contact_person: this.generateName().fullName,
      phone: this.generateMobile(),
      email: phFaker.internet.email({ provider: mfr.name.toLowerCase().replace(/\s+/g, '') + '.com' }),
      address: this.generateAddress().city + ', ' + this.generateAddress().province,
      created_at: this.formatDate(this.randomDateWithinHistory()),
    }));
  }

  private generateMedicines(categories: any[], manufacturers: any[]) {
    const count = this.randomInt(this.scaleConfig.products.min, this.scaleConfig.products.max);
    const medicines = [];
    const rxCategories = categories.filter(c => c.parent_id === 'cat-1' || c.id === 'cat-1');
    const otcCategories = categories.filter(c => c.parent_id === 'cat-2' || c.id === 'cat-2');
    const otherCategories = categories.filter(c => !['cat-1', 'cat-2'].includes(c.id) && c.parent_id !== 'cat-1' && c.parent_id !== 'cat-2');

    for (let i = 0; i < count; i++) {
      let category, requiresPrescription, controlledSubstance;

      const rand = this.rng();
      if (rand < 0.45) {
        // 45% Rx medicines
        category = this.randomElement(rxCategories.length > 0 ? rxCategories : categories);
        requiresPrescription = true;
        controlledSubstance = this.rng() < 0.05; // 5% controlled
      } else if (rand < 0.8) {
        // 35% OTC
        category = this.randomElement(otcCategories.length > 0 ? otcCategories : categories);
        requiresPrescription = false;
        controlledSubstance = false;
      } else {
        // 20% others (vitamins, personal care, devices)
        category = this.randomElement(otherCategories.length > 0 ? otherCategories : categories);
        requiresPrescription = false;
        controlledSubstance = false;
      }

      const genericName = this.randomElement(this.genericNames);
      const brandName = this.randomElement(this.brandNames);
      const strength = this.randomElement(this.strengths);
      const form = this.randomElement(this.forms);
      const manufacturer = this.randomElement(manufacturers);
      const unit = this.randomElement(this.units);
      const costPrice = this.randomPHP(20, 1500);
      const markup = requiresPrescription ? 1.3 + this.rng() * 0.4 : 1.4 + this.rng() * 0.6;
      const sellingPrice = Math.round(costPrice * markup * 100) / 100;

      medicines.push({
        id: this.prefixedId('MED', 'medicines'),
        sku: this.sku(category.name.replace(/\s+/g, ''), 'medicines'),
        generic_name: genericName,
        brand_name: brandName,
        strength,
        form,
        category_id: category.id,
        manufacturer_id: manufacturer.id,
        unit,
        cost_price: costPrice,
        selling_price: sellingPrice,
        requires_prescription: requiresPrescription,
        controlled_substance: controlledSubstance,
        created_at: this.formatDate(this.randomDateWithinHistory()),
      });
    }

    return medicines;
  }

  private generateCustomers() {
    const count = this.randomInt(this.scaleConfig.customers.min, this.scaleConfig.customers.max);
    const customers = [];

    for (let i = 0; i < count; i++) {
      const name = this.generateName();
      const address = this.generateAddress();
      const dob = phFaker.date.birthdate({ min: 1930, max: 2010, mode: 'age' });
      const age = new Date().getFullYear() - dob.getFullYear();
      const isSenior = age >= 60;
      const isPWD = this.rng() < 0.03; // 3% PWD

      customers.push({
        id: this.prefixedId('CUST', 'customers'),
        name: name.fullName,
        phone: this.generateMobile(),
        address: `${address.barangay}, ${address.city}, ${address.province}`,
        date_of_birth: this.formatDate(dob).split('T')[0],
        philhealth_number: phFaker.string.numeric(12),
        senior_citizen_id: isSenior ? `SC-${phFaker.string.numeric(8)}` : null,
        pwd_id: isPWD ? `PWD-${phFaker.string.numeric(8)}` : null,
        created_at: this.formatDate(this.randomDateWithinHistory()),
      });
    }

    return customers;
  }

  private generatePrescriptions(customers: any[], medicines: any[]) {
    const rxMedicines = medicines.filter(m => m.requires_prescription);
    if (rxMedicines.length === 0) return [];

    const count = this.randomInt(
      Math.floor(this.scaleConfig.ordersPerMonth.min * 0.3),
      Math.floor(this.scaleConfig.ordersPerMonth.max * 0.3)
    ) * this.scaleConfig.monthsOfHistory;

    const prescriptions = [];
    const doctors = ['Dr. Santos', 'Dr. Reyes', 'Dr. Cruz', 'Dr. Garcia', 'Dr. Lopez', 'Dr. Martinez', 'Dr. Hernandez', 'Dr. Gonzalez'];
    const clinics = ['Metro Health Clinic', 'City Medical Center', 'Provincial Hospital', 'Family Care Clinic', 'Specialty Center', 'Community Health Center'];
    const statuses = ['active', 'active', 'active', 'filled', 'filled', 'expired', 'cancelled'];

    for (let i = 0; i < count; i++) {
      const customer = this.randomElement(customers);
      const doctor = this.randomElement(doctors);
      const clinic = this.randomElement(clinics);
      const prescDate = this.randomDateWithinHistory();
      const validDays = this.randomInt(7, 30);
      const expiryDate = new Date(prescDate);
      expiryDate.setDate(expiryDate.getDate() + validDays);

      prescriptions.push({
        id: this.prefixedId('RX', 'prescriptions'),
        customer_id: customer.id,
        doctor_name: doctor,
        clinic_hospital: clinic,
        prescription_date: this.formatDate(prescDate).split('T')[0],
        prescription_number: generatePrescriptionNumber(),
        status: this.randomElement(statuses),
        expiry_date: this.formatDate(expiryDate).split('T')[0],
        created_at: this.formatDate(prescDate),
      });
    }

    return prescriptions;
  }

  private generateSales(customers: any[], prescriptions: any[], medicines: any[]) {
    const totalMonths = this.scaleConfig.monthsOfHistory;
    const ordersPerMonth = this.randomInt(this.scaleConfig.ordersPerMonth.min, this.scaleConfig.ordersPerMonth.max);
    const totalSales = ordersPerMonth * totalMonths;
    const sales = [];
    const paymentMethods = ['Cash', 'GCash', 'Maya', 'Credit Card', 'Debit Card', 'PhilHealth'];
    const statuses = ['completed', 'completed', 'completed', 'completed', 'completed', 'voided', 'returned'];

    for (let i = 0; i < totalSales; i++) {
      const customer = this.randomElement(customers);
      const saleDate = this.randomDateWithinHistory();

      // 30% chance of prescription-based sale
      const prescription = this.rng() < 0.3 && prescriptions.length > 0
        ? this.randomElement(prescriptions)
        : null;

      const isSenior = customer.senior_citizen_id !== null;
      const isPWD = customer.pwd_id !== null;
      const seniorPWDDiscount = (isSenior || isPWD) ? 0.20 : 0; // 20% discount

      const subtotal = this.randomPHP(100, 5000);
      const discount = this.rng() < 0.1 ? this.randomPHP(0, subtotal * 0.1) : 0;
      const seniorPWDDiscountAmt = subtotal * seniorPWDDiscount;
      const vatAmount = subtotal * 0.12;
      const total = subtotal - discount - seniorPWDDiscountAmt + vatAmount;

      sales.push({
        id: this.prefixedId('SALE', 'sales'),
        customer_id: customer.id,
        prescription_id: prescription?.id || null,
        sale_date: this.formatDate(saleDate),
        subtotal: Math.round(subtotal * 100) / 100,
        vat_amount: Math.round(vatAmount * 100) / 100,
        discount: Math.round(discount * 100) / 100,
        senior_pwd_discount: Math.round(seniorPWDDiscountAmt * 100) / 100,
        total: Math.round(total * 100) / 100,
        payment_method: this.randomElement(paymentMethods),
        status: this.randomElement(statuses),
        created_at: this.formatDate(saleDate),
      });
    }

    sales.sort((a, b) => new Date(a.sale_date).getTime() - new Date(b.sale_date).getTime());
    return sales;
  }

  private generateSaleItems(sales: any[], medicines: any[]) {
    const saleItems = [];

    for (const sale of sales) {
      const saleDate = new Date(sale.sale_date);
      const itemCount = this.randomInt(1, 6);
      const selectedMedicines = this.randomSubset(medicines, 1, Math.min(itemCount, medicines.length));

      for (const medicine of selectedMedicines) {
        // Check prescription requirement
        if (medicine.requires_prescription && !sale.prescription_id) {
          continue; // Skip Rx meds without prescription
        }

        const quantity = this.randomInt(1, 3);
        const unitPrice = medicine.selling_price;
        const vatRate = 0.12;
        const lineTotal = quantity * unitPrice * (1 + vatRate);

        saleItems.push({
          id: this.prefixedId('SI', 'saleItems'),
          sale_id: sale.id,
          medicine_id: medicine.id,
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

  getEntitySchemas(): Record<string, string[]> {
    return {
      categories: ['id', 'name', 'parent_id', 'description', 'created_at'],
      manufacturers: ['id', 'name', 'country', 'license_number', 'contact_person', 'phone', 'email', 'address', 'created_at'],
      medicines: ['id', 'sku', 'generic_name', 'brand_name', 'strength', 'form', 'category_id', 'manufacturer_id', 'unit', 'cost_price', 'selling_price', 'requires_prescription', 'controlled_substance', 'created_at'],
      customers: ['id', 'name', 'phone', 'address', 'date_of_birth', 'philhealth_number', 'senior_citizen_id', 'pwd_id', 'created_at'],
      prescriptions: ['id', 'customer_id', 'doctor_name', 'clinic_hospital', 'prescription_date', 'prescription_number', 'status', 'expiry_date', 'created_at'],
      sales: ['id', 'customer_id', 'prescription_id', 'sale_date', 'subtotal', 'vat_amount', 'discount', 'senior_pwd_discount', 'total', 'payment_method', 'status', 'created_at'],
      saleItems: ['id', 'sale_id', 'medicine_id', 'quantity', 'unit_price', 'vat_rate', 'line_total'],
    };
  }
}