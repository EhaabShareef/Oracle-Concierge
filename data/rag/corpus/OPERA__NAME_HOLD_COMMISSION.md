# OPERA.NAME_HOLD_COMMISSION

## Columns
- `NAME_ID` (NUMBER) **NOT NULL** – PK, links to NAME Table.
- `HOLD_CODE` (VARCHAR2) **NOT NULL** – Commission hold code.
- `HOLD_DESC` (VARCHAR2) – Commission hold code description.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `INSERT_DATE` (DATE) – The date the record was created.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)