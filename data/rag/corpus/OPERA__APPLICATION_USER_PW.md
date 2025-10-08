# OPERA.APPLICATION_USER_PW

## Columns
- `APP_USER_ID` (NUMBER) **NOT NULL** – Application User ID references APPLICATION$_USER table.
- `PASSWORD` (VARCHAR2) **NOT NULL** – Encrypted Password.
- `TERMINAL` (VARCHAR2) – Terminal ID.
- `INSERT_USER` (NUMBER) – User that creates the record.
- `INSERT_DATE` (DATE) – Date this record was created.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.APPLICATION_USER_PW.APP_USER_ID **constraint** OPERA.APPLICATION$_USER.APP_USER_ID (confidence 0.9)