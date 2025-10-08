# OPERA.YIELD_MARKET_TYPE

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `YM_CODE` (VARCHAR2) **NOT NULL** – Yield Market Code.
- `YM_DESC` (VARCHAR2) – Description for the yield market code.
- `YM_ALTERNATIVE` (VARCHAR2) – If the yield market code does not return a result, this alternative yield market code is used instead.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `DEFAULT_YN` (VARCHAR2) – Indicates the default yield market type.

## Synonyms
- opera (weight 4.789999999999991)