# OPERA.LM_REQUIRED_RES_FEATURE

## Columns
- `FEATURE` (VARCHAR2) **NOT NULL** – Feature Code.
- `REQ_SEQ` (NUMBER) **NOT NULL** – Required Sequence ID.
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code.
- `FEATURE_TYPE` (VARCHAR2) **NOT NULL** – Feature Type.
- `PRIORITY0_10` (NUMBER) **NOT NULL** – Indicates priority of required resource. Eg. 0 mean not required or optional. 10 means mandatory required.
- `INACTIVE_DATE` (DATE) – The date this record was made inactive.
- `ORDER_BY` (NUMBER) – The display sequence.
- `INSERT_DATE` (DATE) **NOT NULL** – The user that created the record.
- `INSERT_USER` (NUMBER) **NOT NULL** – The created date of the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The modified date of the record.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.

## Synonyms
- opera (weight 4.789999999999991)