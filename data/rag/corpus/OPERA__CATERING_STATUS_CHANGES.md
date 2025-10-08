# OPERA.CATERING_STATUS_CHANGES

## Columns
- `ACTION_ID` (NUMBER) **NOT NULL** – System generated number that identifies that last transaction that affected this record.
- `ALLOTMENT_HEADER_ID` (NUMBER) **NOT NULL** – System generated Unique ID for every Business Block.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `PRIOR_STATUS` (VARCHAR2) – Previous Catering Status.
- `CURRENT_STATUS` (VARCHAR2) – Current Catering Status.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.

## Synonyms
- opera (weight 4.789999999999991)