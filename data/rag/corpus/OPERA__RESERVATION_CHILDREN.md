# OPERA.RESERVATION_CHILDREN

## Columns
- `RESV_CHILD_ID` (NUMBER) **NOT NULL** – Unique identifier.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Reservation Name ID (internal identifier for reservation).
- `AGE` (NUMBER) **NOT NULL** – Age of child (note that one record will be created for each child).
- `INSERT_USER` (NUMBER) – The user that created the record.
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `RESV_DAILY_EL_SEQ` (NUMBER) – This is reservation daily elements sequence number.
- `RESERVATION_DATE` (DATE) – The particular day (Date) of the reservation.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)