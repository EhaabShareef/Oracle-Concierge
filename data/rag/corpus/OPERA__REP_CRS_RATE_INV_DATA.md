# OPERA.REP_CRS_RATE_INV_DATA

## Columns
- `OPERA_REQUEST_ID` (NUMBER) **NOT NULL** – Links to table EXTERNAL_REPORT_REQUESTS.
- `RECORD_TYPE` (VARCHAR2) **NOT NULL** – Possible values are: RATE or INVENTORY.
- `BEGIN_DATE` (DATE) – As returned by CRS.
- `END_DATE` (DATE) – As returned by CRS.
- `ROOM_TYPE` (VARCHAR2) – As returned by CRS.
- `RATE_CODE` (VARCHAR2) – As returned by CRS.
- `RATE_TYPE` (VARCHAR2) – As returned by CRS.
- `ROOMS_ALLOTTED` (NUMBER) – As returned by CRS.
- `ROOMS_SOLD` (NUMBER) – As returned by CRS.
- `ROOMS_AVAILABLE` (NUMBER) – As returned by CRS.
- `RATE1` (NUMBER) – As returned by CRS.
- `RATE2` (NUMBER) – As returned by CRS.
- `RATE3` (NUMBER) – As returned by CRS.
- `RATE4` (NUMBER) – As returned by CRS.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.REP_CRS_RATE_INV_DATA.OPERA_REQUEST_ID **constraint** OPERA.EXTERNAL_REPORT_REQUESTS.OPERA_REQUEST_ID (confidence 0.9)