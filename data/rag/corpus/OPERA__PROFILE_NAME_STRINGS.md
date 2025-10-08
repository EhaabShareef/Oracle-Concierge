# OPERA.PROFILE_NAME_STRINGS

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `NAME_TYPE` (VARCHAR2) **NOT NULL** – Profile type. [COMPANY,TRAVEL_AGENT, SOURCE]
- `NAME_STRING` (VARCHAR2) **NOT NULL** – Set of words that represent a profile name.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.

## Synonyms
- opera (weight 4.789999999999991)