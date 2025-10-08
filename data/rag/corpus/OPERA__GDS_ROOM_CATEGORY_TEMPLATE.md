# OPERA.GDS_ROOM_CATEGORY_TEMPLATE

> GDS Room Category Template table which will be used to store GDS room categories for channels

## Columns
- `GDS_HOST` (VARCHAR2) **NOT NULL** – Valid GDS host
- `GDS_ROOM_CATEGORY` (VARCHAR2) **NOT NULL** – Valid GDS room category
- `DESCRIPTION` (VARCHAR2) – Description of the GDS room category
- `INACTIVE_DATE` (DATE) – Indicates whether the record is active or not
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `ROTATION_GROUP` (VARCHAR2) – Indicates the Rotation Group this GDS room category is mapped to.

## Synonyms
- opera (weight 4.789999999999991)