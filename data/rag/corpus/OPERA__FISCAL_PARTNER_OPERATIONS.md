# OPERA.FISCAL_PARTNER_OPERATIONS

> This table will contain all the Fiscal Partner Operation codes by partner code.

## Columns
- `OPERATION_CODE` (VARCHAR2) **NOT NULL** – Fiscal Operation Code.
- `PARTNER_CODE` (VARCHAR2) **NOT NULL** – Fiscal Partner Code.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who performed the operation.
- `UPDATE_USER` (NUMBER) **NOT NULL** – Update User who performed the operation.
- `UPDATE_DATE` (DATE) **NOT NULL** – Update date on which the record is updated.
- `INSERT_DATE` (DATE) **NOT NULL** – Insert Date on which the record is inserted.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.FISCAL_PARTNER_OPERATIONS.OPERATION_CODE **constraint** OPERA.FISCAL_OPERATIONS.OPERATION_CODE (confidence 0.9)
- OPERA.FISCAL_PARTNER_OPERATIONS.PARTNER_CODE **constraint** OPERA.FISCAL_PARTNERS.PARTNER_CODE (confidence 0.9)