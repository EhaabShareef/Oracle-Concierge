# OPERA.REASONS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `REASON_CODE` (VARCHAR2) **NOT NULL** – Reason code (part of the PK along with resort)
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Description of the reason code
- `STATUS_CODE` (VARCHAR2) **NOT NULL** – Status to which the work order should change when this reason is attached to a work order.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.REASONS.RESORT **constraint** OPERA.STATUS$CODE.RESORT (confidence 0.9)
- OPERA.REASONS.STATUS_CODE **constraint** OPERA.STATUS$CODE.STATUS_CODE (confidence 0.9)
- OPERA.EMP_NON_AVAIL.RESORT **constraint** OPERA.REASONS.RESORT (confidence 0.9)
- OPERA.EMP_NON_AVAIL.REASON_CODE **constraint** OPERA.REASONS.REASON_CODE (confidence 0.9)
- OPERA.WORK_ORDERS.RESORT **constraint** OPERA.REASONS.RESORT (confidence 0.9)
- OPERA.WORK_ORDERS.REASON_CODE **constraint** OPERA.REASONS.REASON_CODE (confidence 0.9)