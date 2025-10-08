# OPERA.COUNTRY_STATES

## Columns
- `STATE_ID` (NUMBER) **NOT NULL** – Unique identifier.
- `COUNTRY_CODE` (VARCHAR2) **NOT NULL** – Country this state belongs to.
- `STATE_CODE` (VARCHAR2) **NOT NULL** – Unique state code within the country.
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Description of the state.
- `ORDER_BY` (NUMBER) – Display Sequence.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)