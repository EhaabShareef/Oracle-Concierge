# OPERA.PRE_POST_RULES_CODE

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `PRE_YN` (VARCHAR2) **NOT NULL** – Indicates the code is used for pre charging.
- `POST_YN` (VARCHAR2) **NOT NULL** – Indicates the code is used for post charging.
- `PAYMENT_TYPE` (VARCHAR2) **NOT NULL** – Payment type code which can pre or post charge.
- `RESERVATION_TYPE` (VARCHAR2) **NOT NULL** – Reservation type code which can pre or post charge.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.

## Synonyms
- opera (weight 4.789999999999991)