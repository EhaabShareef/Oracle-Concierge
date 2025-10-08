# OPERA.EVENT$ITEM_DEPARTMENT

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `EVENT_ITEM_ID` (NUMBER) **NOT NULL** – Event Item ID from EVENT$ITEM
- `DEPT_ID` (VARCHAR2) **NOT NULL** – Department ID
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EVENT$ITEM_DEPARTMENT.RESORT **constraint** OPERA.DEPARTMENT.RESORT (confidence 0.9)
- OPERA.EVENT$ITEM_DEPARTMENT.DEPT_ID **constraint** OPERA.DEPARTMENT.DEPT_ID (confidence 0.9)
- OPERA.EVENT$ITEM_DEPARTMENT.CHAIN_CODE **constraint** OPERA.DEPARTMENT.CHAIN_CODE (confidence 0.9)
- OPERA.EVENT$ITEM_DEPARTMENT.EVENT_ITEM_ID **constraint** OPERA.EVENT$ITEM.EVENT_ITEM_ID (confidence 0.9)