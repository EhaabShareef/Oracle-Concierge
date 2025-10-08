# OPERA.RESERVATION_THRESHOLDS

## Columns
- `THRESHOLD_DIVERSION_ID` (NUMBER) **NOT NULL** – Diversion ID of the Threshold Rule.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Reservation Name ID of the reservation.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `REASON` (VARCHAR2) – Reason for adding the threshold on the reservation.
- `INACTIVE_DATE` (DATE) – The date on which the threshold was inactivated.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `RESV_THRESHOLD_ID` (NUMBER) **NOT NULL** – Sequence to Identify the row.

## Synonyms
- opera (weight 4.789999999999991)