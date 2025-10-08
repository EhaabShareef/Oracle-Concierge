# OPERA.QUEUE_BILLNO_JRNL

## Columns
- `QUEUE_NAME` (VARCHAR2) **NOT NULL**
- `PRINTER_NAME` (VARCHAR2) **NOT NULL**
- `LAST_START_BILLNO` (NUMBER)
- `LAST_GENERATED_BILLNO` (NUMBER)
- `NEW_BILLNO` (VARCHAR2)
- `INSERT_DATE` (DATE) **NOT NULL**
- `INSERT_USER` (NUMBER) **NOT NULL**
- `UPDATE_DATE` (DATE) **NOT NULL**
- `UPDATE_USER` (NUMBER) **NOT NULL**
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)