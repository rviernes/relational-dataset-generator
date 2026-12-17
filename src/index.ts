import { Command } from 'commander';
import { phFaker } from './utils/faker.js';
import { SariSariGenerator } from './generators/sari-sari.js';
import { CarinderiaGenerator } from './generators/carinderia.js';
import { MiniGroceryGenerator } from './generators/mini-grocery.js';
import { PharmacyGenerator } from './generators/pharmacy.js';
import { HardwareGenerator } from './generators/hardware.js';
import { exportToCSV, exportAllToCSV } from './exporters/csv.js';
import { exportToXLSX, exportAllToXLSX } from './exporters/xlsx.js';
import { getAllIndustryIds, getIndustryConfig, isValidIndustry, SCALE_CONFIGS } from './config/industries.js';
import type { GeneratorOptions, GeneratedDataset } from './generators/base.js';

const program = new Command();

program
  .name('generate')
  .description('Generate relational demo datasets for Philippine SME industries')
  .version('1.0.0');

program
  .option('-i, --industry <industry>', `Industry to generate (default: all). Options: ${getAllIndustryIds().join(', ')}`)
  .option('-s, --scale <scale>', 'Scale of dataset: small, medium, large (default: medium)', 'medium')
  .option('-f, --format <format>', 'Output format: csv, xlsx, both (default: both)', 'both')
  .option('-o, --out <directory>', 'Output directory (default: ./demo-data)', './demo-data')
  .option('--seed <number>', 'Random seed for reproducibility')
  .option('--months <number>', 'Months of history (overrides scale default)')
  .option('--list-industries', 'List available industries and exit')
  .option('--list-scales', 'List available scales and exit');

program.parse(process.argv);

const options = program.opts();

if (options.listIndustries) {
  console.log('\nAvailable Industries:');
  for (const id of getAllIndustryIds()) {
    const config = getIndustryConfig(id);
    console.log(`  ${id.padEnd(15)} - ${config?.name}`);
  }
  console.log();
  process.exit(0);
}

if (options.listScales) {
  console.log('\nAvailable Scales:');
  for (const [scale, config] of Object.entries(SCALE_CONFIGS)) {
    console.log(`  ${scale.padEnd(8)} - Customers: ${config.customers.min}-${config.customers.max}, Products: ${config.products.min}-${config.products.max}, Suppliers: ${config.suppliers.min}-${config.suppliers.max}, Orders/Month: ${config.ordersPerMonth.min}-${config.ordersPerMonth.max}`);
  }
  console.log();
  process.exit(0);
}

// Validate industry
if (options.industry && !isValidIndustry(options.industry)) {
  console.error(`Error: Invalid industry "${options.industry}"`);
  console.error(`Valid options: ${getAllIndustryIds().join(', ')}`);
  process.exit(1);
}

// Validate scale
if (!['small', 'medium', 'large'].includes(options.scale)) {
  console.error(`Error: Invalid scale "${options.scale}". Use: small, medium, large`);
  process.exit(1);
}

// Validate format
if (!['csv', 'xlsx', 'both'].includes(options.format)) {
  console.error(`Error: Invalid format "${options.format}". Use: csv, xlsx, both`);
  process.exit(1);
}

// Set seed if provided
const seed = options.seed ? parseInt(options.seed, 10) : Date.now();
phFaker.seed(seed);

console.log('\n╔══════════════════════════════════════════════════════════════╗');
console.log('║       Relational Demo Dataset Generator for Centry POS       ║');
console.log('╚══════════════════════════════════════════════════════════════╝');
console.log(`\nConfiguration:`);
console.log(`  Industry:   ${options.industry || 'all'}`);
console.log(`  Scale:      ${options.scale}`);
console.log(`  Format:     ${options.format}`);
console.log(`  Output:     ${options.out}`);
console.log(`  Seed:       ${seed}`);
if (options.months) console.log(`  Months:     ${options.months}`);

/**
 * Create generator instance for industry
 */
function createGenerator(industry: string, opts: GeneratorOptions) {
  switch (industry) {
    case 'sari-sari':
      return new SariSariGenerator(opts);
    case 'carinderia':
      return new CarinderiaGenerator(opts);
    case 'mini-grocery':
      return new MiniGroceryGenerator(opts);
    case 'pharmacy':
      return new PharmacyGenerator(opts);
    case 'hardware':
      return new HardwareGenerator(opts);
    default:
      throw new Error(`Unknown industry: ${industry}`);
  }
}

/**
 * Generate datasets for selected industries
 */
async function generate(): Promise<GeneratedDataset[]> {
  const industries = options.industry ? [options.industry] : getAllIndustryIds();
  const datasets: GeneratedDataset[] = [];

  console.log('\nGenerating datasets...\n');

  for (const industry of industries) {
    const config = getIndustryConfig(industry);
    console.log(`┌ ${config?.name} (${industry})`);

    const genOptions: GeneratorOptions = {
      industry,
      scale: options.scale as 'small' | 'medium' | 'large',
      seed,
      monthsOfHistory: options.months ? parseInt(options.months, 10) : undefined,
    };

    const generator = createGenerator(industry, genOptions);
    const dataset = await generator.generate();
    datasets.push(dataset);

    console.log(`│  Business: ${dataset.businessName}`);
    for (const [entity, records] of Object.entries(dataset.data)) {
      console.log(`│  ${entity.padEnd(18)} ${records.length.toString().padStart(6)} records`);
    }
    console.log('└─────────────────────────────────────────────────────────────\n');
  }

  return datasets;
}

/**
 * Export datasets
 */
async function exportData(datasets: GeneratedDataset[]): Promise<void> {
  console.log('Exporting data...\n');

  if (options.format === 'csv' || options.format === 'both') {
    console.log('CSV Export:');
    exportAllToCSV(datasets, options.out);
    console.log('');
  }

  if (options.format === 'xlsx' || options.format === 'both') {
    console.log('Excel Export:');
    await exportAllToXLSX(datasets, options.out);
    console.log('');
  }
}

/**
 * Main execution
 */
async function main(): Promise<void> {
  try {
    const datasets = await generate();
    await exportData(datasets);

    console.log('╔══════════════════════════════════════════════════════════════╗');
    console.log('║                         ✓ Complete!                          ║');
    console.log('╚══════════════════════════════════════════════════════════════╝');
    console.log(`\nOutput directory: ${options.out}`);
    console.log(`\nStructure:`);
    for (const dataset of datasets) {
      console.log(`  ${dataset.industry}/`);
      if (options.format === 'csv' || options.format === 'both') {
        console.log(`    csv/`);
        for (const entity of Object.keys(dataset.data)) {
          console.log(`      ${entity}.csv`);
        }
        console.log(`      _metadata.json`);
      }
      if (options.format === 'xlsx' || options.format === 'both') {
        console.log(`    xlsx/`);
        console.log(`      ${dataset.industry}.xlsx`);
      }
    }
    console.log('');
  } catch (error) {
    console.error('\n✗ Generation failed:', error);
    process.exit(1);
  }
}

main();