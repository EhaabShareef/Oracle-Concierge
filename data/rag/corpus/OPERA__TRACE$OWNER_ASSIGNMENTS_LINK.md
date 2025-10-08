# OPERA.TRACE$OWNER_ASSIGNMENTS_LINK

## Columns
- `TRACE_ID` (NUMBER) **NOT NULL** – Key that identifies trace definition
- `TRACE_OWNER_ASSIGNMENT_ID` (NUMBER) **NOT NULL** – Key of owner assignment mapping
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user who created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user who modified the record.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.TRACE$OWNER_ASSIGNMENTS_LINK.TRACE_ID **constraint** OPERA.ACT$TRACE.TRACE_ID (confidence 0.9)
- OPERA.TRACE$OWNER_ASSIGNMENTS_LINK.TRACE_OWNER_ASSIGNMENT_ID **constraint** OPERA.TRACE$OWNER_ASSIGNMENTS.ID (confidence 0.9)