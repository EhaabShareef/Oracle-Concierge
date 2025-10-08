# OPERA.OVOS_DED_CODE_TEMPLATE

## Columns
- `DEDUCT_CODE` (VARCHAR2) **NOT NULL** – Deduction Code.
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Description of Deduction Code.
- `ORDER_BY` (NUMBER) – Display Order.
- `INACTIVE_DATE` (DATE) – Date when the deduction code became inactive.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who created this record.
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User who updated this record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date this record was updated.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)