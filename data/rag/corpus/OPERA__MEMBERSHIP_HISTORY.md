# OPERA.MEMBERSHIP_HISTORY

## Columns
- `MEMBERSHIP_ID` (NUMBER) **NOT NULL**
- `CHANGE_TYPE` (VARCHAR2)
- `OLD_VALUE` (VARCHAR2)
- `NEW_VALUE` (VARCHAR2)
- `DESCRIPTION` (VARCHAR2)
- `EXTRACT_BATCH_ID` (NUMBER)
- `INSERT_USER` (NUMBER)
- `INSERT_DATE` (DATE)
- `ACTION_TYPE` (VARCHAR2) – Action type
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.
- `GUID` (RAW) – Unique Row Identifier.
- `ACTION_ID` (NUMBER) – Internally generated Transaction Action Identification Number to which this record applies.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MEMBERSHIP_HISTORY.MEMBERSHIP_ID **constraint** OPERA.MEMBERSHIPS.MEMBERSHIP_ID (confidence 0.9)