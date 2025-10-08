# OPERA.NAME_LOYALTY_SEGMENTS

## Columns
- `NAME_ID` (NUMBER) **NOT NULL** – Link to Name ID.
- `LOYALTY_SEGMENT_CODE` (VARCHAR2) **NOT NULL** – SPG Loyalty Segment Code for this profile.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was updated.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who updated the record.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.NAME_LOYALTY_SEGMENTS.NAME_ID **constraint** OPERA.NAME.NAME_ID (confidence 0.9)