# OPERA.ORS_FLOW

## Columns
- `CRO_CODE` (VARCHAR2) **NOT NULL** – Internal CRO code
- `SCREEN` (VARCHAR2) **NOT NULL** – Form name
- `DISPLAY_YN` (VARCHAR2) – Display the form Y/N
- `SEQUENCE` (NUMBER) **NOT NULL** – Display sequence order
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `CONFIG_MODE` (VARCHAR2) **NOT NULL** – Configuration mode (star, etc..)
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)