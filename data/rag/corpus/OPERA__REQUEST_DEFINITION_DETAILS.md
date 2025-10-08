# OPERA.REQUEST_DEFINITION_DETAILS

## Columns
- `LANGUAGE` (VARCHAR2) **NOT NULL** – Language Code.
- `DEFAULT_YN` (VARCHAR2) – Identifies this record to be the default request detail.
- `SCRIPT_TEXT` (VARCHAR2) – Script Text in HTML format.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `SCRIPT` (CLOB) – Stores the script text for a profile request.
- `REQUEST_ID` (NUMBER) **NOT NULL** – Foreign key reference on request_definition.

## Synonyms
- opera (weight 4.789999999999991)