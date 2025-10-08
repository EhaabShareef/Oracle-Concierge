# OPERA.TRACE$OWNER_ASSIGNMENTS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `OWNER_CODE` (VARCHAR2) **NOT NULL** – Owner Code.
- `TRACE_OWNER_CODE` (VARCHAR2) **NOT NULL** – Trace Owner Code.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The Chain this record belongs to.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user who created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user who modified the record.
- `ID` (NUMBER) **NOT NULL** – Primary key for this table,next value generated using sequence TRACE$OWNER_ASSIGNMENTS_SEQNO

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.TRACE$OWNER_ASSIGNMENTS_LINK.TRACE_OWNER_ASSIGNMENT_ID **constraint** OPERA.TRACE$OWNER_ASSIGNMENTS.ID (confidence 0.9)