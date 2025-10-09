# OPERA.MEMBERSHIP_GEO_REGION_CODES

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP Chain code.
- `REGION_CODE` (VARCHAR2) **NOT NULL** – Code to identify the region.
- `COUNTRY_CODE` (VARCHAR2) **NOT NULL** – Country code for the region.
- `STATE_CODE` (VARCHAR2) – State code for the region.
- `INACTIVE_DATE` (DATE) – The date this record was marked as inactive.
- `INSERT_DATE` (DATE) **NOT NULL** – The date this record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created this record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date this record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified this record.

## Synonyms
- opera (weight 4.789999999999991)