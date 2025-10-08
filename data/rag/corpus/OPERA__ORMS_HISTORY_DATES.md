# OPERA.ORMS_HISTORY_DATES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property code.
- `BOOKING_CLASS_ID` (NUMBER) **NOT NULL** – Distribution booking class.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `MATCH_REASON` (VARCHAR2) **NOT NULL** – Reason code why this history date was matched. (E - Event, R - Regression, O- Others)
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `TRUNC_ARRIVAL_DATE` (DATE) **NOT NULL** – Arrival Date without timestamp.
- `HISTORY_ARRIVAL_DATE` (DATE) **NOT NULL** – Matching arrival date in history for the given arrival date.

## Synonyms
- opera (weight 4.789999999999991)