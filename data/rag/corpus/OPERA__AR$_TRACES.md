# OPERA.AR$_TRACES

## Columns
- `STATUS` (VARCHAR2) – Status of the trace. e.g. RESOLVED / UNRESOLVED.
- `RESORT` (VARCHAR2) – The property that the record belongs to
- `ACCOUNT_CODE` (NUMBER) **NOT NULL** – Internal number to identify the AR Account.
- `TRACE_DATE` (DATE) **NOT NULL** – Date of the trace.
- `TRACE` (VARCHAR2) **NOT NULL** – Trace.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `RESOLVED_DATE` (DATE) – Date when the trace was resolved.
- `GUID` (RAW) – Unique Row Identifier.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.AR$_TRACES.RESORT **constraint** OPERA.AR$_ACCOUNT.RESORT (confidence 0.9)
- OPERA.AR$_TRACES.ACCOUNT_CODE **constraint** OPERA.AR$_ACCOUNT.ACCOUNT_CODE (confidence 0.9)