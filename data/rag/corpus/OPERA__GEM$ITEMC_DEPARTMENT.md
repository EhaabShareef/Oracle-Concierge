# OPERA.GEM$ITEMC_DEPARTMENT

## Columns
- `ITEMCLASS_ID` (NUMBER) **NOT NULL** – Item Class ID.
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `DEPT_ID` (VARCHAR2) **NOT NULL** – Department ID.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.GEM$ITEMC_DEPARTMENT.ITEMCLASS_ID **constraint** OPERA.GEM$ITEM_CLASS.ITEMCLASS_ID (confidence 0.9)