# OPERA.RESORT_FISCAL_PAYMENT_METHODS

> This table will contain all the detail records for FLIP Fiscal Payment Methods stored by chain, resort and partner code.

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code where the Fiscal Operation was performed.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `PARTNER_CODE` (VARCHAR2) **NOT NULL** – Fiscal Partner Code.
- `PAYMENT_METHOD` (VARCHAR2) **NOT NULL** – Payment Method.
- `INSERT_DATE` (DATE) **NOT NULL** – Insert Date on which the record is inserted.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who performed the operation.
- `UPDATE_USER` (NUMBER) **NOT NULL** – Update User who performed the operation.
- `UPDATE_DATE` (DATE) **NOT NULL** – Update Date on which the record is updated.

## Synonyms
- opera (weight 4.789999999999991)