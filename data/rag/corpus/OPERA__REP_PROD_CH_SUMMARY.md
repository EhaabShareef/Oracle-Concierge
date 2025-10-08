# OPERA.REP_PROD_CH_SUMMARY

## Columns
- `BB_ID` (NUMBER) **NOT NULL**
- `SALESMGR` (VARCHAR2)
- `RMNGHTS` (NUMBER) – Number of Room Nights in Production Period
- `RMNGHTS_CHANGE` (NUMBER) – Room Night Changes during Production Period
- `RMREVENUE` (NUMBER) – Room Revenue in Production Period
- `RMREVENUE_CHANGE` (NUMBER) – Room Revenue Changes during Production Period
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to
- `STATUSCHANGE_YN` (VARCHAR2) – Business Block Status Change
- `CHANGE_DATE` (DATE) – Date of Status Change
- `STATUS` (VARCHAR2) **NOT NULL** – Business Block Status

## Synonyms
- opera (weight 4.789999999999991)