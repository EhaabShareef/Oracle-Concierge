# OPERA.BM_STATEMENTS

## Columns
- `STATEMENT_DATE` (DATE) **NOT NULL** – Date of the statement.
- `STATEMENT_ID` (NUMBER) **NOT NULL** – Unique ID (together with contract_id).
- `NAME_ID` (NUMBER) **NOT NULL** – Link to name table.
- `NOTE` (VARCHAR2)
- `EXPORTED_YN` (VARCHAR2)
- `INSERT_DATE` (DATE) **NOT NULL**
- `INSERT_USER` (NUMBER) **NOT NULL**
- `UPDATE_DATE` (DATE) **NOT NULL**
- `UPDATE_USER` (NUMBER) **NOT NULL**
- `BEGIN_DATE` (DATE) **NOT NULL** – Start of the statement period.
- `END_DATE` (DATE) **NOT NULL** – End of statement period.
- `CONTRACT_ID` (NUMBER) **NOT NULL** – Unique ID (together with statement_id).

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.BM_STATEMENTS.STATEMENT_ID **constraint** OPERA.BM_STATEMENT_PERIODS.STATEMENT_ID (confidence 0.9)
- OPERA.BM_STATEMENTS.NAME_ID **constraint** OPERA.BM_ACCOUNTS.NAME_ID (confidence 0.9)