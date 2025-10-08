# OPERA.PROFILE_MERGE_RULES

## Columns
- `REGION` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `NAME_TYPE` (VARCHAR2) **NOT NULL**
- `VALIDATION_ITEM` (VARCHAR2) **NOT NULL**
- `VALIDATION_TYPE` (VARCHAR2)
- `VALIDATION_VALUE` (VARCHAR2)
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `APPLY_RULE_YN` (VARCHAR2)
- `USER_MAINTAINABLE` (VARCHAR2)
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)