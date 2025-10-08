# OPERA.FOLIO_TAX_FOR_INV_GRAND_TOTALS

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `FOLIO_TAX_SEQ_NO` (NUMBER) **NOT NULL** – SEQ No of an invoice from folio tax. Can be multiple for each FOLIO_INV_GRAND_TOTALS_DTL.
- `GUID` (RAW) – Unique Row Identifier.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INV_GRAND_TOTALS_DTL_ID` (NUMBER) **NOT NULL** – Grand Totals Detail ID from FOLIO_INV_GRAND_TOTALS_DTL.

## Synonyms
- opera (weight 4.789999999999991)