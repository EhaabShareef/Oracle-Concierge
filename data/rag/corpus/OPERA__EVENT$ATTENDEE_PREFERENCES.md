# OPERA.EVENT$ATTENDEE_PREFERENCES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code of the Business Block.
- `BOOK_ID` (NUMBER) **NOT NULL** – Business Block ID.
- `EVENT_ID` (NUMBER) **NOT NULL** – Event ID references GEM$EVENT.
- `ATTENDEE_PROFILE_ID` (NUMBER) – Profile Name ID of the Attendee.
- `PREFERENCE_TYPE` (VARCHAR2) **NOT NULL** – Preference Type Code.
- `PREFERENCE` (VARCHAR2) **NOT NULL** – Preference Code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EVENT$ATTENDEE_PREFERENCES.EVENT_ID **constraint** OPERA.GEM$EVENT.EVENT_ID (confidence 0.9)
- OPERA.EVENT$ATTENDEE_PREFERENCES.ATTENDEE_PROFILE_ID **constraint** OPERA.NAME.NAME_ID (confidence 0.9)