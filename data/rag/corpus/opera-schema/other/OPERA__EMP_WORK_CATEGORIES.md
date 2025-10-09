# OPERA.EMP_WORK_CATEGORIES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `WC_CODE` (VARCHAR2) **NOT NULL** – WorkCategory Code From WorkCategories Table
- `EMP_ID` (NUMBER) **NOT NULL** – Name ID Internal ID to refer employee record

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EMP_WORK_CATEGORIES.RESORT **constraint** OPERA.WORK_CATEGORIES.RESORT (confidence 0.9)
- OPERA.EMP_WORK_CATEGORIES.WC_CODE **constraint** OPERA.WORK_CATEGORIES.CATEGORY_CODE (confidence 0.9)