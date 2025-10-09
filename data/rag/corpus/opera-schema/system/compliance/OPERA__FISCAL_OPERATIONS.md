# OPERA.FISCAL_OPERATIONS

> This table will contain all the Fiscal Operations available for use with FLIP.

## Columns
- `OPERATION_CODE` (VARCHAR2) **NOT NULL** – Fiscal Operation Code.
- `OPERATION_TYPE` (VARCHAR2) – Fiscal Operation Type. Example column values END_OF_DAY, CONFIG, CHECK_IN, CHECK_OUT, NULL.
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Description for this Fiscal Operation Code.
- `INSERT_DATE` (DATE) **NOT NULL** – Insert Date on which the record is inserted.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who performed the operation.
- `UPDATE_DATE` (DATE) **NOT NULL** – Update date on which the record is updated.
- `UPDATE_USER` (NUMBER) **NOT NULL** – Update User who performed the operation.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.FISCAL_PARTNER_OPERATIONS.OPERATION_CODE **constraint** OPERA.FISCAL_OPERATIONS.OPERATION_CODE (confidence 0.9)
- OPERA.RESORT_FISCAL_OPERATIONS.OPERATION_CODE **constraint** OPERA.FISCAL_OPERATIONS.OPERATION_CODE (confidence 0.9)