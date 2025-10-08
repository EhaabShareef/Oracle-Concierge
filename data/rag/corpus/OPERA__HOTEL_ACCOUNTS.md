# OPERA.HOTEL_ACCOUNTS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `ACCT_CODE` (VARCHAR2) **NOT NULL** – Hotel Account Code.
- `ACCT_DESC` (VARCHAR2) – Description
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.HOTEL_ACCOUNTS.RESORT **constraint** OPERA.RESORT.RESORT (confidence 0.9)