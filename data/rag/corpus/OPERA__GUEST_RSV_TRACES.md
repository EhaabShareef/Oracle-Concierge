# OPERA.GUEST_RSV_TRACES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Internal reservation number
- `TRACE_ID` (NUMBER) **NOT NULL** – Internal trace number
- `DEPT_ID` (VARCHAR2) **NOT NULL** – Department code
- `TRACE_ON` (DATE) **NOT NULL** – Date of the trace.
- `STATUS_FLAG` (VARCHAR2) **NOT NULL** – Status of the trace
- `RESOLVED_ON` (DATE) – Date the trace was resolved
- `RESOLVED_BY` (VARCHAR2) – User who took the trace
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `INSERT_DATE` (DATE) – The date the record was created.
- `ITEM_ID` (NUMBER) – Item ID for the item linked to this trace.
- `RESV_TRACE_ID` (NUMBER) – Unique record ID.
- `NOTE_CODE` (VARCHAR2) – Note code from which trace was originally created.
- `NOTE_RESORT` (VARCHAR2) – Resort code from which trace was originally created. I can have current resort value (Inter note) or _GLOBAL for global note.

## Synonyms
- opera (weight 4.789999999999991)