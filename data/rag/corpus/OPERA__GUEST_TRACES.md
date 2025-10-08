# OPERA.GUEST_TRACES

## Columns
- `TRACE_ID` (NUMBER) **NOT NULL** – Internal trace ID.
- `DEPT_ID` (VARCHAR2) **NOT NULL** – Department code
- `TRACE_DATE` (DATE) **NOT NULL** – Date the trace was created.
- `ENTERED_BY` (VARCHAR2) **NOT NULL** – User who entered the trace
- `TRACE_TEXT` (VARCHAR2) **NOT NULL** – Text of the trace
- `TRACE_TYPE` (VARCHAR2) – Type of Trace.
- `INTERNAL_YN` (VARCHAR2) – Internally generated trace that can’t be modified by the user.
- `RULE_CODE` (VARCHAR2) – Reservation Auto Attach Rule Code.
- `EXTERNAL_TRACE_ID` (VARCHAR2) – Unique ID in External System.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)