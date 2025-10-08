# OPERA.NA_FINREPORT_STATUS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL**
- `BUSINESS_DATE` (DATE) **NOT NULL**
- `REPORTID` (NUMBER) **NOT NULL** – Unique report identifier from APP$MODULES.
- `STATUS` (VARCHAR2)
- `ORDER_BY` (NUMBER) – The sequence in which the report was printed.
- `INTERIM_YN` (VARCHAR2) – Interim Report/Final Report
- `REQUEST_ID` (NUMBER) **NOT NULL** – Internal Sequence Number
- `LINKED_REPORT_ID` (VARCHAR2) – Links this status record to REPORTS.REPORT_ID.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.NA_REPORT_PARAMETERS.REQUEST_ID **constraint** OPERA.NA_FINREPORT_STATUS.REQUEST_ID (confidence 0.9)