# OPERA.GEM$ITEM_DEPARTMENT

## Columns
- `ITEM_ID` (NUMBER) **NOT NULL** – Item ID
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `DEPT_ID` (VARCHAR2) **NOT NULL** – Department ID
- `TRACE_TEXT` (VARCHAR2) – Trace text for this department.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.GEM$ITEM_DEPARTMENT.RESORT **constraint** OPERA.DEPARTMENT.RESORT (confidence 0.9)
- OPERA.GEM$ITEM_DEPARTMENT.DEPT_ID **constraint** OPERA.DEPARTMENT.DEPT_ID (confidence 0.9)
- OPERA.GEM$ITEM_DEPARTMENT.CHAIN_CODE **constraint** OPERA.DEPARTMENT.CHAIN_CODE (confidence 0.9)
- OPERA.GEM$ITEM_DEPARTMENT.ITEM_ID **constraint** OPERA.GEM$ITEM.ITEM_ID (confidence 0.9)
- OPERA.GEM$ITEM_DEPARTMENT.RESORT **constraint** OPERA.GEM$ITEM.RESORT (confidence 0.9)