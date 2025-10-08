# OPERA.NA_REPORT_PARAMETERS

## Columns
- `REQUEST_ID` (NUMBER) **NOT NULL** – Internal Sequence Number (PK)
- `PARAMETER_NAME` (VARCHAR2) **NOT NULL** – Parameter Name for the Report
- `PARAMETER_VALUE` (VARCHAR2) – Parameter Value
- `ORDER_BY` (NUMBER) – Order of the parameters passed to the report
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.NA_REPORT_PARAMETERS.REQUEST_ID **constraint** OPERA.NA_FINREPORT_STATUS.REQUEST_ID (confidence 0.9)