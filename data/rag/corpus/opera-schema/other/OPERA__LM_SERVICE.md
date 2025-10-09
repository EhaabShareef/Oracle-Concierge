# OPERA.LM_SERVICE

## Columns
- `SERVICE_ID` (NUMBER) **NOT NULL** – Service ID.
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code.
- `ARTICLE_CODE` (VARCHAR2) **NOT NULL** – Article Code.
- `TRX_CODE` (VARCHAR2) **NOT NULL** – Financial Trasaction Code.
- `ACT_CODE` (VARCHAR2) – Activity Code.
- `RES_ID` (VARCHAR2) – Resource ID.
- `ORDER_BY` (NUMBER) – The display sequence.
- `INACTIVE_DATE` (DATE) – The date this record was made inactive.
- `INSERT_DATE` (DATE) **NOT NULL** – The user that created the record.
- `INSERT_USER` (NUMBER) **NOT NULL** – The created date of the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The modified date of the record.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.

## Synonyms
- opera (weight 4.789999999999991)