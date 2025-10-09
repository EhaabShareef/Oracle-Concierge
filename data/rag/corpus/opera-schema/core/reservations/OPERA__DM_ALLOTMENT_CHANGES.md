# OPERA.DM_ALLOTMENT_CHANGES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `ALLOTMENT_HEADER_ID` (NUMBER) **NOT NULL** – Business Block ID.
- `ALLOTMENT_CODE` (VARCHAR2) – Block Code of the Business Block.
- `ARRIVAL_DATE` (DATE) – Arrival date of the business block.
- `STAY_DATE` (DATE) **NOT NULL** – Stay date - allotment_detail.allotment_date.
- `ROOMNIGHTS` (NUMBER) – Number of room nights taken for that day.
- `ROOM_REVENUE` (NUMBER) – Revenue generating for that day.
- `BOOKING_STATUS` (VARCHAR2) – Business Block Status.
- `MAIN_SREP_RESORT` (VARCHAR2) – SalesManager Property.
- `MAIN_SREP_CODE` (VARCHAR2) – SalesManager Initials, who owns the whole Booking.
- `RMS_SREP_RESORT` (VARCHAR2) – Rooms SalesManager Property.
- `RMS_SREP_CODE` (VARCHAR2) – Rooms Owner SalesManager Initials.
- `CAT_SREP_RESORT` (VARCHAR2) – Catering SalesManager Property.
- `CAT_SREP_CODE` (VARCHAR2) – Catering Owner SalesManager Initials.
- `DM_PROCESSED` (DATE) – Stores the date this record has been processed by DataMart.
- `DM_PROCESSED_YN` (VARCHAR2)
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `ALLOTMENT_CHANGE_ID` (NUMBER) **NOT NULL** – System generated number that uniquely identifies a record in this table.

## Synonyms
- opera (weight 4.789999999999991)