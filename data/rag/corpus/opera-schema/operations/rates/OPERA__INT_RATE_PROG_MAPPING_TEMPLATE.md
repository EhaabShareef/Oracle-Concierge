# OPERA.INT_RATE_PROG_MAPPING_TEMPLATE

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code.
- `INTERFACE_ID` (VARCHAR2) **NOT NULL** – Interface ID.
- `RATE_CODE_PREFIX` (VARCHAR2) **NOT NULL** – MARSHA rate code prefix.
- `DESCRIPTION` (VARCHAR2) – Rate Description.
- `MARKET_CODE` (VARCHAR2) – The market code for this rate.
- `TRX_CODE` (VARCHAR2) – The transaction code for this rate.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created this record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.

## Synonyms
- opera (weight 4.789999999999991)