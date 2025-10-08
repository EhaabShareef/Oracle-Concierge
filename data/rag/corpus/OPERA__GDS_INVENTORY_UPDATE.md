# OPERA.GDS_INVENTORY_UPDATE

> Table is a temporary table which holds data for the intitial upload and resync, once data is processed records are deleted .

## Columns
- `RESTATUS_ID` (NUMBER) **NOT NULL** – Internal unique id.
- `GDS_HOST` (VARCHAR2) **NOT NULL** – Channel.
- `RESORT` (VARCHAR2) **NOT NULL** – Resort.
- `GDS_ROOM_CATEGORY` (VARCHAR2) – Channel room category.
- `BEGIN_DATE` (DATE) – Begin date.
- `END_DATE` (DATE) – End date.
- `RESTATUS_TYPE` (VARCHAR2) **NOT NULL** – Restatus type can be I OR R(I-INITIALUPLOAD,R-RESYNC)

## Synonyms
- opera (weight 4.789999999999991)