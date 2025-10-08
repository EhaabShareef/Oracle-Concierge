# OPERA.MEETING_ROOM$INVENTORY

## Columns
- `MRI_ID` (NUMBER) **NOT NULL** – Meetingroom Inventory ID
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `ROOM` (VARCHAR2) **NOT NULL** – Room Code
- `BEGIN_DATE` (DATE) **NOT NULL** – Reservation Start Date/Time
- `END_DATE` (DATE) **NOT NULL** – Reservation End Date/Time
- `BOOK_ID` (NUMBER) **NOT NULL** – Business Block ID
- `EVENT_ID` (NUMBER) – Event ID
- `EVENT_START` (DATE) – Event Start Date/Time
- `EVENT_END` (DATE) – Event End Date/Time
- `ATTENDEES` (NUMBER) – Number of Attendees
- `SHARED_YN` (VARCHAR2) – Shared Function Space ?
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Reservation Name ID
- `COMBO_ROOM` (VARCHAR2) – Combo Room Code
- `STATUS` (VARCHAR2) **NOT NULL** – Status Code
- `ROOM_CATEGORY` (VARCHAR2) – Room Category
- `ROOM_CLASS` (VARCHAR2) – Room Class
- `ROOM_RESORT` (VARCHAR2) **NOT NULL**
- `DONT_MOVE_YN` (VARCHAR2) – Dont move Flag

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MEETING_ROOM$INVENTORY.RESORT **constraint** OPERA.ALLOTMENT$HEADER.RESORT (confidence 0.9)
- OPERA.MEETING_ROOM$INVENTORY.BOOK_ID **constraint** OPERA.ALLOTMENT$HEADER.ALLOTMENT_HEADER_ID (confidence 0.9)