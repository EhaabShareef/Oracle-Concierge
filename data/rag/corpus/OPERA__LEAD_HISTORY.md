# OPERA.LEAD_HISTORY

## Columns
- `LEAD_HISTORY_ID` (NUMBER) **NOT NULL**
- `LEAD_ID` (NUMBER) **NOT NULL** – Unique Lead ID.
- `RESORT` (VARCHAR2) **NOT NULL** – Property the Lead belongs to.
- `BOOKED_RESORT` (VARCHAR2) **NOT NULL** – Property/Competitor this history record belongs to.
- `ALLOTMENT_CODE` (VARCHAR2) – Stores the Allotment Code if the booking exists locally.
- `MARKETING_REGION` (VARCHAR2) – Marketing Region.
- `MARKETING_CITY` (VARCHAR2) – Marketing Cities.
- `START_DATE` (DATE) – Booking Arrival Date.
- `END_DATE` (DATE) – Booking Departure Date.
- `ORIGINAL_ROOM_NIGHTS` (NUMBER) – Original Room Nights.
- `CONTRACT_ROOM_NIGHTS` (NUMBER) – Contracted Room Nights.
- `ACTUAL_ROOM_NIGHTS` (NUMBER) – Actual Room Nights.
- `ACTUAL_ROOM_REVENUE` (NUMBER) – Actual Room Revenue.
- `ACTUAL_AVGRATE` (NUMBER) – Actual Average Rate.
- `ACTUAL_FB_REVENUE` (NUMBER) – Actual FB Revenue.
- `ACTUAL_OTHER_REVENUE` (NUMBER) – Actual Other Revenue.
- `EVENTS_YN` (VARCHAR2) – Indicates if Booking had Events.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `LOST_TO_DESTINATION` (VARCHAR2) – Destination Code this booking was lost to.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `LOST_TO_PROPERTY` (VARCHAR2) – Competitor to whom the booking was lost.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.LEAD_HISTORY.LEAD_ID **constraint** OPERA.ALLOTMENT$HEADER.ALLOTMENT_HEADER_ID (confidence 0.9)
- OPERA.LEAD_HISTORY.RESORT **constraint** OPERA.ALLOTMENT$HEADER.RESORT (confidence 0.9)