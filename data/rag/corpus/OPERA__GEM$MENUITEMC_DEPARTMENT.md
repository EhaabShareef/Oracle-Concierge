# OPERA.GEM$MENUITEMC_DEPARTMENT

## Columns
- `MIC_ID` (NUMBER) **NOT NULL** – Menu Item Class ID.
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `DEPT_ID` (VARCHAR2) **NOT NULL** – Department ID.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.GEM$MENUITEMC_DEPARTMENT.RESORT **constraint** OPERA.DEPARTMENT.RESORT (confidence 0.9)
- OPERA.GEM$MENUITEMC_DEPARTMENT.DEPT_ID **constraint** OPERA.DEPARTMENT.DEPT_ID (confidence 0.9)
- OPERA.GEM$MENUITEMC_DEPARTMENT.CHAIN_CODE **constraint** OPERA.DEPARTMENT.CHAIN_CODE (confidence 0.9)
- OPERA.GEM$MENUITEMC_DEPARTMENT.MIC_ID **constraint** OPERA.GEM$MENUITEM_CLASS.MIC_ID (confidence 0.9)