# OPERA.BM_ACCOUNTS

## Columns
- `ACCOUNT_CODE` (VARCHAR2) **NOT NULL** – Unique ID.
- `ACCOUNT_TYPE` (VARCHAR2) – Property, Chain, Dealer.
- `NAME_ID` (NUMBER) **NOT NULL** – Link to name table ('BA' profile type).
- `NOTE` (VARCHAR2)
- `EXPORT_FORMAT` (VARCHAR2) – Default export format.
- `CHAIN_CODE` (VARCHAR2)
- `CURRENCY` (VARCHAR2) – Default currency for statements.
- `INACTIVE_DATE` (DATE)
- `INSERT_DATE` (DATE) **NOT NULL**
- `INSERT_USER` (NUMBER) **NOT NULL**
- `UPDATE_DATE` (DATE) **NOT NULL**
- `UPDATE_USER` (NUMBER) **NOT NULL**
- `TEMPLATE_ACCOUNT` (VARCHAR2) – Account code of the template account.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.BM_RESORTS.NAME_ID **constraint** OPERA.BM_ACCOUNTS.NAME_ID (confidence 0.9)
- OPERA.BM_CONTRACTS.NAME_ID **constraint** OPERA.BM_ACCOUNTS.NAME_ID (confidence 0.9)
- OPERA.BM_STATEMENTS.NAME_ID **constraint** OPERA.BM_ACCOUNTS.NAME_ID (confidence 0.9)
- OPERA.BM_RESERVATIONS.NAME_ID **constraint** OPERA.BM_ACCOUNTS.NAME_ID (confidence 0.9)
- OPERA.BM_ACCOUNTS.NAME_ID **constraint** OPERA.NAME.NAME_ID (confidence 0.9)