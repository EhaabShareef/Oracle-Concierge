# OPERA.ASSIGNMENT_REASONS_TEMPLATE

## Columns
- `ASSIGN_REASON` (VARCHAR2) **NOT NULL** – Housekeeping Assignment Reason.
- `ASSIGN_DESC` (VARCHAR2) – Housekeeping Assignment  Description.
- `ASSIGN_TYPE` (VARCHAR2) **NOT NULL** – Indicates Type of Assignment
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `ORDER_BY` (NUMBER) – Display Sequence.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `COMMENTS` (VARCHAR2) – Free text column.

## Synonyms
- opera (weight 4.789999999999991)