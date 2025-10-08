# OPERA.ALLOTMENT_CHANGES

## Columns
- `ALLOTMENT_CHANGE_ID` (NUMBER) **NOT NULL** – System generated number that uniquely identifies a record in this table
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `ALLOTMENT_HEADER_ID` (NUMBER) **NOT NULL** – Business Block ID
- `STAY_DATE` (DATE) **NOT NULL** – Stay date - allotment_detail.allotment_date
- `ROOMNIGHTS` (NUMBER) – Number of room nights taken for that day
- `ROOM_REVENUE` (NUMBER) – Revenue generating for that day
- `BOOKING_STATUS` (VARCHAR2) – Business Block Status
- `MAIN_SREP_RESORT` (VARCHAR2) – SalesManager Property
- `MAIN_SREP` (NUMBER) – SalesManager ID, that owns the whole Booking
- `RMS_SREP_RESORT` (VARCHAR2) – Rooms SalesManager Property
- `RMS_SREP` (NUMBER) – Rooms Owner SalesManager ID
- `CAT_SREP_RESORT` (VARCHAR2) – Catering SalesManager Property
- `CAT_SREP` (NUMBER) – Catering Owner SalesManager ID
- `LAPTOP_CHANGE` (NUMBER) – Laptop change indicator
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ALLOTMENT_CHANGES.RESORT **constraint** OPERA.ALLOTMENT$HEADER.RESORT (confidence 0.9)
- OPERA.ALLOTMENT_CHANGES.ALLOTMENT_HEADER_ID **constraint** OPERA.ALLOTMENT$HEADER.ALLOTMENT_HEADER_ID (confidence 0.9)