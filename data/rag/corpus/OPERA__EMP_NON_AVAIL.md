# OPERA.EMP_NON_AVAIL

## Columns
- `NAME_ID` (NUMBER) **NOT NULL** – Internal ID from NAME table
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `ABSENT_FROM` (DATE) **NOT NULL** – Date absent from
- `RETURN_ON` (DATE) – Date employee returns back
- `REASON_CODE` (VARCHAR2) **NOT NULL** – Reason Code for NON-availability
- `COMMENTS` (VARCHAR2) – Comments apart from Reason

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EMP_NON_AVAIL.RESORT **constraint** OPERA.REASONS.RESORT (confidence 0.9)
- OPERA.EMP_NON_AVAIL.REASON_CODE **constraint** OPERA.REASONS.REASON_CODE (confidence 0.9)