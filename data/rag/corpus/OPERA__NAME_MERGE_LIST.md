# OPERA.NAME_MERGE_LIST

## Columns
- `NAME_ID` (NUMBER) **NOT NULL** – Name Id link to name table.
- `EVALUATION_DATE` (DATE) – Date on which profile was last evaluated for merge.
- `LAST_UPDATE_DATE` (DATE) – Last date when the profile was updated that can effect merge.
- `EVALUATE_YN` (VARCHAR2) **NOT NULL** – Flag to indicate if this profile is ready for auto merge evaluation.
- `NO_OF_TIMES_EVALUATED` (NUMBER) – No of times it was picked up by merge process.
- `INSERT_DATE` (DATE) – Name Id link to name table.
- `INSERT_USER` (NUMBER) – User who created the record.
- `UPDATE_DATE` (DATE) – User who last updated the record.
- `UPDATE_USER` (NUMBER) – Date when the record was last updated.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)