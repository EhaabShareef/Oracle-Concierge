# OPERA.IMP_ONE_PROMOCOUP

## Columns
- `BATCH_ID` (NUMBER) **NOT NULL** – Batch Id for the process.
- `SEQ_NO` (NUMBER) **NOT NULL** – Sequence no.
- `IMPORT_DATE` (DATE) – Date the record is uploaded into temporary table.
- `IMPORT_STATUS` (VARCHAR2) – Record Status. New,Complete,Error
- `IMPORT_MSG` (VARCHAR2) – Error message in case of error.
- `COUPON_CODE` (VARCHAR2) – Identify the coupon.
- `RESORT` (VARCHAR2) – Property.
- `PROMOTION_CODE` (VARCHAR2) – Promotion code.

## Synonyms
- opera (weight 4.789999999999991)