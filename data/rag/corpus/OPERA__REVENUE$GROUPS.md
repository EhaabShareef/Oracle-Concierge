# OPERA.REVENUE$GROUPS

## Columns
- `REV_GROUP` (VARCHAR2) **NOT NULL** – Revenue Group
- `LABEL` (VARCHAR2) – Group Name
- `DESCRIPTION` (VARCHAR2) – Group Description
- `ORDER_BY` (NUMBER) – Display Order
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `BI_BUCKET` (NUMBER) – Unique Revenue Bucket used in BI.
- `BI_LABEL` (VARCHAR2) – Revenue Bucket label used in BI.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.REVENUE$GROUPS_TRANSLATION.CHAIN_CODE **constraint** OPERA.REVENUE$GROUPS.CHAIN_CODE (confidence 0.9)
- OPERA.REVENUE$GROUPS_TRANSLATION.REV_GROUP **constraint** OPERA.REVENUE$GROUPS.REV_GROUP (confidence 0.9)
- OPERA.REVENUE$TYPES.REV_GROUP **constraint** OPERA.REVENUE$GROUPS.REV_GROUP (confidence 0.9)
- OPERA.REVENUE$TYPES.CHAIN_CODE **constraint** OPERA.REVENUE$GROUPS.CHAIN_CODE (confidence 0.9)