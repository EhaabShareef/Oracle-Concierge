# OPERA.INVENTORYQUERY_TABLE

## Columns
- `KEYNUMBER` (NUMBER) **NOT NULL** – Internal id.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code of the property.
- `HOTEL_CODE` (VARCHAR2) – Property Code.
- `TIME_UNIT_TYPE` (VARCHAR2) – Unit of time. Presently set for 'DAY' only.
- `START_TIME` (DATE) – Begin Date.
- `NUMBER_OF_TIME_UNITS` (NUMBER) – Number of days.
- `ROOM_TYPE` (VARCHAR2) – Room type.
- `STATUS` (VARCHAR2) – Status of the query. Null , 'COMPLETE' or 'ERROR'.
- `PROCESSING_MSG` (VARCHAR2) – Description of the errors.
- `QUERY_TYPE` (VARCHAR2) – Type of query.

## Synonyms
- opera (weight 4.789999999999991)