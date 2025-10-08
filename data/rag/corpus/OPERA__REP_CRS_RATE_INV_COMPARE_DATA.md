# OPERA.REP_CRS_RATE_INV_COMPARE_DATA

## Columns
- `OPERA_REQUEST_ID` (NUMBER) **NOT NULL** – Links to table EXTERNAL_REPORT_REQUESTS.
- `DATA_SOURCE` (VARCHAR2) **NOT NULL** – Possible values are: OPERA or EXTERNAL.
- `RECORD_TYPE` (VARCHAR2) **NOT NULL** – Possible values are: RESTRICTION, RATE, INVENTORY.
- `BLOCKED` (NUMBER) – The number of rooms allocated to Business Blocks.
- `SOLD` (NUMBER) – No. of rooms sold for this day / room type.
- `CTA_YN` (VARCHAR2) – Indicates if a Closed To Arrival restriction exists for the day / room type / rate code.
- `MIN_LOS` (NUMBER) – Minimum Length Of Stay required for the day / room type / rate code.
- `SELL_LIMIT` (NUMBER) – No. of physical rooms configured at the house level.
- `SELL_MIN_LOS` (NUMBER)
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `AUTH` (NUMBER) – Number of physical rooms on the Room Type Level and Room Types on the Rate Plan level.
- `CONSIDERED_DATE` (DATE) – Business Date that the data corresponds to.
- `ROOM_TYPE` (VARCHAR2) – Room Type Label.
- `CLOSED_YN` (VARCHAR2) – Indicates if the Rate Code / Room Type  is closed for stay on this day.
- `RATE_CODE` (VARCHAR2) – Rate Plan Code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.REP_CRS_RATE_INV_COMPARE_DATA.OPERA_REQUEST_ID **constraint** OPERA.EXTERNAL_REPORT_REQUESTS.OPERA_REQUEST_ID (confidence 0.9)