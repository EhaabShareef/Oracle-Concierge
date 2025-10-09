# OPERA.GPMS_NOC_ECOUPONS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property code; used to find the matching reservation in OPERA.
- `LEGACY_NO` (VARCHAR2) **NOT NULL** – Unique ID from legacy system; used to find the matching reservation in OPERA.
- `ECOUPON_CODE` (VARCHAR2) **NOT NULL** – Configured OPERA eCoupon Code.
- `QTY_ALLOCATED` (NUMBER) **NOT NULL** – Allocated minus Used from legacy.
- `ECOUPON_REASON` (VARCHAR2) **NOT NULL** – Free format text.
- `SEQ_NO` (NUMBER) – Unique sequence number; populated by SQL Loader and used internally during processing.
- `PROCESSED_YN` (VARCHAR2) – Indicates if the record has been processed successfully; used internally during processing.

## Synonyms
- opera (weight 4.789999999999991)