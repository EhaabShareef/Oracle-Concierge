# OPERA.OPERA_WEB_LINKS

## Columns
- `SHORT_NAME` (VARCHAR2) **NOT NULL** – A short name for the web address.
- `URL` (VARCHAR2) **NOT NULL** – URL.
- `DESCRIPTION` (VARCHAR2) – Description about the web address.
- `ORDER_BY` (NUMBER) – Order by value.
- `INACTIVE_DATE` (DATE) – Date of inactivation.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to. _GLOBAL means all properties within the chain.
- `USED_IN_APP` (VARCHAR2) – Used in Application like PMS, ORS, SC etc.
- `SCREENS` (VARCHAR2) – Screens/items where the URL will be available from.

## Synonyms
- opera (weight 4.789999999999991)