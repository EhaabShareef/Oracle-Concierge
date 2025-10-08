# OPERA.OVOS_REVENUE_POOLS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code
- `REVENUE_POOL` (VARCHAR2) **NOT NULL** – Revenue Pool Code
- `DESCRIPTION` (VARCHAR2) – Description of revenue pool
- `ACCOUNT_PREFIX` (VARCHAR2) **NOT NULL** – Prefix used to automatically create accounts for revenue pool
- `DISPLAY_SEQ` (NUMBER) – Display Sequence
- `INACTIVE_DATE` (DATE) – Date when revenue pool was inactived
- `INSERT_USER` (NUMBER) **NOT NULL** – User who created this record
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – User who updated this record
- `UPDATE_DATE` (DATE) **NOT NULL** – Date this record was updated

## Synonyms
- opera (weight 4.789999999999991)