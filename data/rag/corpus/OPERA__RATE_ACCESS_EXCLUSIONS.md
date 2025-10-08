# OPERA.RATE_ACCESS_EXCLUSIONS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL**
- `RATE_CODE` (VARCHAR2) **NOT NULL**
- `ACCESS_SOURCE_TYPE` (VARCHAR2) **NOT NULL**
- `ACCESS_SOURCE_VALUE` (VARCHAR2) **NOT NULL**
- `BEGIN_DATE` (DATE) **NOT NULL**
- `END_DATE` (DATE)
- `INACTIVE_DATE` (DATE)
- `UPDATE_USER` (NUMBER) **NOT NULL**
- `PERM_CANCEL` (VARCHAR2) – Permission to cancel reservations
- `PERM_CREATE` (VARCHAR2) – Permission to create reservations
- `INSERT_USER` (NUMBER) **NOT NULL**
- `UPDATE_DATE` (DATE) **NOT NULL**
- `INSERT_DATE` (DATE) **NOT NULL**
- `PERM_MODIFY` (VARCHAR2) – Permission to modify reservations
- `HIDE_FROM_AVAIL_YN` (VARCHAR2) – Hide(Y) / Display(N) access excluded rates in availability screen.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RATE_ACCESS_EXCLUSIONS.RESORT **constraint** OPERA.RATE_HEADER.RESORT (confidence 0.9)
- OPERA.RATE_ACCESS_EXCLUSIONS.RATE_CODE **constraint** OPERA.RATE_HEADER.RATE_CODE (confidence 0.9)