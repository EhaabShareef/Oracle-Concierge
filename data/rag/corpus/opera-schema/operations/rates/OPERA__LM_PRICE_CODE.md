# OPERA.LM_PRICE_CODE

## Columns
- `PRICE_CODE` (VARCHAR2) **NOT NULL** – Price Code.
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code.
- `PRICE_DESC` (VARCHAR2) **NOT NULL** – Price Description.
- `DEFAULT_YN` (VARCHAR2) **NOT NULL** – Indicates this is the Default Price Code when creating Price Records.
- `PRICE_SHORT_DESC` (VARCHAR2) – Price Code Short Description.
- `PRICE_LONG_DESC` (VARCHAR2) – Price Code Long Description.
- `COLOR` (VARCHAR2) – Color Code.
- `INACTIVE_DATE` (DATE) – The date this record was made inactive.
- `INSERT_DATE` (DATE) **NOT NULL** – The user that created the record.
- `INSERT_USER` (NUMBER) **NOT NULL** – The created date of the record.
- `ORDER_BY` (NUMBER) – The display sequence.
- `UPDATE_DATE` (DATE) **NOT NULL** – The modified date of the record.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.

## Synonyms
- opera (weight 4.789999999999991)