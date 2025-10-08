# OPERA.TRX$_CLASSES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `TCL_CODE` (VARCHAR2) **NOT NULL** – Class Code.
- `TCT_TYPE` (VARCHAR2) **NOT NULL** – Class type.
- `DESCRIPTION` (VARCHAR2) – Description.
- `CLASS_1_MANDATORY_YN` (VARCHAR2) – Not Used at present.
- `CLASS_2_MANDATORY_YN` (VARCHAR2) – Not Used at this point.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `RESULT_INCLUDED_IN_SUM_ARRAY` (VARCHAR2) – Three characters representing S1, S2, S3. If any of these checked in the screen, it would be 1 else it would be 0 in the column population.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.TRX_CLASS_RELATIONSHIPS.RESORT **constraint** OPERA.TRX$_CLASSES.RESORT (confidence 0.9)
- OPERA.TRX_CLASS_RELATIONSHIPS.TCL_CODE_GENERATOR **constraint** OPERA.TRX$_CLASSES.TCL_CODE (confidence 0.9)
- OPERA.TRX$_CLASSES.TCT_TYPE **constraint** OPERA.TRX_CLASS_TYPES.TCT_TYPE (confidence 0.9)