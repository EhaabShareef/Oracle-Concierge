# OPERA.EXP_SOURCE_VIEW

## Columns
- `SOURCE_VIEW` (VARCHAR2) **NOT NULL** – Primary Id for Valid source view
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Description of  source View
- `FILE_GROUP_ID` (VARCHAR2) – File Group Id ,  a Foreign key to File Group
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created

## Synonyms
- opera (weight 4.789999999999991)