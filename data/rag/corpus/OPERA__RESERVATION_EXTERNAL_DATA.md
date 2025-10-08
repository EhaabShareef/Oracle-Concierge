# OPERA.RESERVATION_EXTERNAL_DATA

> Stores External Data for an Reservation.

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Internal reservation number.
- `EXTERNAL_SYSTEM` (VARCHAR2) **NOT NULL** – External System Code, Links to EXT_SYSTEMS.CODE
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `EXTERNAL_DATA_YN` (VARCHAR2) – Indicates if this reservation has relevant information in the external system.

## Synonyms
- opera (weight 4.789999999999991)