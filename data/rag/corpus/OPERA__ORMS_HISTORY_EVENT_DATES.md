# OPERA.ORMS_HISTORY_EVENT_DATES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property code.
- `TRUNC_ARRIVAL_DATE` (DATE) **NOT NULL** – Arrival Date without timestamp.
- `EVENT_DATE` (DATE) **NOT NULL** – Matching event date in history for the given arrival date.
- `REGRESSION_DATE` (DATE) **NOT NULL** – Matching regression date in history for the given event date.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.

## Synonyms
- opera (weight 4.789999999999991)