# OPERA.GEN_BATCH_UTIL

## Columns
- `SEQ_NO` (NUMBER) **NOT NULL** – Internal Sequence Number (PK)
- `REPORT_ID` (VARCHAR2) **NOT NULL** – Report Id
- `REPORT_TYPE` (VARCHAR2) – Report Operation Type
- `RESORT` (VARCHAR2) – The property that the record belongs to
- `OLD_GENVAL1` (VARCHAR2) – Old Value 1
- `OLD_GENVAL2` (VARCHAR2) – Old Value 2
- `OLD_GENVAL3` (VARCHAR2) – Old Value 3
- `NEW_GENVAL1` (VARCHAR2) – New Value 1
- `NEW_GENVAL2` (VARCHAR2) – New Value 2
- `NEW_GENVAL3` (VARCHAR2) – New Value 3
- `STATUS` (VARCHAR2) – Status
- `PROCESSING_MSG` (VARCHAR2) – Processing Message
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `CHAIN_CODE` (VARCHAR2) – Chain code.

## Synonyms
- opera (weight 4.789999999999991)