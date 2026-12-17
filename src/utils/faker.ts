import { faker } from '@faker-js/faker';

/**
 * Configured faker instance with Philippine-specific overrides
 */
export const phFaker = faker;

// Set Philippine locale as default (v9+ uses locale property)
try {
  (phFaker as any).locale = 'en_PH';
} catch {
  // Locale might be read-only in some versions
}

/**
 * Philippine regions (PSGC-based)
 */
export const PH_REGIONS = [
  'NCR',
  'CAR',
  'Region I',
  'Region II',
  'Region III',
  'Region IV-A',
  'Region IV-B',
  'Region V',
  'Region VI',
  'Region VII',
  'Region VIII',
  'Region IX',
  'Region X',
  'Region XI',
  'Region XII',
  'CARAGA',
  'BARMM',
];

/**
 * Philippine provinces by region (simplified subset for demo)
 */
export const PH_PROVINCES_BY_REGION: Record<string, string[]> = {
  NCR: ['Metro Manila'],
  CAR: ['Benguet', 'Ifugao', 'Mountain Province', 'Kalinga', 'Abra', 'Apayao'],
  'Region I': ['Ilocos Norte', 'Ilocos Sur', 'La Union', 'Pangasinan'],
  'Region II': ['Batanes', 'Cagayan', 'Isabela', 'Nueva Vizcaya', 'Quirino'],
  'Region III': ['Aurora', 'Bataan', 'Bulacan', 'Nueva Ecija', 'Pampanga', 'Tarlac', 'Zambales'],
  'Region IV-A': ['Batangas', 'Cavite', 'Laguna', 'Quezon', 'Rizal'],
  'Region IV-B': ['Marinduque', 'Occidental Mindoro', 'Oriental Mindoro', 'Palawan', 'Romblon'],
  'Region V': ['Albay', 'Camarines Norte', 'Camarines Sur', 'Catanduanes', 'Masbate', 'Sorsogon'],
  'Region VI': ['Aklan', 'Antique', 'Capiz', 'Guimaras', 'Iloilo', 'Negros Occidental'],
  'Region VII': ['Bohol', 'Cebu', 'Negros Oriental', 'Siquijor'],
  'Region VIII': ['Biliran', 'Eastern Samar', 'Leyte', 'Northern Samar', 'Samar', 'Southern Leyte'],
  'Region IX': ['Zamboanga del Norte', 'Zamboanga del Sur', 'Zamboanga Sibugay'],
  'Region X': ['Bukidnon', 'Camiguin', 'Lanao del Norte', 'Misamis Occidental', 'Misamis Oriental'],
  'Region XI': ['Davao de Oro', 'Davao del Norte', 'Davao del Sur', 'Davao Occidental', 'Davao Oriental'],
  'Region XII': ['Cotabato', 'Sarangani', 'South Cotabato', 'Sultan Kudarat'],
  CARAGA: ['Agusan del Norte', 'Agusan del Sur', 'Dinagat Islands', 'Surigao del Norte', 'Surigao del Sur'],
  BARMM: ['Basilan', 'Lanao del Sur', 'Maguindanao', 'Sulu', 'Tawi-Tawi'],
};

/**
 * Major cities by province (simplified)
 */
export const PH_CITIES_BY_PROVINCE: Record<string, string[]> = {
  'Metro Manila': ['Manila', 'Quezon City', 'Caloocan', 'Las Piñas', 'Makati', 'Malabon', 'Mandaluyong', 'Marikina', 'Muntinlupa', 'Navotas', 'Parañaque', 'Pasay', 'Pasig', 'San Juan', 'Taguig', 'Valenzuela'],
  'Cebu': ['Cebu City', 'Lapu-Lapu', 'Mandaue', 'Talisay', 'Toledo'],
  'Cavite': ['Bacoor', 'Cavite City', 'Dasmariñas', 'General Trias', 'Imus', 'Tagaytay'],
  'Laguna': ['Biñan', 'Cabuyao', 'Calamba', 'San Pablo', 'Santa Rosa'],
  'Benguet': ['Baguio', 'La Trinidad'],
  'Pangasinan': ['Dagupan', 'San Carlos', 'Urdaneta'],
  'Iloilo': ['Iloilo City', 'Passi'],
  'Negros Occidental': ['Bacolod', 'Bago', 'Cadiz', 'Escalante', 'Kabankalan', 'La Carlota', 'Sagay', 'San Carlos', 'Silay', 'Talisay', 'Victorias'],
  'Davao del Sur': ['Davao City', 'Digos'],
  'Batangas': ['Batangas City', 'Lipa', 'Tanauan'],
  'Rizal': ['Antipolo', 'Cainta', 'Taytay'],
  'Bulacan': ['Malolos', 'Meycauayan', 'San Jose del Monte'],
  'Pampanga': ['Angeles', 'San Fernando'],
};

/**
 * Common barangays (simplified)
 */
export const PH_BARANGAYS = [
  'Poblacion', 'San Isidro', 'San Jose', 'Santa Cruz', 'San Antonio', 'San Juan', 'San Pedro', 'San Roque',
  'Santa Maria', 'Santa Rosa', 'Santo Niño', 'Bagong Silang', 'Bagumbayan', 'Commonwealth', 'Batasan Hills',
  'Commonwealth', 'Holy Spirit', 'Payatas', 'Tandang Sora', 'Culiat', 'Vasra', 'Damayan', 'Del Monte',
  'Krus na Ligas', 'UP Campus', 'West Triangle', 'East Triangle', 'Philam', 'West Kamias', 'East Kamias',
];

/**
 * Philippine mobile prefixes by carrier
 */
export const PH_MOBILE_PREFIXES = {
  globe: ['905', '906', '915', '916', '917', '926', '927', '935', '936', '937', '945', '955', '956', '965', '966', '967', '975', '976', '977', '978', '979', '995', '996', '997'],
  smart: ['907', '908', '909', '910', '911', '912', '913', '914', '918', '919', '920', '921', '928', '929', '930', '938', '939', '946', '947', '948', '949', '950', '951', '960', '961', '962', '963', '970', '981', '989', '998', '999'],
  ditto: ['991', '992', '993', '994'],
};

/**
 * Generate a Philippine mobile number
 */
export function generatePHMobile(): string {
  const allPrefixes = [...PH_MOBILE_PREFIXES.globe, ...PH_MOBILE_PREFIXES.smart, ...PH_MOBILE_PREFIXES.ditto];
  const prefix = phFaker.helpers.arrayElement(allPrefixes);
  const suffix = phFaker.string.numeric(7);
  return `+63 ${prefix} ${suffix.slice(0, 3)} ${suffix.slice(3)}`;
}

/**
 * Generate a Philippine landline number
 */
export function generatePHLandline(region: string = 'NCR'): string {
  if (region === 'NCR') {
    return `+63 2 ${phFaker.string.numeric(4)} ${phFaker.string.numeric(4)}`;
  }
  const areaCode = phFaker.string.numeric(2);
  return `+63 ${areaCode} ${phFaker.string.numeric(3)} ${phFaker.string.numeric(4)}`;
}

/**
 * Generate a Philippine address
 */
export function generatePHAddress(): { barangay: string; city: string; province: string; region: string } {
  const region = phFaker.helpers.arrayElement(PH_REGIONS);
  const provinces = PH_PROVINCES_BY_REGION[region] || ['Metro Manila'];
  const province = phFaker.helpers.arrayElement(provinces);
  const cities = PH_CITIES_BY_PROVINCE[province] || [province];
  const city = phFaker.helpers.arrayElement(cities);
  const barangay = phFaker.helpers.arrayElement(PH_BARANGAYS);
  return { barangay, city, province, region };
}

/**
 * Generate a Filipino name (given + middle + family)
 */
export function generatePHName(): { givenName: string; middleName: string; familyName: string; fullName: string } {
  const givenName = phFaker.person.firstName();
  const middleName = phFaker.person.firstName();
  const familyName = phFaker.person.lastName();
  return { givenName, middleName, familyName, fullName: `${givenName} ${middleName} ${familyName}` };
}

/**
 * Format PHP currency
 */
export function formatPHP(amount: number): string {
  return `₱${amount.toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

/**
 * Generate a Philippine business name for sari-sari store
 */
export function generateSariSariName(): string {
  const prefixes = ['Aling', 'Mang', 'Tita', 'Tito', 'Lola', 'Lolo', 'Ate', 'Kuya', 'Nanay', 'Tatay'];
  const names = ['Nena', 'Rosa', 'Maria', 'Juan', 'Pedro', 'Jose', 'Ana', 'Luis', 'Carmen', 'Roberto'];
  const suffixes = ["Sari-sari Store", "Variety Store", "Mini Mart", "Convenience Store", "General Merchandise"];
  const prefix = phFaker.helpers.arrayElement(prefixes);
  const name = phFaker.helpers.arrayElement(names);
  const suffix = phFaker.helpers.arrayElement(suffixes);
  return `${prefix} ${name}'s ${suffix}`;
}

/**
 * Generate a carinderia name
 */
export function generateCarinderiaName(): string {
  const prefixes = ["Kusina ni", "Lutong", "Karinderya ni", "Tapsihan ni", "Pares ni", "Silogan ni"];
  const names = ['Lola', 'Aling', 'Mang', 'Tita', 'Tito', 'Nanay', 'Tatay', 'Ate', 'Kuya'];
  const suffixes = ['', ' atbp.', ' & Family'];
  const prefix = phFaker.helpers.arrayElement(prefixes);
  const name = phFaker.helpers.arrayElement(names);
  const suffix = phFaker.helpers.arrayElement(suffixes);
  return `${prefix} ${name}${suffix}`;
}

/**
 * Generate a pharmacy name
 */
export function generatePharmacyName(): string {
  const prefixes = ['Botika ni', 'Farmacia', 'HealthFirst', 'MediCare', 'LifeLine', 'Wellness'];
  const names = ['Lola', 'Aling', 'Mang', 'Tita', 'Tito', 'Dra.', 'Dr.'];
  const suffixes = ['Pharmacy', 'Drugstore', 'Botika', 'Health Center'];
  const prefix = phFaker.helpers.arrayElement(prefixes);
  const name = phFaker.helpers.arrayElement(names);
  const suffix = phFaker.helpers.arrayElement(suffixes);
  return `${prefix} ${name} ${suffix}`;
}

/**
 * Generate a hardware store name
 */
export function generateHardwareName(): string {
  const prefixes = ['Mang', 'Aling', 'Tito', 'Tita', 'Kuya', 'Ate', 'Builders\'', 'Construction', 'Industrial'];
  const names = ['Juan', 'Pedro', 'Jose', 'Luis', 'Roberto', 'Fernando', 'Eduardo', 'Ramon'];
  const suffixes = ['Hardware', 'Construction Supply', 'Building Supply', 'Industrial Supply', 'Builders Depot'];
  const prefix = phFaker.helpers.arrayElement(prefixes);
  const name = phFaker.helpers.arrayElement(names);
  const suffix = phFaker.helpers.arrayElement(suffixes);
  return `${prefix} ${name} ${suffix}`;
}

/**
 * Generate a grocery name
 */
export function generateGroceryName(): string {
  const prefixes = ['Aling', 'Mang', 'Tita', 'Tito', 'Lola', 'Lolo', 'Fresh', 'Daily', 'Prime', 'Metro'];
  const names = ['Nena', 'Rosa', 'Maria', 'Juan', 'Pedro', 'Jose', 'Ana', 'Luis'];
  const suffixes = ['Mini Grocery', 'Convenience Store', 'Supermarket', 'Market', 'Food Mart'];
  const prefix = phFaker.helpers.arrayElement(prefixes);
  const name = phFaker.helpers.arrayElement(names);
  const suffix = phFaker.helpers.arrayElement(suffixes);
  return `${prefix} ${name}'s ${suffix}`;
}