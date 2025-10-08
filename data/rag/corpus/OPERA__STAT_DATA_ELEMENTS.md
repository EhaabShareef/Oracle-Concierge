# OPERA.STAT_DATA_ELEMENTS

## Columns
- `ACTION_INSTANCE_ID` (NUMBER) **NOT NULL** – Action id from reservation action.
- `ACTION_TYPE` (VARCHAR2) **NOT NULL** – Action type.
- `SCOPE_FROM` (DATE) – From date of the element.
- `SCOPE_TO` (DATE) – To date of the element.
- `RA_DATA_ELEMENT_ID` (NUMBER) **NOT NULL** – Internal.
- `RESORT` (VARCHAR2) – Property this record belongs to.
- `RESV_NAME_ID` (NUMBER) – Internal Reservation ID.
- `BUSINESS_DATE` (DATE) – Business Date.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `OLD_VALUE` (VARCHAR2) – Old data element.
- `NEW_VALUE` (VARCHAR2) – New data element.
- `DATA_ELEMENT` (VARCHAR2) **NOT NULL** – Data element for that action type.
- `STATS_PROCESSED_YN` (VARCHAR2) – This indicates whether the record is processed by the statistics procedure or not.

## Synonyms
- opera (weight 4.789999999999991)