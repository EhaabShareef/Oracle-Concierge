# OPERA.ORMS_ALLOTMENT_CLASSES

## Columns
- `CLASS_CODE` (VARCHAR2) **NOT NULL** – User defined class code for the grouping type selected.
- `CLASS_DESCRIPTION` (VARCHAR2) **NOT NULL** – User defined description of class code.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `RESORT` (VARCHAR2) **NOT NULL** – Property code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ORMS_ALLOTMENT_CLASSES_DETAILS.RESORT **constraint** OPERA.ORMS_ALLOTMENT_CLASSES.RESORT (confidence 0.9)
- OPERA.ORMS_ALLOTMENT_CLASSES_DETAILS.CLASS_CODE **constraint** OPERA.ORMS_ALLOTMENT_CLASSES.CLASS_CODE (confidence 0.9)