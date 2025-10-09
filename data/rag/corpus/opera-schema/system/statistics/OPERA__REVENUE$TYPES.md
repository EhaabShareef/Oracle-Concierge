# OPERA.REVENUE$TYPES

## Columns
- `REV_TYPE` (VARCHAR2) **NOT NULL** – Revenue Type
- `REV_GROUP` (VARCHAR2) **NOT NULL** – Revenue Group
- `DESCRIPTION` (VARCHAR2) – Revenue Type Description
- `ORDER_BY` (NUMBER) – Display Order
- `FB_CLASS` (VARCHAR2) – F=Food, B=Beverage Type
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `VAT` (NUMBER) – VAT % to calculate Net Catering Revenues.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.REVENUE$TYPES$DETAILS.REV_TYPE **constraint** OPERA.REVENUE$TYPES.REV_TYPE (confidence 0.9)
- OPERA.REVENUE$TYPES$DETAILS.CHAIN_CODE **constraint** OPERA.REVENUE$TYPES.CHAIN_CODE (confidence 0.9)
- OPERA.REVENUE$TYPES_TRANSLATION.REV_TYPE **constraint** OPERA.REVENUE$TYPES.REV_TYPE (confidence 0.9)
- OPERA.REVENUE$TYPES_TRANSLATION.CHAIN_CODE **constraint** OPERA.REVENUE$TYPES.CHAIN_CODE (confidence 0.9)
- OPERA.REVENUE$TYPES.REV_GROUP **constraint** OPERA.REVENUE$GROUPS.REV_GROUP (confidence 0.9)
- OPERA.REVENUE$TYPES.CHAIN_CODE **constraint** OPERA.REVENUE$GROUPS.CHAIN_CODE (confidence 0.9)