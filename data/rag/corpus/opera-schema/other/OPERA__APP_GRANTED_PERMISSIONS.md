# OPERA.APP_GRANTED_PERMISSIONS

## Columns
- `COMMENTS` (VARCHAR2) – Not Used.
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `APP_USER_ID` (NUMBER) **NOT NULL** – Stores  User ID and Group Id. This field used with Application User table.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `PERMISSION` (VARCHAR2) **NOT NULL** – Granted  permission name. This field used with Application Permission table.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.APP_GRANTED_PERMISSIONS.APP_USER_ID **constraint** OPERA.APPLICATION$_USER.APP_USER_ID (confidence 0.9)
- OPERA.APP_GRANTED_PERMISSIONS.PERMISSION **constraint** OPERA.APP_PERMISSIONS.PERMISSION (confidence 0.9)
- OPERA.APP_GRANTED_PERMISSIONS.RESORT **constraint** OPERA.RESORT.RESORT (confidence 0.9)