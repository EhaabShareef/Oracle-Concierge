# OPERA.EVENT$STATUS_CHANGES

## Columns
- `EV_CHANGE_ID` (NUMBER) **NOT NULL** – Event status change sequence number
- `EVENT_ID` (NUMBER) **NOT NULL** – Event ID
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `BOOK_ID` (NUMBER) **NOT NULL** – Business Block ID
- `PRIOR_STATUS` (VARCHAR2) – Previous Status Code
- `CURRENT_STATUS` (VARCHAR2) – Current Status Code
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EVENT$STATUS_CHANGES.RESORT **constraint** OPERA.ALLOTMENT$HEADER.RESORT (confidence 0.9)
- OPERA.EVENT$STATUS_CHANGES.BOOK_ID **constraint** OPERA.ALLOTMENT$HEADER.ALLOTMENT_HEADER_ID (confidence 0.9)
- OPERA.EVENT$STATUS_CHANGES.EVENT_ID **constraint** OPERA.GEM$EVENT.EVENT_ID (confidence 0.9)