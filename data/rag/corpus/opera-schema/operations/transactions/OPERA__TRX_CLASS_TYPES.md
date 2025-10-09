# OPERA.TRX_CLASS_TYPES

## Columns
- `TYPE_TYPE` (VARCHAR2) – Type.
- `DESCRIPTION_DESCRIPTION` (VARCHAR2) – Description
- `TCT_TYPE` (VARCHAR2) **NOT NULL** – Class type
- `DESCRIPTION` (VARCHAR2) – Description

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.TC$_GROUPS.TCT_CLASS_TYPE2 **constraint** OPERA.TRX_CLASS_TYPES.TCT_TYPE (confidence 0.9)
- OPERA.TC$_GROUPS.TCT_CLASS_TYPE1 **constraint** OPERA.TRX_CLASS_TYPES.TCT_TYPE (confidence 0.9)
- OPERA.TRX$_CLASSES.TCT_TYPE **constraint** OPERA.TRX_CLASS_TYPES.TCT_TYPE (confidence 0.9)