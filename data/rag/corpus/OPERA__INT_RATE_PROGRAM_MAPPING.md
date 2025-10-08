# OPERA.INT_RATE_PROGRAM_MAPPING

## Columns
- `INTERFACE_ID` (VARCHAR2) **NOT NULL** – Interface.
- `RESORT` (VARCHAR2) **NOT NULL** – Resort.
- `RATE_CODE_PREFIX` (VARCHAR2) **NOT NULL** – MARSHA rate code prefix.
- `DESCRIPTION` (VARCHAR2) – The rate description.
- `MARKET_CODE` (VARCHAR2) – The market code for this rate.
- `TRX_CODE` (VARCHAR2) – The transaction code for this rate.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.

## Synonyms
- opera (weight 4.789999999999991)