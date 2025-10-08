# OPERA.OWS_ADMIN_TOOL_LOGIN

## Columns
- `USERNAME` (VARCHAR2) **NOT NULL** – Username to be used to login
- `PASSWORD` (VARCHAR2) **NOT NULL** – Password to access the admin login
- `ACCESS_LEVEL` (VARCHAR2) – The level of access
- `INSERT_USER` (NUMBER) **NOT NULL** – User who inserted the record
- `INSERT_DATE` (DATE) **NOT NULL** – Date when the record is inserted
- `UPDATE_USER` (NUMBER) **NOT NULL** – Last updated user
- `UPDATE_DATE` (DATE) **NOT NULL** – Last updated date
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)