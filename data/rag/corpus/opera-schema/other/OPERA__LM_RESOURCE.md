# OPERA.LM_RESOURCE

## Columns
- `RES_ID` (VARCHAR2) **NOT NULL** – Resource ID.
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code.
- `RES_DESC` (VARCHAR2) **NOT NULL** – Resource Description.
- `RES_TYPE` (VARCHAR2) **NOT NULL** – Resource Type.
- `ADDON_YN` (VARCHAR2) **NOT NULL**
- `SCHEDULE_BY_OUTLET_CODE` (VARCHAR2)
- `ORDER_BY` (NUMBER) – The display sequence.
- `INSERT_DATE` (DATE) **NOT NULL** – The user that created the record.
- `INSERT_USER` (NUMBER) **NOT NULL** – The created date of the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The modified date of the record.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `QTY` (NUMBER) **NOT NULL** – Quantity.
- `NAME_ID` (NUMBER)
- `RES_LONG_DESC` (VARCHAR2) – Resource Long Description.
- `INACTIVE_DATE` (DATE) – The date this record was made inactive.

## Synonyms
- opera (weight 4.789999999999991)