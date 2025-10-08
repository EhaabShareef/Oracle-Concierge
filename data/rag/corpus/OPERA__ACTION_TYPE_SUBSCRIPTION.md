# OPERA.ACTION_TYPE_SUBSCRIPTION

## Columns
- `EXT_SYSTEM_CODE` (VARCHAR2) **NOT NULL** – This is the external system code.
- `MODULE` (VARCHAR2) **NOT NULL** – This is the module name for which the data has changed.
- `ACTION_TYPE` (VARCHAR2) **NOT NULL** – This is the Action type of the module.
- `USER_WHERE_CLAUSE` (VARCHAR2) – This is the where clause a user can see on the business event setup form.
- `WHERE_CLAUSE` (VARCHAR2) – This is the where clause internally created for the action types subscribed.
- `FULL_OVERLAY_YN` (VARCHAR2) – This flag identifies that given Action for the module is Full Overlay for the external system or not. Used in OXI only.
- `MANDATORY_WHERE_CLAUSE` (VARCHAR2) – Mandatory where clause defined and deployed by development team. Not editable by user.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user who created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user who modified the record.
- `DATABASE_ID` (VARCHAR2) – The Database ID to which this record belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ACTION_TYPE_SUBSCRIPTION_WHERE.EXT_SYSTEM_CODE **constraint** OPERA.ACTION_TYPE_SUBSCRIPTION.EXT_SYSTEM_CODE (confidence 0.9)
- OPERA.ACTION_TYPE_SUBSCRIPTION_WHERE.MODULE **constraint** OPERA.ACTION_TYPE_SUBSCRIPTION.MODULE (confidence 0.9)
- OPERA.ACTION_TYPE_SUBSCRIPTION_WHERE.ACTION_TYPE **constraint** OPERA.ACTION_TYPE_SUBSCRIPTION.ACTION_TYPE (confidence 0.9)
- OPERA.ACTION_TYPE_SUBSCRIPTION_WHERE.DATABASE_ID **constraint** OPERA.ACTION_TYPE_SUBSCRIPTION.DATABASE_ID (confidence 0.9)
- OPERA.ACTION_TYPE_SUBSCRIPTION.MODULE **constraint** OPERA.ACTION_TYPE.MODULE (confidence 0.9)
- OPERA.ACTION_TYPE_SUBSCRIPTION.ACTION_TYPE **constraint** OPERA.ACTION_TYPE.ACTION_TYPE (confidence 0.9)
- OPERA.ACTION_TYPE_SUBSCRIPTION.EXT_SYSTEM_CODE **constraint** OPERA.EXT_SYSTEMS.CODE (confidence 0.9)