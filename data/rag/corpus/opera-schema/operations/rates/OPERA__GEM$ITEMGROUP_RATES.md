# OPERA.GEM$ITEMGROUP_RATES

## Columns
- `ITMG_RATE_ID` (NUMBER) **NOT NULL** – Item Group Rate ID
- `ITEMGROUP_ID` (NUMBER) **NOT NULL** – Item Group ID
- `NAME` (VARCHAR2) – Group Rate Name
- `HOURLY_YN` (VARCHAR2) – Hourly Rate
- `PRICE` (NUMBER) – Group Rate Price
- `PRICE_CODE` (VARCHAR2) – Group Rate Price Code
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.GEM$ITEMGR_TRANSLATION.ITMG_RATE_ID **constraint** OPERA.GEM$ITEMGROUP_RATES.ITMG_RATE_ID (confidence 0.9)
- OPERA.GEM$ITEMGROUP_RATES.ITEMGROUP_ID **constraint** OPERA.GEM$ITEMGROUP.ITEMGROUP_ID (confidence 0.9)