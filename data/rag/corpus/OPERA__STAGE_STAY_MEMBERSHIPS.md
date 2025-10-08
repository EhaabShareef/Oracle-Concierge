# OPERA.STAGE_STAY_MEMBERSHIPS

## Columns
- `BASE_POINTS` (NUMBER)
- `BASE_REVENUE` (NUMBER)
- `BONUS_POINTS` (NUMBER)
- `BONUS_REVENUE` (NUMBER)
- `VALID_YN` (VARCHAR2)
- `CHAIN_CODE` (VARCHAR2) – ASP chain code.
- `MEMBERSHIP_TYPE` (VARCHAR2) **NOT NULL**
- `MEMBERSHIP_NUMBER` (VARCHAR2)
- `STAGE_STAY_RECORD_ID` (NUMBER) **NOT NULL**
- `POINTS_ELIGIBLE_YN` (VARCHAR2) – Value 'N' indicate that points will not be given for this membership. Any other value including null will be read as yes for points.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.STAGE_STAY_MEMBERSHIPS.STAGE_STAY_RECORD_ID **constraint** OPERA.STAGE_STAY_RECORDS.STAGE_STAY_RECORD_ID (confidence 0.9)