# OPERA.AWARD_RATE_CODES

## Columns
- `AWARD_SEQ_ID` (NUMBER) **NOT NULL** – Award Sequence ID.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `AWARD_CODE` (VARCHAR2) **NOT NULL** – Award Code.
- `RATE_CODE` (VARCHAR2) – Rate Code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.AWARD_RATE_CODES.AWARD_SEQ_ID **constraint** OPERA.AWARDS.AWARD_SEQ_ID (confidence 0.9)