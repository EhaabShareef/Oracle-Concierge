# OPERA.EXTERNAL_DATABASES

## Columns
- `DATABASE_ID` (VARCHAR2) **NOT NULL** – Links to DATABASES table.
- `AUTH_YN` (VARCHAR2) – Same column name as INT_OUTBOUND_CONFIG.
- `AUTH_ID` (VARCHAR2) – Same column name as INT_OUTBOUND_CONFIG.
- `AUTH_KEY` (VARCHAR2) – Same column name as INT_OUTBOUND_CONFIG.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `OUTBOUND_CODE` (VARCHAR2) – Outbound code to identify the target system.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP Chain Code.

## Synonyms
- opera (weight 4.789999999999991)