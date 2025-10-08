# OPERA.RATE_CATEGORY_TEMPLATE

## Columns
- `RATE_CLASS` (VARCHAR2) **NOT NULL** – The rate class that owns this rate category.
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – A description of this rate category.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `BEGIN_DATE` (DATE) **NOT NULL** – The date this record becomes valid for use in the system. User enterable.
- `END_DATE` (DATE) – The date this record becomes invalid for use in the system. User enterable.
- `DISPLAY_DEFAULT_YN` (VARCHAR2) – Display the rate category Y/N
- `DISPLAY_SET` (VARCHAR2) – Display the rate set
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `SELL_SEQUENCE` (NUMBER) – Display sequence
- `RATE_TIER` (VARCHAR2) – Not used
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `EXPORT_BUCKET_CODE` (VARCHAR2) – Revenue Bucket Code
- `RATE_CATEGORY` (VARCHAR2) **NOT NULL** – The primary key for this table.

## Synonyms
- opera (weight 4.789999999999991)