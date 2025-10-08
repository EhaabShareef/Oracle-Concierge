# OPERA.LM_RESOURCE_TYPE

## Columns
- `RES_TYPE` (VARCHAR2) **NOT NULL** – Resource Type.
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code.
- `RES_CATEGORY` (VARCHAR2) **NOT NULL** – Resource Category.
- `RES_TYPE_DESC` (VARCHAR2) **NOT NULL** – Resource Type Description.
- `INVENTORY_YN` (VARCHAR2) **NOT NULL** – Indicates if the Resources under this Type need to maintain inventory.
- `DEF_FORCE_ASSIGN_YN` (VARCHAR2) **NOT NULL**
- `INACTIVE_DATE` (DATE) – The date this record was made inactive.
- `ORDER_BY` (NUMBER) – The display sequence.
- `INSERT_DATE` (DATE) **NOT NULL** – The user that created the record.
- `INSERT_USER` (NUMBER) **NOT NULL** – The created date of the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The modified date of the record.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.

## Synonyms
- opera (weight 4.789999999999991)