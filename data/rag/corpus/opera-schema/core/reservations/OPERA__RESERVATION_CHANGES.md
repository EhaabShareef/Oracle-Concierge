# OPERA.RESERVATION_CHANGES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Reservation ID.
- `BUSINESS_DATE` (DATE) **NOT NULL** – Business date when this change was made.
- `CHANGE_TYPE` (VARCHAR2) **NOT NULL** – Column name which was changed.
- `OLD_VALUE` (VARCHAR2) – Original value.
- `NEW_VALUE` (VARCHAR2) – New value.
- `INSERT_DATE` (TIMESTAMP(6)) – Date this change was made.
- `INSERT_USER` (NUMBER) – User who made this change.
- `UPDATE_DATE` (TIMESTAMP(6)) – Date when this change was updated.
- `UPDATE_USER` (NUMBER) – User who updated this change.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESERVATION_CHANGES.RESORT **constraint** OPERA.RESERVATION_NAME.RESORT (confidence 0.9)
- OPERA.RESERVATION_CHANGES.RESV_NAME_ID **constraint** OPERA.RESERVATION_NAME.RESV_NAME_ID (confidence 0.9)