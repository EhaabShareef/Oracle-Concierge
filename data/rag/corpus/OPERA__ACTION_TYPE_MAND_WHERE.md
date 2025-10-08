# OPERA.ACTION_TYPE_MAND_WHERE

> SID table to store the mandatory where clauses defined by development. Copied to ACTION_TYPE_SUBSCRIPTION to evaluate during BE processing.

## Columns
- `EXT_SYSTEM_CODE` (VARCHAR2) **NOT NULL** – This is the name of the external system code.
- `MODULE` (VARCHAR2) **NOT NULL** – This is the name of the module which the data has changed.
- `ACTION_TYPE` (VARCHAR2) **NOT NULL** – This is the Action type of the module.
- `MANDATORY_WHERE_CLAUSE` (VARCHAR2) – Mandatory where clause defined and deployed by development team. Not editable by user.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ACTION_TYPE_MAND_WHERE.EXT_SYSTEM_CODE **constraint** OPERA.EXT_SYSTEMS.CODE (confidence 0.9)
- OPERA.ACTION_TYPE_MAND_WHERE.MODULE **constraint** OPERA.ACTION_TYPE.MODULE (confidence 0.9)
- OPERA.ACTION_TYPE_MAND_WHERE.ACTION_TYPE **constraint** OPERA.ACTION_TYPE.ACTION_TYPE (confidence 0.9)