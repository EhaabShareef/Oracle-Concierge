# OPERA.WORK_CATEGORIES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `CATEGORY_CODE` (VARCHAR2) **NOT NULL** – Work category code.
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Description of the work category.
- `PRINTER` (VARCHAR2) – Default Printer Associated with the WorkCategory

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EMP_WORK_CATEGORIES.RESORT **constraint** OPERA.WORK_CATEGORIES.RESORT (confidence 0.9)
- OPERA.EMP_WORK_CATEGORIES.WC_CODE **constraint** OPERA.WORK_CATEGORIES.CATEGORY_CODE (confidence 0.9)
- OPERA.WORK_ORDERS.RESORT **constraint** OPERA.WORK_CATEGORIES.RESORT (confidence 0.9)
- OPERA.WORK_ORDERS.CATEGORY_CODE **constraint** OPERA.WORK_CATEGORIES.CATEGORY_CODE (confidence 0.9)
- OPERA.TASKS.RESORT **constraint** OPERA.WORK_CATEGORIES.RESORT (confidence 0.9)
- OPERA.TASKS.CATEGORY_CODE **constraint** OPERA.WORK_CATEGORIES.CATEGORY_CODE (confidence 0.9)