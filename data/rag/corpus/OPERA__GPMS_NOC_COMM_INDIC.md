# OPERA.GPMS_NOC_COMM_INDIC

## Columns
- `BEGIN_DATE` (DATE) **NOT NULL** – Legacy block bgegin date; used to find the matching block in OPERA.
- `END_DATE` (DATE) **NOT NULL** – Legacy block end date; used to find the matching block in OPERA.
- `MAR_MARKET_CODE` (VARCHAR2) **NOT NULL** – MI market code.
- `COMMISSIONABLY_YN` (VARCHAR2) **NOT NULL** – Y for commissionable, N for non-commissionable.
- `RESORT` (VARCHAR2) **NOT NULL** – Property code; used to find the matching reservation in OPERA.
- `ALLOTMENT_CODE` (VARCHAR2) **NOT NULL** – Mini-Hotel Code; used to find the matching block in OPERA.
- `SEQ_NO` (NUMBER) – Unique sequence number; populated by SQL Loader and used internally during processing.
- `PROCESSED_YN` (VARCHAR2) – Indicates if the record has been processed successfully; used internally during processing.

## Synonyms
- opera (weight 4.789999999999991)