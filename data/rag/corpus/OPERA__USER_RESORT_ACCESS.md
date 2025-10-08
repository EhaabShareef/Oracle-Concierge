# OPERA.USER_RESORT_ACCESS

## Columns
- `APP_USER_ID` (NUMBER) **NOT NULL** – Link column to user table.
- `RESORT` (VARCHAR2) **NOT NULL** – Link to resort table.
- `INSERT_DATE` (DATE) – Date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `APP_USER_ID_ORIGIN` (NUMBER) – This column is null when the property is assigned directly to a user or the User Group ID which indirectly grants user access to the property.

## Synonyms
- opera (weight 4.789999999999991)