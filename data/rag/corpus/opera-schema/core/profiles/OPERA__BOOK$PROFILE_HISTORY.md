# OPERA.BOOK$PROFILE_HISTORY

## Columns
- `LEAD_ID` (NUMBER) **NOT NULL** – Related Lead ID.
- `PROFILE_ID` (NUMBER) **NOT NULL** – Related Business Profile ID.
- `RESORT` (VARCHAR2) **NOT NULL** – Property the related Business Block belongs to.
- `BOOK_ID` (NUMBER) **NOT NULL** – Related Business Block ID.
- `PROF_REV_ID` (NUMBER) **NOT NULL** – Related Business Profile Revenue ID.
- `SEND_YN` (VARCHAR2) – Indicates if the history record will be sent with the lead.

## Synonyms
- opera (weight 4.789999999999991)