# OPERA.ACT$TRACE

## Columns
- `TRACE_ID` (NUMBER) **NOT NULL** – Trace ID
- `TRACECODE` (VARCHAR2) **NOT NULL** – Trace Code
- `TRACEGROUP` (VARCHAR2) – Trace Group
- `TABLENAME` (VARCHAR2) **NOT NULL** – Table Name
- `FIELDNAME` (VARCHAR2) – Field Name
- `ON_CREATE_YN` (VARCHAR2) – Trace fires on record creation
- `ON_CHANGE_YN` (VARCHAR2) – Trace fires on record update
- `ON_DELETE_YN` (VARCHAR2) – Trace fires on record deletion
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `ACT_TYPE` (VARCHAR2) **NOT NULL** – Activity Type
- `ACT_PURPOSE` (VARCHAR2) **NOT NULL** – Activity Purpose
- `ACT_DATE` (VARCHAR2) – Activity Date
- `ACT_TIME` (DATE) – Activity Duration
- `ACT_SREP` (NUMBER) – Specifies owning Sales Manager
- `OPERATOR` (VARCHAR2) – Date Calculation Operator
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `ACT_CLASS` (VARCHAR2) – Activity Class.
- `INACTIVE_DATE` (DATE) – Date this record was inactivated.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP chain code.
- `CONDITION` (VARCHAR2) – Condition that gets checked before trace gets created

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.TRACE$OWNER_ASSIGNMENTS_LINK.TRACE_ID **constraint** OPERA.ACT$TRACE.TRACE_ID (confidence 0.9)
- OPERA.ACT$TRACE_DETAIL.TRACE_ID **constraint** OPERA.ACT$TRACE.TRACE_ID (confidence 0.9)