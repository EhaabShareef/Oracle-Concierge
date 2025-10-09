# OPERA.RESORT_BOOKING_STATUS_NEXT

## Columns
- `STATUS` (VARCHAR2) **NOT NULL** – Booking status for the next status
- `NEXT_STATUS` (VARCHAR2) **NOT NULL** – Next status of the status column
- `ORDER_BY` (NUMBER) – Flow sequence
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)