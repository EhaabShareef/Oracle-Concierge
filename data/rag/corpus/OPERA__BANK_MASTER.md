# OPERA.BANK_MASTER

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `BANK_CODE` (VARCHAR2) **NOT NULL** – Code for the bank account
- `BRANCH_CODE` (VARCHAR2) **NOT NULL** – Code for the bank accounts branch
- `BANK_NAME` (VARCHAR2) – Bank name
- `INSERT_USER` (NUMBER) – The user that created the record
- `INSERT_DATE` (DATE) – The date the record was created
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive

## Synonyms
- opera (weight 4.789999999999991)