# OPERA.BM_STATEMENT_PERIODS

## Columns
- `STATEMENT_ID` (NUMBER) **NOT NULL** – Unique ID.
- `STATEMENT_DATE` (DATE) **NOT NULL** – Date of statement.
- `BEGIN_DATE` (DATE) **NOT NULL** – Begin date of statement period.
- `END_DATE` (DATE) **NOT NULL** – End date of statement period.
- `EXPORTED_YN` (VARCHAR2) – Has it been exported?
- `NOTE` (VARCHAR2) – Note.
- `INSERT_DATE` (DATE) **NOT NULL** – Insert date.
- `INSERT_USER` (NUMBER) **NOT NULL** – Insert user.
- `UPDATE_DATE` (DATE) **NOT NULL** – Update date.
- `UPDATE_USER` (NUMBER) **NOT NULL** – Update user.
- `FREEZE_DATE` (DATE) – The date the statement_period was "frozen", not open for changes.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.BM_STATEMENTS.STATEMENT_ID **constraint** OPERA.BM_STATEMENT_PERIODS.STATEMENT_ID (confidence 0.9)