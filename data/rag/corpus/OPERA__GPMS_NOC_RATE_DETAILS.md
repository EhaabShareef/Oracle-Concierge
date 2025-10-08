# OPERA.GPMS_NOC_RATE_DETAILS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property code; used to find the matching reservation in OPERA.
- `LEGACY_NO` (VARCHAR2) **NOT NULL** – Unique ID from legacy system; used to find the matching reservation in OPERA.
- `STAY_DATE` (DATE) **NOT NULL** – Stay date for which the rate will apply.
- `RATE_PROGRAM` (VARCHAR2) **NOT NULL** – Rate program code.
- `RATE_AMOUNT` (NUMBER) **NOT NULL** – Rate amount.
- `SEQ_NO` (NUMBER) – Unique sequence number; populated by SQL Loader and used internally during processing.
- `PROCESSED_YN` (VARCHAR2) – Indicates if the record has been processed successfully; used internally during processing.

## Synonyms
- opera (weight 4.789999999999991)