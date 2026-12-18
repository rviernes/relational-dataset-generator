import { Command } from 'commander';
import { writeFileSync, mkdirSync, existsSync } from 'fs';
import { join } from 'path';
import { stringify } from 'csv-stringify/sync';
import ExcelJS from 'exceljs';
import { CentryMockGenerator } from './generators/centry-mock.js';

const program = new Command();

program
  .name('generate-centry-mock')
  .description('Generate Centry POS mock data matching existing database schema')
  .version('1.0.0');

program
  .option('-c, --count <number>', 'Number of items to generate (default: 200)', '200')
  .option('-s, --start-id <number>', 'Starting ID for new items (default: 3000)', '3000')
  .option('--no-existing', 'Exclude existing data from Excel (default: includes existing)')
  .option('-f, --format <format>', 'Output format: csv, xlsx, sql, all (default: all)', 'all')
  .option('-o, --out <directory>', 'Output directory (default: ./centry-mock-output)', './centry-mock-output');

program.parse(process.argv);

const options = program.opts();

async function main() {
  console.log('\n╔══════════════════════════════════════════════════════════════╗');
  console.log('║          Centry POS Mock Data Generator                      ║');
  console.log('║     Matches POS_MOCK_REQ.xlsx schema exactly                 ║');
  console.log('╚══════════════════════════════════════════════════════════════╝\n');

  console.log('Configuration:');
  console.log(`  Items to generate: ${options.count}`);
  console.log(`  Start ID: ${options.startId}`);
  console.log(`  Include existing: ${options.existing !== false}`);
  console.log(`  Format: ${options.format}`);
  console.log(`  Output: ${options.out}\n`);

  const generator = new CentryMockGenerator({
    itemCount: parseInt(options.count, 10),
    startId: parseInt(options.startId, 10),
    includeExisting: options.existing !== false,
  });

  const dataset = await generator.generate();

  console.log('Generated:');
  for (const [entity, records] of Object.entries(dataset.data)) {
    console.log(`  ${entity.padEnd(15)} ${records.length} records`);
  }

  const outDir = options.out;
  if (!existsSync(outDir)) {
    mkdirSync(outDir, { recursive: true });
  }

  // Define entity order for consistent output (no categories)
  const entityOrder = ['items', 'discounts', 'customers', 'taxes'];

  // Export CSV
  if (options.format === 'csv' || options.format === 'all') {
    console.log('\nExporting CSV...');
    for (const entity of entityOrder) {
      const records = dataset.data[entity as keyof typeof dataset.data];
      if (!records || records.length === 0) continue;
      const headers = Object.keys(records[0]);
      const csvContent = stringify(records, { header: true, columns: headers });
      writeFileSync(join(outDir, `${entity}.csv`), csvContent, 'utf-8');
      console.log(`  ✓ ${entity}.csv`);
    }
  }

  // Export Excel
  if (options.format === 'xlsx' || options.format === 'all') {
    console.log('\nExporting Excel...');
    const workbook = new ExcelJS.Workbook();
    for (const entity of entityOrder) {
      const records = dataset.data[entity as keyof typeof dataset.data];
      if (!records || records.length === 0) continue;
      const sheet = workbook.addWorksheet(entity);
      const headers = Object.keys(records[0]);
      sheet.addRow(headers);
      const headerRow = sheet.getRow(1);
      headerRow.font = { bold: true };
      headerRow.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF4472C4' } };
      headerRow.font = { bold: true, color: { argb: 'FFFFFFFF' } };
      for (const record of records) {
        sheet.addRow(Object.values(record));
      }
      // Set column widths
      headers.forEach((header, i) => {
        const col = sheet.getColumn(i + 1);
        col.width = Math.min(Math.max(header.length + 2, 12), 50);
      });
      sheet.views = [{ state: 'frozen', ySplit: 1 }];
    }
    const xlsxPath = join(outDir, 'centry-mock-data.xlsx');
    await workbook.xlsx.writeFile(xlsxPath);
    console.log(`  ✓ centry-mock-data.xlsx`);
  }

  // Export SQL
  if (options.format === 'sql' || options.format === 'all') {
    console.log('\nGenerating SQL...');
    const sql = generator.generateSQL();
    const sqlPath = join(outDir, 'centry-mock-data.sql');
    writeFileSync(sqlPath, sql, 'utf-8');
    console.log(`  ✓ centry-mock-data.sql`);
  }

  console.log('\n╔══════════════════════════════════════════════════════════════╗');
  console.log('║                         ✓ Complete!                          ║');
  console.log('╚══════════════════════════════════════════════════════════════╝');
  console.log(`\nOutput directory: ${outDir}`);
  console.log('\nFiles created:');
  const files = ['items', 'discounts', 'customers', 'taxes'];
  if (options.format === 'csv' || options.format === 'all') {
    files.forEach(f => console.log(`  ${f}.csv`));
  }
  if (options.format === 'xlsx' || options.format === 'all') {
    console.log(`  centry-mock-data.xlsx`);
  }
  if (options.format === 'sql' || options.format === 'all') {
    console.log(`  centry-mock-data.sql  <-- Run this in your database`);
  }
}

main().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});