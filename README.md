# Relational Demo Dataset Generator for Philippine SMEs

Generates realistic, relationally linked mock business datasets in **CSV** and **Excel (.xlsx)** formats for 5 Philippine SME industries. Built for [Centry POS](https://github.com/yourusername/centry-pos) but usable for any Philippine retail/food/pharmacy/hardware demo or testing needs.

## Features

- 🏪 **5 Philippine SME Industries**: Sari-sari Store, Carinderia, Mini Grocery, Pharmacy, Hardware
- 🔗 **Referentially Consistent**: All foreign keys resolve — no orphaned records
- 🇵🇭 **Philippine Localized**: PH names, addresses (barangay/city/province/region), +63 phone formats, ₱ currency, local business names
- 📊 **Dual Export**: CSV (per-entity files) + Excel (single workbook, multi-sheet)
- ⚙️ **Configurable Scale**: Small / Medium / Large
- 🎲 **Reproducible**: `--seed` flag for deterministic output
- 📦 **Zero Config**: Works out of the box

## Quick Start

```bash
# Clone & install
git clone https://github.com/yourusername/relational-dataset-generator.git
cd relational-dataset-generator
npm install

# Generate all industries (CSV + Excel, medium scale)
npm run generate

# Or generate specific industry
npm run generate -- --industry=pharmacy --scale=large --format=xlsx --out=./my-data --seed=42
```

## Industries & Entities

| Industry | Entities |
|----------|----------|
| **Sari-sari Store** | suppliers, products, customers, sales, saleItems |
| **Carinderia** | menuItems, recipes, customers, orders, orderItems |
| **Mini Grocery** | categories, suppliers, products, customers, sales, saleItems |
| **Pharmacy** | categories, manufacturers, medicines, customers, prescriptions, sales, saleItems |
| **Hardware** | categories, suppliers, materials, contractors, purchaseOrders, poItems, deliveries, sales, saleItems |

## CLI Options

```bash
npm run generate -- [options]

Options:
  -i, --industry <name>     Industry to generate (default: all)
  -s, --scale <size>        small | medium | large (default: medium)
  -f, --format <type>       csv | xlsx | both (default: both)
  -o, --out <dir>           Output directory (default: ./demo-data)
      --seed <number>       Random seed for reproducibility
      --months <number>     Months of history (overrides scale)
      --list-industries     List available industries
      --list-scales         List scale configurations
```

## Scale Configurations

| Scale | Customers | Products | Suppliers | Orders/Month |
|-------|-----------|----------|-----------|-------------|
| Small | 50–100 | 100–200 | 5–10 | 200–500 |
| Medium | 200–500 | 500–1,000 | 15–30 | 1,000–3,000 |
| Large | 1,000–2,000 | 2,000–5,000 | 50–100 | 10,000+ |

## Output Structure

```
demo-data/
├── sari-sari/
│   ├── csv/
│   │   ├── suppliers.csv
│   │   ├── products.csv
│   │   ├── customers.csv
│   │   ├── sales.csv
│   │   ├── saleItems.csv
│   │   └── _metadata.json
│   └── xlsx/
│       └── sari-sari.xlsx
├── carinderia/
│   └── ...
└── ...
```

## Example Output

**products.csv** (Sari-sari)
```csv
"id","sku","name","category","brand","unit","cost_price","selling_price","supplier_id","created_at"
"PROD-0001","NOO-00002","Nestle Pancit Canton","Noodles","Nestle","kg",39.42,59.24,"SUP-0003","2026-06-27T01:01:45.778Z"
```

**customers.csv** (Philippine addresses)
```csv
"id","name","phone","address_barangay","address_city","address_province","region","created_at"
"CUST-0001","Ralph Caesar Pouros","+63 961 824 2762","Santa Rosa","Leyte","Leyte","Region VIII","2026-10-17T10:22:07.783Z"
```

## Tech Stack

- **Runtime**: Node.js 18+ (ESM)
- **Language**: TypeScript
- **Data Generation**: [@faker-js/faker](https://fakerjs.dev/) v9 with `en_PH` locale
- **CSV**: [csv-stringify](https://csv.js.org/stringify/)
- **Excel**: [exceljs](https://github.com/exceljs/exceljs)
- **CLI**: [commander](https://github.com/tj/commander.js)

## Development

```bash
# Build TypeScript
npm run build

# Run from source (tsx)
npm run dev -- --industry=sari-sari --scale=small

# Clean build artifacts
npm run clean
```

## License

MIT — Free to use, modify, and distribute.

---

*Generated for Centry POS — Philippine SME Point of Sale System*# relational-dataset-generator
