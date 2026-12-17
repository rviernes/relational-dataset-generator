import ExcelJS from 'exceljs';
import { writeFileSync, mkdirSync, existsSync } from 'fs';
import { join } from 'path';
import type { GeneratedDataset } from '../generators/base.js';

/**
 * Export dataset to Excel workbook (one sheet per entity)
 */
export async function exportToXLSX(dataset: GeneratedDataset, outputDir: string): Promise<void> {
  const industryDir = join(outputDir, dataset.industry, 'xlsx');

  if (!existsSync(industryDir)) {
    mkdirSync(industryDir, { recursive: true });
  }

  const workbook = new ExcelJS.Workbook();
  workbook.creator = 'Relational Dataset Generator';
  workbook.created = new Date();

  // Add metadata sheet
  const metaSheet = workbook.addWorksheet('Metadata');
  metaSheet.columns = [
    { header: 'Property', key: 'property', width: 25 },
    { header: 'Value', key: 'value', width: 50 },
  ];
  metaSheet.addRows([
    { property: 'Industry', value: dataset.industry },
    { property: 'Scale', value: dataset.scale },
    { property: 'Seed', value: dataset.seed },
    { property: 'Generated At', value: dataset.generatedAt },
    { property: 'Business Name', value: dataset.businessName },
    { property: '', value: '' },
    { property: 'Entity', value: 'Record Count' },
  ]);

  for (const [entityName, records] of Object.entries(dataset.data)) {
    metaSheet.addRow({ property: entityName, value: records.length });
  }

  // Style metadata sheet
  metaSheet.getRow(1).font = { bold: true };
  metaSheet.getRow(8).font = { bold: true };

  // Add data sheets
  for (const [entityName, records] of Object.entries(dataset.data)) {
    if (records.length === 0) continue;

    const sheet = workbook.addWorksheet(entityName);
    const headers = Object.keys(records[0]);

    // Add header row
    sheet.addRow(headers);
    const headerRow = sheet.getRow(1);
    headerRow.font = { bold: true };
    headerRow.fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FF4472C4' },
    };
    headerRow.font = { bold: true, color: { argb: 'FFFFFFFF' } };
    headerRow.alignment = { horizontal: 'center', vertical: 'middle' };

    // Add data rows
    for (const record of records) {
      sheet.addRow(Object.values(record));
    }

    // Auto-fit columns (with reasonable limits)
    sheet.columns.forEach((column, index) => {
      const header = headers[index];
      let maxWidth = Math.min(Math.max(header.length + 2, 12), 50);

      // Sample first 100 rows for width calculation
      for (let i = 2; i <= Math.min(101, sheet.rowCount); i++) {
        const cell = sheet.getRow(i).getCell(index + 1);
        const value = cell.value?.toString() || '';
        maxWidth = Math.max(maxWidth, Math.min(value.length + 2, 50));
      }

      column.width = maxWidth;
    });

    // Freeze header row
    sheet.views = [{ state: 'frozen', ySplit: 1 }];

    // Add auto-filter
    sheet.autoFilter = {
      from: { row: 1, column: 1 },
      to: { row: 1, column: headers.length },
    };

    console.log(`  ✓ XLSX: ${entityName} (${records.length} records)`);
  }

  const filePath = join(industryDir, `${dataset.industry}.xlsx`);
  await workbook.xlsx.writeFile(filePath);
  console.log(`  ✓ XLSX: ${dataset.industry}.xlsx`);
}

/**
 * Export all datasets to Excel
 */
export async function exportAllToXLSX(datasets: GeneratedDataset[], outputDir: string): Promise<void> {
  for (const dataset of datasets) {
    await exportToXLSX(dataset, outputDir);
  }
}