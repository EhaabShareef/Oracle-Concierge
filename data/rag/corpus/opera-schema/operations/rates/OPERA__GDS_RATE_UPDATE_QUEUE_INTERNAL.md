# OPERA.GDS_RATE_UPDATE_QUEUE_INTERNAL

> GDS Rate update queue for internal rate and room codes

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Resort to be updated
- `RATE_CODE` (VARCHAR2) **NOT NULL** – Internal rate code to survey
- `ROOM_CATEGORY` (VARCHAR2) **NOT NULL** – Internal room category to survey
- `BEGIN_DATE` (DATE) **NOT NULL** – Beginning date for the rate/room to survey
- `END_DATE` (DATE) **NOT NULL** – Ending date for the rate/room to survey
- `INSERT_DATE` (DATE) **NOT NULL**
- `INSERT_USER` (NUMBER) **NOT NULL**
- `ACTION_TYPE` (VARCHAR2) **NOT NULL** – action type for rate set ( D-delete, U-Update,N-New).

## Synonyms
- opera (weight 4.789999999999991)