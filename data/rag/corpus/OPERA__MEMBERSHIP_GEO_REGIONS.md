# OPERA.MEMBERSHIP_GEO_REGIONS

## Columns
- `REGION_CODE` (VARCHAR2) **NOT NULL** – Code to identify the region.
- `REGION_DESC` (VARCHAR2) – Description of the region.
- `ORDER_BY` (NUMBER) – Display sequence for LOV.
- `INACTIVE_DATE` (DATE) – The date this record was marked as inactive.
- `INSERT_DATE` (DATE) **NOT NULL** – The date this record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created this record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date this record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified this record.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP Chain code.

## Synonyms
- opera (weight 4.789999999999991)