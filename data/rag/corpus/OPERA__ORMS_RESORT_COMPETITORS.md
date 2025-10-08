# OPERA.ORMS_RESORT_COMPETITORS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property code.
- `COMPETITOR_RESORT` (VARCHAR2) **NOT NULL** – User defined competitor property code.
- `COMPETITOR_RESORT_NAME` (VARCHAR2) **NOT NULL** – User defined competitor property name.
- `RST_RESORT` (VARCHAR2) – Rate Shopper tool issued ID for the competitor resort.
- `ORDER_SEQ` (NUMBER) – Market position of the competitor (Highest to lowest).
- `OPERA_RESORT` (VARCHAR2) – Opera property code if property already exists in Opera Database.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `SHOPPER_CODE` (VARCHAR2) **NOT NULL** – Shopper Code.

## Synonyms
- opera (weight 4.789999999999991)