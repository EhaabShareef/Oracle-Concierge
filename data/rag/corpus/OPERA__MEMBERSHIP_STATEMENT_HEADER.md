# OPERA.MEMBERSHIP_STATEMENT_HEADER

## Columns
- `STATEMENT_BATCH_ID` (NUMBER) **NOT NULL** – System generated id.
- `STATEMENT_DATE` (DATE) **NOT NULL** – Date on which statement was run.
- `END_DATE` (DATE) **NOT NULL** – Credit Date up to which transactions are included.
- `MEMBERSHIP_TYPE` (VARCHAR2) **NOT NULL** – Membership type for which statement is run.
- `STATUS` (VARCHAR2) **NOT NULL** – Statement Status.New/ Complete/ Printed/ Error.
- `PRINT_IF_NULL` (VARCHAR2) **NOT NULL** – Print if no records are present (Y/N).
- `INCLUDE_IF_NULL` (VARCHAR2) **NOT NULL** – Include in statement if no records are present(Y/N).
- `UPDATE_DATE` (DATE) **NOT NULL** – Date on which statement is updated.
- `UPDATE_USER` (NUMBER) **NOT NULL** – UID
- `AW_POINTS_BELOW` (NUMBER) – Filter out members who do not have award points below a this level.
- `MEMBERSHIP_LEVEL` (VARCHAR2) – Membership Level for which statement is run.
- `NO_OF_TRX_INCLUDED` (NUMBER) – Number of transactions and awards included in the batch.
- `ERROR_LOG` (VARCHAR2) – Error Generated in any while running the statement.
- `STATEMENT_NOTES` (VARCHAR2) – User Notes  if any. These will be printed on the statement.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `INSERT_DATE` (DATE) **NOT NULL** – Date on which statement is run.
- `INSERT_USER` (NUMBER) **NOT NULL** – UID
- `LOCK_STATEMENT` (VARCHAR2) **NOT NULL** – Locks the statement so no further changes are done.
- `AW_POINTS_ABOVE` (NUMBER) – Filter out members who do not have award points above a this level.
- `NO_OF_MEMBERS_INCLUDED` (NUMBER) – Calculated field showing how many members were included in the statement.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MEMBERSHIP_STATEMENT_DETAILS.STATEMENT_BATCH_ID **constraint** OPERA.MEMBERSHIP_STATEMENT_HEADER.STATEMENT_BATCH_ID (confidence 0.9)