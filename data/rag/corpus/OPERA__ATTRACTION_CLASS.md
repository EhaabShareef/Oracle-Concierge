# OPERA.ATTRACTION_CLASS

## Columns
- `ATTRACTION_CLASS` (VARCHAR2) **NOT NULL** – The unique identifier for this attraction class. The primary key to this table.
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `ORDER_BY` (NUMBER) – The order with which the classes should be displayed.
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `DESCRIPTION` (VARCHAR2) – The description of the Attraction class.
- `ATTRACTION_ID` (NUMBER) – The id used by some 3rd party geo-mapping systems to identify a given attraction class.

## Synonyms
- opera (weight 4.789999999999991)