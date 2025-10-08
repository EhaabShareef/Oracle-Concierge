# OPERA.RESORT_ASSIGNMENT_REASONS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `ASSIGN_REASON` (VARCHAR2) **NOT NULL** – Housekeeping Assignment Reason.
- `ASSIGN_TYPE` (VARCHAR2) **NOT NULL** – Indicates Type of Assignment
- `ASSIGN_DESC` (VARCHAR2) – Housekeeping Assignment  Description.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `INSERT_USER` (NUMBER) – The user that created the record
- `INSERT_DATE` (DATE) – The date the record was created
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `ORDER_BY` (NUMBER) – Display Sequence.
- `COMMENTS` (VARCHAR2) – Free text column.
- `HOLD_MINUTES` (NUMBER) – Number of minutes for which room will be on hold for HOLD reasons.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ROOM.RESORT **constraint** OPERA.RESORT_ASSIGNMENT_REASONS.RESORT (confidence 0.9)
- OPERA.ROOM.ASSIGN_REASON **constraint** OPERA.RESORT_ASSIGNMENT_REASONS.ASSIGN_REASON (confidence 0.9)