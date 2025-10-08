# OPERA.BUSINESS$PROFILE_REVENUE

## Columns
- `PROFILE_REVENUE_ID` (NUMBER) **NOT NULL** – Primary ID
- `PROFILE_ID` (NUMBER) **NOT NULL** – Profile Id refering to business$profile
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `START_DATE` (DATE) **NOT NULL** – Start date
- `END_DATE` (DATE) **NOT NULL** – End Date
- `ACTUAL_ROOM_NIGHTS` (NUMBER) – Actual room nights
- `ACTUAL_ROOM_REVENUE` (NUMBER) – Actual revenue of the room
- `ACTUAL_AVGRATE` (NUMBER) – Average Rate
- `ACTUAL_FB_REVENUE` (NUMBER) – Actual F&B Revenue
- `ACTUAL_OTHER_REVENUE` (NUMBER) – Other revenue
- `ROOM_NIGHTS_SUN` (NUMBER) – Number of Sunday Nights
- `ROOM_NIGHTS_MON` (NUMBER) – Number of Monday nights
- `ROOM_NIGHTS_TUE` (NUMBER) – Number of Tuesday Nights
- `ROOM_NIGHTS_WED` (NUMBER) – Number of Wednusday nights
- `ROOM_NIGHTS_THU` (NUMBER) – Number of Thirsday nights
- `ROOM_NIGHTS_FRI` (NUMBER) – Number of Friday nights
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `LAPTOP_CHANGE` (NUMBER) – Code to synchronize changes with Laptop
- `PERIOD_CODE` (VARCHAR2) – Period Code
- `MARKETING_REGION` (VARCHAR2) – Marketing Region.
- `MARKETING_CITY` (VARCHAR2) – Marketing City Codes.
- `EVENTS_YN` (VARCHAR2) – Indicates if the booking has events.
- `LOST_REASON` (VARCHAR2) – Reason why business was lost to the competition.
- `ORIGINAL_ROOM_NIGHTS` (NUMBER) – Original Room Nights.
- `CONTRACT_ROOM_NIGHTS` (NUMBER) – Contracted Room Nights.
- `NO_OF_BOOKINGS` (VARCHAR2) – Number of bookings
- `INSERT_DATE` (DATE) – The date the record was created
- `ROOM_NIGHTS_SAT` (NUMBER) – Number of Saturday nights
- `COMPETITOR_YN` (VARCHAR2) – Indidates is this record stores competition information.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.BUSINESS$PROFILE_REVENUE.PROFILE_ID **constraint** OPERA.BUSINESS$PROFILE.PROFILE_ID (confidence 0.9)