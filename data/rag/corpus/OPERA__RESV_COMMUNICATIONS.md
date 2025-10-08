# OPERA.RESV_COMMUNICATIONS

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain this record belongs to.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Reservation Name ID.
- `PRIORITY` (NUMBER) **NOT NULL** – Priority order is the order of entries for a reservation.
- `COMMUNICATION_TYPE` (VARCHAR2) **NOT NULL** – The type of this communication.
- `COMMUNICATION_ROLE` (VARCHAR2) **NOT NULL** – Role in which this communication type belongs to.
- `COMMUNICATION` (VARCHAR2) – The value of Communication for this record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.

## Synonyms
- opera (weight 4.789999999999991)