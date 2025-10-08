# OPERA.APP$_TRUSTEE

## Columns
- `APP_USER_ID` (NUMBER) **NOT NULL** – Application User ID
- `TRUSTEE_ID` (NUMBER) **NOT NULL** – Other Application User ID is Trustee
- `RESORT` (VARCHAR2) **NOT NULL** – Property
- `INSERT_DATE` (DATE)
- `INSERT_USER` (NUMBER)
- `UPDATE_DATE` (DATE)
- `UPDATE_USER` (NUMBER)
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `APP_TRUSTEE_ID` (NUMBER) **NOT NULL** – Primary Key from APP_TRUSTEE_SEQNO

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.APP$_TRUSTEE.APP_USER_ID **constraint** OPERA.APPLICATION$_USER.APP_USER_ID (confidence 0.9)
- OPERA.APP$_TRUSTEE_PERMISSION.APP_TRUSTEE_ID **constraint** OPERA.APP$_TRUSTEE.APP_TRUSTEE_ID (confidence 0.9)