# OPERA.GEM$MENU_CLASS

## Columns
- `MENC_ID` (NUMBER) **NOT NULL** – Menu Class ID
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `NAME` (VARCHAR2) **NOT NULL** – Menu Class Name
- `INACTIVE_DATE` (DATE) – The date the record was deleted.
- `INACTIVE_YN` (VARCHAR2) – Indicates if Menu Class is inactive.
- `WEB_BOOKING_YN` (VARCHAR2) – Defines if web booking is allowed.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MENC$EVTYPE.MENC_ID **constraint** OPERA.GEM$MENU_CLASS.MENC_ID (confidence 0.9)
- OPERA.GEM$MENU.MENC_ID **constraint** OPERA.GEM$MENU_CLASS.MENC_ID (confidence 0.9)