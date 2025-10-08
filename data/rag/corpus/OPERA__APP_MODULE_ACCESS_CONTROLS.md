# OPERA.APP_MODULE_ACCESS_CONTROLS

## Columns
- `MODULE_ID` (NUMBER) **NOT NULL** – Report group ID to which the user group is linked.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this records belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `APP_USER_ID` (NUMBER) **NOT NULL** – User group ID linked to report group.

## Synonyms
- opera (weight 4.789999999999991)