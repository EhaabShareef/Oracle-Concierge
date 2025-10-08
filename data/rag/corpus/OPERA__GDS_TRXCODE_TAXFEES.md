# OPERA.GDS_TRXCODE_TAXFEES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `TRX_CODE` (VARCHAR2) **NOT NULL** – The User-Defined Code for the Transaction to which this record applies.
- `GDS_TAXFEE_CODE` (VARCHAR2) **NOT NULL** – GDS Tax/Fee Code
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `CHARGE_TYPE` (VARCHAR2) – Indicates whether a charge is tax or service fee.

## Synonyms
- opera (weight 4.789999999999991)