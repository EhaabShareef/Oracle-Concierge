# OPERA.ALLOTMENT_TRACES

## Columns
- `TRACE_ID` (NUMBER) **NOT NULL** – System generated number that unquely identifies a record in this table.
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `ALLOTMENT_HEADER_ID` (NUMBER) **NOT NULL** – Unique ID for Allotment.
- `TRACE_DATE` (DATE) **NOT NULL** – Date when thie trace was set for this business block.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `TRACE_TEXT` (VARCHAR2) – Trace Text
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `RESOLVED_ON` (DATE) – Date on which the trace was resolved.
- `RESOLVED_BY` (VARCHAR2) – User who resolved the trace.
- `DEPT_ID` (VARCHAR2) – Department code the trace belongs to.
- `ACTION_ID` (NUMBER) – System generated number that identifies that last transaction that affected this record.
- `DML_SEQ_NO` (NUMBER) – Unique Identifier used internally by the system to identify the order in which records are affected in different tables within a single transaction.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ALLOTMENT_TRACES.RESORT **constraint** OPERA.ALLOTMENT$HEADER.RESORT (confidence 0.9)
- OPERA.ALLOTMENT_TRACES.ALLOTMENT_HEADER_ID **constraint** OPERA.ALLOTMENT$HEADER.ALLOTMENT_HEADER_ID (confidence 0.9)