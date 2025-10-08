# OPERA.EVENT$REGISTERED_ATTENDEES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code of the Business Block.
- `BOOK_ID` (NUMBER) **NOT NULL** – Business Block ID.
- `EVENT_ID` (NUMBER) **NOT NULL** – Event ID references GEM$EVENT.
- `ATTENDEE_PROFILE_ID` (NUMBER) **NOT NULL** – Profile Name ID of the Attendee.
- `ALLOTTED_TABLE` (VARCHAR2) – Allotted Table Number.
- `ALLOTTED_SEAT` (VARCHAR2) – Allotted Seat Number.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EVENT$REGISTERED_ATTENDEES.EVENT_ID **constraint** OPERA.GEM$EVENT.EVENT_ID (confidence 0.9)
- OPERA.EVENT$REGISTERED_ATTENDEES.ATTENDEE_PROFILE_ID **constraint** OPERA.NAME.NAME_ID (confidence 0.9)