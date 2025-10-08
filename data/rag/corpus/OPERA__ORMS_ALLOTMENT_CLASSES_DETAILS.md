# OPERA.ORMS_ALLOTMENT_CLASSES_DETAILS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property code.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `CLASS_CODE` (VARCHAR2) **NOT NULL** – User defined class code for the grouping type selected.
- `ATTRIBUTE_CODE` (VARCHAR2) **NOT NULL** – Attribute code is one of the denormalized code from main table such as market code or source code based on user's class group selection.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ORMS_ALLOTMENT_CLASSES_DETAILS.RESORT **constraint** OPERA.ORMS_ALLOTMENT_CLASSES.RESORT (confidence 0.9)
- OPERA.ORMS_ALLOTMENT_CLASSES_DETAILS.CLASS_CODE **constraint** OPERA.ORMS_ALLOTMENT_CLASSES.CLASS_CODE (confidence 0.9)