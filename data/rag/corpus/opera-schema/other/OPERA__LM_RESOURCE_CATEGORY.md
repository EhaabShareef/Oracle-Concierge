# OPERA.LM_RESOURCE_CATEGORY

## Columns
- `RES_CATEGORY` (VARCHAR2) **NOT NULL** – Resource Category.
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code.
- `RES_CAT_DESC` (VARCHAR2) **NOT NULL** – Resource Category Description.
- `CAT_ROLE` (VARCHAR2) – Resource Category Role. Eg. HUMAN, SPACE, OBJECT.
- `INACTIVE_DATE` (DATE) – The date this record was made inactive.
- `INSERT_DATE` (DATE) **NOT NULL** – The user that created the record.
- `INSERT_USER` (NUMBER) **NOT NULL** – The created date of the record.
- `ORDER_BY` (NUMBER) – The display sequence.
- `UPDATE_DATE` (DATE) **NOT NULL** – The modified date of the record.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.

## Synonyms
- opera (weight 4.789999999999991)