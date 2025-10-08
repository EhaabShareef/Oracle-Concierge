# OPERA.GDS_RATE_CODE

## Columns
- `RATE_CODE` (VARCHAR2) **NOT NULL**
- `GDS_HOST` (VARCHAR2) **NOT NULL** – Valid GDS host
- `GDS_RATE_CODE` (VARCHAR2) **NOT NULL** – Rate code for the GDS host
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `GDS_RATE_CATEGORY` (VARCHAR2) – Rate category for the GDS rate code
- `GDS_RATE_LEVEL` (VARCHAR2) – Rate level for the GDS rate code
- `NEG_RATE_CODE` (VARCHAR2) – Negotiated rate code
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)