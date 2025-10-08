# OPERA.RESERVATION_LOYALTY_SEGMENTS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The Property this record belongs to.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Internal reservation number.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `LOYALTY_SEGMENT_CODE` (VARCHAR2) **NOT NULL** – SPG Loyalty Segment Code for this stay.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESERVATION_LOYALTY_SEGMENTS.RESORT **constraint** OPERA.RESERVATION_NAME.RESORT (confidence 0.9)
- OPERA.RESERVATION_LOYALTY_SEGMENTS.RESV_NAME_ID **constraint** OPERA.RESERVATION_NAME.RESV_NAME_ID (confidence 0.9)