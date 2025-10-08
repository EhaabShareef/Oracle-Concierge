# OPERA.NAME_COMMISSION

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `COMMISSION_CODE` (VARCHAR2) – Code for the commission for Travel Agent
- `ACCOUNT_ID` (NUMBER) – Id for the Account refers to Table Bank_account
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `LAPTOP_CHANGE` (NUMBER) – Laptop change indicator
- `NAME_ID` (NUMBER) **NOT NULL** – Foreign key Id reference to Name table

## Synonyms
- opera (weight 4.789999999999991)