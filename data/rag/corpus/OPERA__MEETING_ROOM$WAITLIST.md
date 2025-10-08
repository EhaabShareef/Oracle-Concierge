# OPERA.MEETING_ROOM$WAITLIST

## Columns
- `WAITLIST_ID` (NUMBER) **NOT NULL** – Waitlist ID
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `ROOM` (VARCHAR2) **NOT NULL** – Room Code
- `BOOK_ID` (NUMBER) **NOT NULL** – Business Header ID
- `EVENT_ID` (NUMBER) **NOT NULL** – Event ID
- `PRIORITY` (NUMBER) **NOT NULL** – Waitlist Priority, highest Prioity get room when it becomes available
- `WAITLIST_DATE` (DATE) **NOT NULL** – Date when Room got waitlisted
- `BEGIN_DATE` (DATE) – Reservation Start Date/Time
- `END_DATE` (DATE) – Reservation End Date/Time
- `EVENT_TYPE` (VARCHAR2) – Event Type
- `ATTENDEES` (NUMBER) – Number of Attendees
- `CATERING_YN` (VARCHAR2) – Catering Event
- `CAT_STATUS` (VARCHAR2) **NOT NULL** – Catering Status
- `TURNTO_STATUS` (VARCHAR2) **NOT NULL** – Event Status, when room becomes available
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `ROOM_RESORT` (VARCHAR2) **NOT NULL**

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MEETING_ROOM$WAITLIST.ROOM **constraint** OPERA.ROOM.ROOM (confidence 0.9)
- OPERA.MEETING_ROOM$WAITLIST.ROOM_RESORT **constraint** OPERA.ROOM.RESORT (confidence 0.9)
- OPERA.MEETING_ROOM$WAITLIST.EVENT_ID **constraint** OPERA.GEM$EVENT.EVENT_ID (confidence 0.9)