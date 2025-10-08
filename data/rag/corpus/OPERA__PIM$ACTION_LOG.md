# OPERA.PIM$ACTION_LOG

## Columns
- `ACTION_ID` (NUMBER) **NOT NULL** – Unique Sequence Number.
- `ACTION_DESC` (VARCHAR2) **NOT NULL** – Description
- `RESORT` (VARCHAR2) **NOT NULL** – Property that started this synchronization.
- `MACHINE` (VARCHAR2) **NOT NULL** – Machine name where the action was performed.
- `TERMINAL` (VARCHAR2) **NOT NULL** – Terminal in which the action is performed.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.

## Synonyms
- opera (weight 4.789999999999991)