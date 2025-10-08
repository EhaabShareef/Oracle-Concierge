# OPERA.OCRM_PROFILE_LINK

## Columns
- `OCRM_PROFILE_ID` (NUMBER) **NOT NULL** – Primary key for the record.
- `NAME_ID` (NUMBER) – Name id linked to name table.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `DEFAULT_YN` (VARCHAR2) – Default flag for the record. There will be only one default record per name id.

## Synonyms
- opera (weight 4.789999999999991)