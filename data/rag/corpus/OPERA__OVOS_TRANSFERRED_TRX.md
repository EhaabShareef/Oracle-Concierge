# OPERA.OVOS_TRANSFERRED_TRX

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `TRX_NO` (NUMBER) **NOT NULL** – Internal Transection record ID.
- `TRANSFER_COUNT` (NUMBER) **NOT NULL** – Indicates how many time transaction was transferred so far.
- `ACCOUNT_CODE` (NUMBER) **NOT NULL** – Internal Acount ID.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who created this record.
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was created.

## Synonyms
- opera (weight 4.789999999999991)