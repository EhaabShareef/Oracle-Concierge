# OPERA.SUN_UPLOAD_EXCEPTION

## Columns
- `HEADER_ID` (NUMBER) **NOT NULL** – Primary key of table SUN_UPLOAD_HEADER.
- `CONFIRMATION_NO` (VARCHAR2) – Confirmation number of the reservation.
- `ERROR_CODE` (VARCHAR2) – Error code.
- `ERROR_MESSAGE` (VARCHAR2) **NOT NULL** – Error message.
- `INSERT_DATE` (DATE) **NOT NULL** – Date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – User that created the record.
- `RESORT` (VARCHAR2) **NOT NULL** – Property code.

## Synonyms
- opera (weight 4.789999999999991)