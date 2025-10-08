# OPERA.GPMS_NOC_GUEST_BAL

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property code; used to find the matching reservation in OPERA.
- `LEGACY_NO` (VARCHAR2) **NOT NULL** – Unique ID from legacy system; used to find the matching reservation in OPERA.
- `FOLIO_VIEW` (NUMBER) – Folio Number to post balance to (value can be 1-8).
- `BALANCE_AMOUNT` (NUMBER) **NOT NULL** – Total Balance Forward Amount.
- `SEQ_NO` (NUMBER) – Unique sequence number; populated by SQL Loader and used internally during processing.
- `PROCESSED_YN` (VARCHAR2) – Indicates if the record has been processed successfuly; used internally during processing.

## Synonyms
- opera (weight 4.789999999999991)