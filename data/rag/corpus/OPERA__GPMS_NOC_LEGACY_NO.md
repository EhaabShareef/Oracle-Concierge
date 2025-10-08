# OPERA.GPMS_NOC_LEGACY_NO

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property code; used to find the matching reservation in OPERA.
- `EXTERNAL_CONFIRMATION_NO` (NUMBER) **NOT NULL** – External confirmation number; used to find the matching reservation in OPERA.
- `GUEST_LAST_NAME` (VARCHAR2) **NOT NULL** – Guest last name; used to find the matching reservation in OPERA.
- `GUEST_FIRST_NAME` (VARCHAR2) **NOT NULL** – Guest first name; used to find the matching reservation in OPERA.
- `LEGACY_NO` (VARCHAR2) **NOT NULL** – Unique ID from legacy system; used to find the matching reservation in OPERA.
- `SEQ_NO` (NUMBER) – Unique sequence number; populated by SQL Loader and used internally during processing.
- `PROCESSED_YN` (VARCHAR2) – Indicates if the record has been processed successfully; used internally during processing.

## Synonyms
- opera (weight 4.789999999999991)