# OPERA.STAGE_STAY_REVENUES

> Revenue information in stay.

## Columns
- `STAGE_STAY_RECORD_ID` (NUMBER) **NOT NULL**
- `TRX_DATE` (DATE) **NOT NULL**
- `REVENUE_TYPE` (VARCHAR2) **NOT NULL**
- `REVENUE_AMOUNT` (NUMBER)
- `VALID_YN` (VARCHAR2)
- `STAGE_STAY_REV_DTL_ID` (NUMBER) – Link to to stage stay rev details table.
- `CHAIN_CODE` (VARCHAR2) – ASP chain code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.STAGE_STAY_REVENUES.STAGE_STAY_RECORD_ID **constraint** OPERA.STAGE_STAY_RECORDS.STAGE_STAY_RECORD_ID (confidence 0.9)