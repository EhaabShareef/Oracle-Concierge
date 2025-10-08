# OPERA.LEAD_CHANGES

## Columns
- `ACTION_ID` (NUMBER) **NOT NULL** – Primary Key ID.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `ACTION_DESC` (VARCHAR2) – Action Event description.
- `MACHINE` (VARCHAR2) – Machine name where this event occurred.
- `MODULE` (VARCHAR2) – Module name that caused this event.
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – User that created this record.
- `ACTION_TYPE` (VARCHAR2) – Action Type Description.
- `ALLOTMENT_HEADER_ID` (NUMBER) **NOT NULL** – Link ID to Allotment$Header.

## Synonyms
- opera (weight 4.789999999999991)