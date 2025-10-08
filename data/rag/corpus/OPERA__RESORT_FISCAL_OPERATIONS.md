# OPERA.RESORT_FISCAL_OPERATIONS

> This table will contain all the detail records for FLIP Fiscal Operations stored by chain, resort and partner.

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code where the Fiscal Operation was performed.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `OPERATION_CODE` (VARCHAR2) **NOT NULL** – Fiscal Operation Code.
- `PARTNER_CODE` (VARCHAR2) **NOT NULL** – Fiscal Partner Code.
- `INSERT_DATE` (DATE) **NOT NULL** – Insert Date on which the record is inserted.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who performed the operation.
- `CAN_DELETE_YN` (VARCHAR2) – Can this record be deleted?
- `UPDATE_USER` (NUMBER) **NOT NULL** – Update User who performed the operation.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `UPDATE_DATE` (DATE) **NOT NULL** – Update Date on which the record is updated.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESORT_FISCAL_OPERATIONS.OPERATION_CODE **constraint** OPERA.FISCAL_OPERATIONS.OPERATION_CODE (confidence 0.9)
- OPERA.RESORT_FISCAL_OPERATIONS.PARTNER_CODE **constraint** OPERA.FISCAL_PARTNERS.PARTNER_CODE (confidence 0.9)