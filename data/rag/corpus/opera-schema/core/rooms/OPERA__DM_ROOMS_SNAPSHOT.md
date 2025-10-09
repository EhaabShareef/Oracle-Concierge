# OPERA.DM_ROOMS_SNAPSHOT

## Columns
- `ACTION_ID` (NUMBER) **NOT NULL** – System generated number that identifies the last transaction that affected this record.
- `ALLOTMENT_HEADER_ID` (NUMBER) **NOT NULL** – System generated unique ID for every Business Block.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CURRENT_STATUS` (VARCHAR2) – New  value of booking status.
- `PRIOR_STATUS` (VARCHAR2) – Previous value of the booking status.
- `AVG_RATE` (NUMBER) – Average Rate for the business block rooms allocation.
- `TOTAL_ROOMS` (NUMBER) – Total rooms allocated in the business block.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `DM_PROCESSED` (DATE) – The date this record has been processed by DataMart Processor.
- `DM_PROCESSED_YN` (VARCHAR2) – Indicates if the record has been processed by Datamart Processor.

## Synonyms
- opera (weight 4.789999999999991)