# OPERA.BM_CONTRACTS

## Columns
- `NAME_ID` (NUMBER) **NOT NULL** – Name_id from name table.
- `CONTRACT_ID` (NUMBER) **NOT NULL** – Unique ID (internal contract ID).
- `BEGIN_DATE` (DATE) **NOT NULL** – Begin date of contract.
- `END_DATE` (DATE) **NOT NULL** – End date of contract.
- `NOTE` (VARCHAR2)
- `INSERT_DATE` (DATE) **NOT NULL**
- `INSERT_USER` (NUMBER) **NOT NULL**
- `UPDATE_DATE` (DATE) **NOT NULL**
- `UPDATE_USER` (NUMBER) **NOT NULL**
- `CONTRACT_NO` (VARCHAR2) – Contract Number (used for customers).

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.BM_CONTRACT_ELEMENTS.CONTRACT_ID **constraint** OPERA.BM_CONTRACTS.CONTRACT_ID (confidence 0.9)
- OPERA.BM_CONTRACTS.NAME_ID **constraint** OPERA.BM_ACCOUNTS.NAME_ID (confidence 0.9)