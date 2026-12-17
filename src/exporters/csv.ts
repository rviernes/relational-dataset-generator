import { stringify } from 'csv-stringify/sync';
import { writeFileSync, mkdirSync, existsSync } from 'fs';
import { join } from 'path';
import type { GeneratedDataset } from '../generators/base.js';

/**
 * Export dataset to CSV files (one file per entity)
 */
export function exportToCSV(dataset: GeneratedDataset, outputDir: string): void {
  const industryDir = join(outputDir, dataset.industry, 'csv');

  if (!existsSync(industryDir)) {
    mkdirSync(industryDir, { recursive: true });
  }

  for (const [entityName, records] of Object.entries(dataset.data)) {
    if (records.length === 0) continue;

    const filePath = join(industryDir, `${entityName}.csv`);
    const headers = Object.keys(records[0]);
    const csvContent = stringify(records, {
      header: true,
      columns: headers,
      quoted: true,
      quoted_empty: true,
      quoted_string: true,
    });

    writeFileSync(filePath, csvContent, 'utf-8');
    console.log(`  ✓ CSV: ${entityName}.csv (${records.length} records)`);
  }

  // Write metadata file
  const metaPath = join(industryDir, '_metadata.json');
  const metadata = {
    industry: dataset.industry,
    scale: dataset.scale,
    seed: dataset.seed,
    generatedAt: dataset.generatedAt,
    businessName: dataset.businessName,
    entityCounts: Object.fromEntries(
      Object.entries(dataset.data).map(([k, v]) => [k, v.length])
    ),
  };
  writeFileSync(metaPath, JSON.stringify(metadata, null, 2), 'utf-8');
  console.log(`  ✓ CSV: _metadata.json`);
}

/**
 * Export all datasets to CSV
 */
export function exportAllToCSV(datasets: GeneratedDataset[], outputDir: string): void {
  for (const dataset of datasets) {
    exportToCSV(dataset, outputDir);
  }
}