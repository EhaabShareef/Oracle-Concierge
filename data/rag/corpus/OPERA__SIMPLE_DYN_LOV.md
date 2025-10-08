# OPERA.SIMPLE_DYN_LOV

## Columns
- `MODULE_TYPE` (VARCHAR2) **NOT NULL**
- `MODULE_NAME` (VARCHAR2) **NOT NULL**
- `OBJECT_NAME` (VARCHAR2) **NOT NULL**
- `COLUMN_NUMBERS` (NUMBER) **NOT NULL** – Number of columns in the LOV.
- `TITLE` (VARCHAR2) – LOV title.
- `COLUMN1` (VARCHAR2) – Column1 title.
- `COLUMN2` (VARCHAR2) – Column2 title.
- `COLUMN3` (VARCHAR2) – Column3 title.
- `ORDER_BY` (VARCHAR2) – Sorting sequence for the query.
- `MULTI_SELECT_YN` (VARCHAR2) **NOT NULL** – 'Y' if LOV is multi-select else single-select.
- `LOV_QUERY` (VARCHAR2) **NOT NULL** – SQL used to populate the LOV.

## Synonyms
- opera (weight 4.789999999999991)