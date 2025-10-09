# OPERA.RESERVATION_MERGES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `BUSINESS_DATE` (DATE) **NOT NULL** – Business Date when the reservations were merged.
- `MERGE_FROM_RESV_NAME_ID` (NUMBER) **NOT NULL** – Resv Name ID of the reservation that is cancelled.
- `MERGE_TO_RESV_NAME_ID` (NUMBER) **NOT NULL** – Resv Name ID of the original reservation that is the result of the merge.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.

## Synonyms
- opera (weight 4.789999999999991)