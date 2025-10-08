# OPERA.INT_RES_RATE_GC

> BWI guarantee class and cancel policy details.

## Columns
- `RATE_GC_SEQ` (NCHAR) **NOT NULL** – Unique Id.
- `RESORT` (VARCHAR2) **NOT NULL** – Property name.
- `RATE_CODE` (VARCHAR2) – Rate code.
- `BLOCK_CODE` (VARCHAR2) – Block code.
- `GUARANTEE_CLASS` (VARCHAR2) **NOT NULL** – Guarantee class.
- `CANCEL_POLICY` (VARCHAR2) **NOT NULL** – Cancel policy.
- `BEGIN_DATE` (DATE) **NOT NULL** – Begin date.
- `END_DATE` (DATE) **NOT NULL** – End date.
- `INSERT_USER` (NCHAR) **NOT NULL** – User inserted the record.
- `INSERT_DATE` (DATE) **NOT NULL** – Date the record was inserted.
- `UPDATE_USER` (NCHAR) **NOT NULL** – User updated the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date the record was updated.

## Synonyms
- opera (weight 4.789999999999991)