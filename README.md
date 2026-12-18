# Centry POS Mock Data Generator

Generates realistic, relationally-linked mock data for **Centry POS** matching the exact database schema from C# Entity classes and Entity Framework migrations.

## Tables Generated

| Table | Description | Key Columns |
|-------|-------------|-------------|
| **Items** | Products/menu items | `Id`, `Name`, `Price`, `CostPrice`, `Category`, `CategoryCode`, `TaxSourceId`, `IsTaxable`, `IsAvailable`, `TrackInventory`, `CurrentStock`, `ReorderLevel`, `Unit`, `Barcode`, `SortOrder` |
| **Discounts** | Discount definitions | `Id`, `Name`, `Value`, `Type` (Fixed/Percentage/FreeDelivery), `Scope` (Order/OrderLine/Item), `IsTaxExempt`, `IsTemplate`, `IsMandated`, `RequiredField` |
| **Customers** | Customer records | `Id`, `Name`, `CreatedAt`, `PhoneNumber`, `Address`, `Email`, `Tin`, `Code`, `LoyaltyPoints`, `IsActive` |
| **Taxes** | Tax definitions | `Id`, `Name`, `Rate`, `Description`, `Code` |

> **Note:** No Categories table — categories are stored as strings directly in Items (`Category`, `CategoryCode`).

All tables include the full **base Entity audit columns**: `CreatedBy`, `CreatedDate`, `ModifiedBy`, `ModifiedDate`, `IsDeleted`, `SourceId`, `SyncStateSourceId`, `BranchId`, `DeviceId`, `SerialNo`, etc.

---

## Quick Start

### Prerequisites
- **Node.js 18+** (includes `npm`)
- **Git**

### Installation
```bash
git clone <your-repo-url>
cd relational-dataset-generator
npm install
```

### Generate Mock Data

#### Option 1: One-liner (recommended)
```bash
npm run mock
```
Generates 200 items starting at ID 3000, all formats (CSV, Excel, SQL) to `./centry-mock-output/`.

#### Option 2: Custom parameters
```bash
npm run dev:centry -- -c 500 -s 5000 --format all -o ./my-output
```

#### Option 3: SQL only (for database import)
```bash
npm run mock:sql
```

#### Option 4: Quick test (10 items, SQL only)
```bash
npm run mock:quick
```

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run mock` | **Default**: 200 items, all formats, `./centry-mock-output/` |
| `npm run mock:sql` | 500 items, SQL only, `./sql-output/` |
| `npm run mock:quick` | 10 items, SQL only, `./test-output/` |
| `npm run dev:centry` | Dev mode with custom flags (see below) |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm run generate:centry` | Run compiled JS (requires `npm run build` first) |

---

## Dev Mode Flags

Use with `npm run dev:centry -- [flags]`:

| Flag | Short | Description | Default |
|------|-------|-------------|---------|
| `--count` | `-c` | Number of items to generate | `200` |
| `--start-id` | `-s` | Starting ID for new items | `3000` |
| `--format` | `-f` | Output format: `csv`, `xlsx`, `sql`, `all` | `all` |
| `--out` | `-o` | Output directory | `./centry-mock-output` |
| `--no-existing` | | Exclude existing seed data (discounts, customers, taxes) | includes existing |

**Example:**
```bash
npm run dev:centry -- -c 1000 -s 10000 --format csv -o ./large-dataset --no-existing
```

---

## Output Files

### `centry-mock-output/` (default)
```
centry-mock-output/
├── items.csv           # All items with full schema
├── discounts.csv       # All discounts with full schema
├── customers.csv       # All customers with full schema
├── taxes.csv           # All taxes with full schema
├── centry-mock-data.xlsx  # Excel workbook (one sheet per table)
└── centry-mock-data.sql   # SQL INSERT statements with IDENTITY_INSERT
```

### SQL File Usage
```sql
-- Run in your Centry POS database (SQL Server)
-- The file includes SET IDENTITY_INSERT ON/OFF for each table
-- Execute the entire file or copy-paste sections
```

---

## Data Characteristics

### Items (~200+ by default)
- Philippine food/beverage names (Silog meals, Coffee, Desserts, Mains, etc.)
- Realistic prices: ₱10–₱1,000
- Cost prices: 20–60% of sale price
- Categories: 40+ Philippine food categories
- 80% taxable, 95% available
- Random inventory levels for tracked items

### Discounts (14 total: 4 existing + 10 generated)
- **Existing:** Senior Citizen (20%), PWD (20%), Solo Parent (10%), NAAC (20% mandated)
- **Generated:** Student, Birthday, Loyalty, Early Bird, Group 10+, Fixed ₱50, Free Delivery, BOGO, Employee, Senior Template

### Customers (32 total: 2 existing + 30 generated)
- **Existing:** Walk-in, GRAB
- **Generated:** Filipino names, PH addresses, PH phone numbers (09xx), valid TIN format, loyalty points

### Taxes (5 total: 1 existing + 4 generated)
- **Existing:** VAT 12%
- **Generated:** VAT Exempt (0%), Zero Rated (0%), Percentage Tax (3%), Local Tax (1%)

---

## Project Structure

```
relational-dataset-generator/
├── src/
│   ├── generators/
│   │   ├── base.ts              # TypeScript interfaces
│   │   ├── centry-mock.ts       # Main generator (EDIT THIS for schema changes)
│   │   └── *.ts                 # Other industry generators
│   ├── utils/
│   │   ├── faker.ts             # Philippine faker config
│   │   └── ids.ts               # ID counters
│   ├── generate-centry-mock.ts  # CLI entry point
│   └── index.ts                 # Main library export
├── dist/                        # Compiled output (gitignored)
├── package.json
└── tsconfig.json
```

---

## Customizing the Generator

Edit `src/generators/centry-mock.ts`:

1. **Add/remove item categories** → `ITEM_CATEGORIES` array
2. **Add item names** → `ITEM_NAMES_BY_CATEGORY` object
3. **Add discounts** → `additionalDiscounts` array in `generateDiscounts()`
4. **Add taxes** → `additionalTaxes` array in `generateTaxes()`
5. **Modify base entity fields** → `getBaseEntityFields()` method
6. **Change SQL column order** → `generateSQL()` method

After changes:
```bash
npm run build
npm run mock
```

---

## Troubleshooting

### "command not found: tsx"
```bash
npm install
```

### TypeScript errors on build
```bash
npm run build
# Check errors, fix in src/generators/centry-mock.ts
```

### SQL fails on import
- Ensure database has the latest migrations applied
- Check `centry-mock-data.sql` for any column mismatches
- Run `npm run mock:quick` first to test with small dataset

### Output directory permission error
```bash
# Windows PowerShell
npm run mock:quick -- -o $env:TEMP\centry-test
```

---

## License

MIT — Free to use, modify, and distribute.