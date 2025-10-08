# OPERA.GDS_CONV_RATE_ROOMS

## Columns
- `GDS_HOST` (VARCHAR2) **NOT NULL** – Channel Code
- `RESORT` (VARCHAR2) **NOT NULL** – Resort
- `RATE_CODE` (VARCHAR2) **NOT NULL** – Rate Code
- `ROOM_CATEGORY` (VARCHAR2) **NOT NULL** – Room Category
- `LAST_RATE_UPDATE_DATE` (DATE) – date of last rate update completed
- `END_DATE` (DATE) **NOT NULL** – End Date
- `UPDATE_DATE` (DATE) **NOT NULL** – Update Date
- `UPDATE_USER` (NUMBER) **NOT NULL** – Update User
- `INSERT_DATE` (DATE) **NOT NULL** – Insert Date
- `INSERT_USER` (NUMBER) **NOT NULL** – Insert User
- `SHADOW_BEGIN_DATE` (DATE) – Shadow Begin Date, not used
- `SHADOW` (VARCHAR2) – Shadow,not used
- `GDS_ROOM_ORDER` (NUMBER) – Gds Room Order
- `ACTIVATE_YN` (VARCHAR2) – Is this row active or not
- `AVAILABILITY_UPDATE_YN` (VARCHAR2)
- `RATE_ROOM_GDS_YN` (VARCHAR2) – Rate room needs to send for update or not
- `PUBLIC_YN` (VARCHAR2) **NOT NULL** – an internal Flag indicates rate needs to display in general availability or not.
- `BBAR_YN` (VARCHAR2) – rate code is bbar or not.
- `DISPLAY_REGIONAL_YN` (VARCHAR2)
- `BEGIN_DATE` (DATE) **NOT NULL** – Begin Date
- `RATE_UPDATE_STATUS` (VARCHAR2) – status of last rate update completed
- `GDS_RATE_CODE` (VARCHAR2) **NOT NULL** – Gds Rate Code
- `GDS_ROOM_CATEGORY` (VARCHAR2) **NOT NULL** – Gds Room Category
- `GDS_RATE_CODE_ORDER` (NUMBER) – Gds Rate Code Order

## Synonyms
- opera (weight 4.789999999999991)