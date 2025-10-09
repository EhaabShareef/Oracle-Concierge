# OPERA.BANK_CURRENCY

## Columns
- `CURRENCY_CODE` (VARCHAR2) **NOT NULL** – Currency used for the bank account
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `ACCOUNT_ID` (NUMBER) **NOT NULL** – Internal id
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `CURRENCY_COMMISSION_DEFAULT` (VARCHAR2) – Only one 'Y' value is permitted per resort / currency combination, used mainly by interface to figure out default bank for resort and currency combination

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.BANK_CURRENCY.ACCOUNT_ID **constraint** OPERA.BANK_ACCOUNT.ACCOUNT_ID (confidence 0.9)
- OPERA.BANK_CURRENCY.RESORT **constraint** OPERA.BANK_ACCOUNT.RESORT (confidence 0.9)