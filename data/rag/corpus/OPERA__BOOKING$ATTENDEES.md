# OPERA.BOOKING$ATTENDEES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `BOOK_ID` (NUMBER) **NOT NULL** – Business Block ID.
- `ATTENDEE_PROFILE_ID` (NUMBER) **NOT NULL** – Profile Name ID of the Attendee.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.BOOKING$ATTENDEES.RESORT **constraint** OPERA.ALLOTMENT$HEADER.RESORT (confidence 0.9)
- OPERA.BOOKING$ATTENDEES.BOOK_ID **constraint** OPERA.ALLOTMENT$HEADER.ALLOTMENT_HEADER_ID (confidence 0.9)
- OPERA.BOOKING$ATTENDEES.ATTENDEE_PROFILE_ID **constraint** OPERA.NAME.NAME_ID (confidence 0.9)