# OPERA.GPMS_NOC_GUEST_MSG

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property code; used to find the matching reservation in OPERA.
- `LEGACY_NO` (VARCHAR2) **NOT NULL** – Unique ID from legacy system; used to find the matching reservation in OPERA.
- `GUEST_MESSAGE` (VARCHAR2) **NOT NULL** – Guest message text.
- `SEQ_NO` (NUMBER) – Unique sequence number; populated by SQL Loader and used internally during processing.
- `PROCESSED_YN` (VARCHAR2) – Indicates if the record has been processed successfully; used internally during processing.

## Synonyms
- opera (weight 4.789999999999991)