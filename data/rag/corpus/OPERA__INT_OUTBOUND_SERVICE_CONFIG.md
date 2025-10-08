# OPERA.INT_OUTBOUND_SERVICE_CONFIG

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `OUTBOUND_CODE` (VARCHAR2) **NOT NULL** – Outbound code for identifying the target system.
- `SERVICE_NAME` (VARCHAR2) **NOT NULL** – Service Name.
- `HTTP_METHOD` (VARCHAR2) – HTTP method for this service.
- `SERVICE_PATH` (VARCHAR2) **NOT NULL** – Service Path for storing https url or email id or file path based on the protocol.
- `VALID_YN` (VARCHAR2)
- `STATUS` (VARCHAR2) – Captures the validation issues for the outbound service.

## Synonyms
- opera (weight 4.789999999999991)