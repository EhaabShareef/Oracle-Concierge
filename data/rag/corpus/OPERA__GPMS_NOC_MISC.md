# OPERA.GPMS_NOC_MISC

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property code; used to find the matching reservation in OPERA.
- `LEGACY_NO` (VARCHAR2) **NOT NULL** – Unique ID from legacy system; used to find the matching reservation in OPERA.
- `AWARD_GIFT_BP_YN` (VARCHAR2) – The Award Gift Bypassed flag will be applied to in-house guests.
- `BONUS_POINT_CODES` (VARCHAR2) – Configured OPERA Bonus Point Codes – comma separated values, if multiple.
- `FOLIO_EMAIL_ADDRESS` (VARCHAR2) – Folio Email Address will be applied to in-house guest, using communication type EFOLIO.
- `FOLIO_EMAIL_ELIGIBLE_YN` (VARCHAR2) – Folio Email Eligibility flag will be updated as per the export file value.
- `SEQ_NO` (NUMBER) – Unique sequence number; populated by SQL Loader and used internally during processing.
- `PROCESSED_YN` (VARCHAR2) – Indicates if the record has been processed successfully; used internally during processing.

## Synonyms
- opera (weight 4.789999999999991)