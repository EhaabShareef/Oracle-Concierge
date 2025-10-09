# OPERA.MAINTANENCE_CODES_TEMPLATE

## Columns
- `MAINTENANCE_CODE` (VARCHAR2) **NOT NULL** – Code for the maintenance reason
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Description of the maintenance reason
- `DISPLAY_SEQ` (NUMBER) – Display sequence
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `INACTIVE_DATE` (VARCHAR2) – The date the record was marked as inactive
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)