# OPERA.RESERVATION_ALLOWANCE_SHARING

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Reservation_name_id of the source reservation.
- `TO_RESV_NAME_ID` (NUMBER) **NOT NULL** – Reservation_name_id of the target reservation.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `CONSUME_SHARED_ALLOWANCES_YN` (VARCHAR2) **NOT NULL** – Indicates if the guest can consume from the shared allowances.

## Synonyms
- opera (weight 4.789999999999991)