# OPERA.E_VOUCHER_TRX_CODES

## Columns
- `VOUCHER_ID` (NUMBER) **NOT NULL** – Unique ID to identify the voucher.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `TRX_CODE` (VARCHAR2) **NOT NULL** – Transaction codes accociated with this Voucher for Combo and non-combo.
- `COMBO_TRX_CODE_YN` (VARCHAR2) – Indicates if the transaction code is a Combo Transaction code for this Voucher.
- `INSERT_DATE` (DATE) **NOT NULL** – The date this record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `ORDER_BY` (NUMBER) – Transaction codes that are part of the voucher can be sorted using this column. This info will be used while processing the voucher.

## Synonyms
- opera (weight 4.789999999999991)