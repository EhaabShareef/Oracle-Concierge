# OPERA.RESERVATION_SPECIAL_REQUESTS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Internal reservation number
- `SPECIAL_REQUEST_ID` (NUMBER) **NOT NULL** – Internal
- `COMMENTS` (VARCHAR2) – May indicate which special_requests are returnable or not-returnable.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `DML_SEQ_NO` (NUMBER) – Internal
- `SOURCE` (VARCHAR2) – Stores the internal/external system that created this record.
- `EXTERNAL_SPECIAL_ID` (VARCHAR2) – Unique ID in External System.
- `BASED_ON_RULE` (VARCHAR2) – Resv. Auto Attach Rule Code that added this Special Request.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `INSERT_ACTION_INSTANCE_ID` (NUMBER) – Internal
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `PRE_ARRIVAL_DT` (DATE) – This date flags if and when the record was added from pre-arrival screen.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESERVATION_SPECIAL_REQUESTS.RESORT **constraint** OPERA.RESERVATION_NAME.RESORT (confidence 0.9)
- OPERA.RESERVATION_SPECIAL_REQUESTS.RESORT **constraint** OPERA.RESV_AUTO_ATTACH_RULES.RESORT (confidence 0.9)
- OPERA.RESERVATION_SPECIAL_REQUESTS.BASED_ON_RULE **constraint** OPERA.RESV_AUTO_ATTACH_RULES.RULE_CODE (confidence 0.9)
- OPERA.RESERVATION_SPECIAL_REQUESTS.RESV_NAME_ID **constraint** OPERA.RESERVATION_NAME.RESV_NAME_ID (confidence 0.9)