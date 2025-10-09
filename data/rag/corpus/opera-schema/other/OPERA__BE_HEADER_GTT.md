# OPERA.BE_HEADER_GTT

## Columns
- `BE` (BE_HEADER_TYPE) **NOT NULL** – BE_HEADER_TYPE type to store Business event header details.
- `INSERT_TS` (TIMESTAMP(6)) **NOT NULL** – Timestamp for the header record.
- `QUEUE_HANDLE` (RAW) – Internal handle for the record.
- `STEP_NO` (NUMBER) – A sequence to enforce FIFO processing of the queue.
- `SEQUENCE_OVERRIDE` (NUMBER) – Override the original processing order managed by INSERT_TS and STEP_NO columns.

## Synonyms
- opera (weight 4.789999999999991)