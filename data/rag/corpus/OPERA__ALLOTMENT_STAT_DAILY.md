# OPERA.ALLOTMENT_STAT_DAILY

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `ALLOTMENT_HEADER_ID` (NUMBER) **NOT NULL** – Unique ID link for Allotment Header.
- `ROOM_CATEGORY` (VARCHAR2) **NOT NULL** – This is the Room Type booked for this allotment.
- `ALLOTMENT_DATE` (DATE) **NOT NULL** – Date of Allotment for which the specified room category is booked.
- `PMS_ALLOTMENT_HEADER_ID` (NUMBER) – PMS Unique ID link for Allotment Header.
- `PMS_ALLOTMENT_DETAIL_ID` (NUMBER) – PMS Allotment_detail_id -- Sequence generated column.
- `ALLOTMENT_CODE` (VARCHAR2) – Group code
- `FORCASTED_TO_SELL` (NUMBER) – Forcasted To Sell  Inventory.
- `TO_SELL` (NUMBER) – Allocated Rooms for this day/roomtype.
- `SOLD` (NUMBER) – Number of rooms picked up by reservations.
- `RELEASED` (NUMBER) – Number of rooms released by block cutoff
- `ROOM_REVENUE` (NUMBER) – Total room revenue.
- `FOOD_REVENUE` (NUMBER) – Total food revenue.
- `OTHER_REVENUE` (NUMBER) – Other revenue.
- `NON_REVENUE` (NUMBER) – Non-revenue.
- `TOTAL_TAX` (NUMBER) – Total Tax amount for the current record's key value.
- `ADULTS` (NUMBER) – Number of Adults.
- `SHOULDER_YN` (VARCHAR2) – Indicates if this date is a shoulder date.
- `DM_PROCESSED` (DATE)
- `DM_PROCESSED_YN` (VARCHAR2)
- `INSERT_DATE` (DATE)
- `UPDATE_DATE` (DATE)
- `TOTAL_REVENUE` (NUMBER) – Total Revenue Amount for the current record's key value.

## Synonyms
- opera (weight 4.789999999999991)