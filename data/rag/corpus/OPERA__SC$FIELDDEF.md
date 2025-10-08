# OPERA.SC$FIELDDEF

## Columns
- `FLD_ID` (NUMBER) **NOT NULL** – Field Default ID
- `TABLENAME` (VARCHAR2) **NOT NULL** – Table Name
- `FLD_NAME` (VARCHAR2) **NOT NULL** – Field Name
- `RESORT` (VARCHAR2) – The property that the record belongs to
- `ACTION` (VARCHAR2) – Action Code
- `FLD_VALUE` (VARCHAR2) – Field Value
- `FLD_FUNCTION_YN` (VARCHAR2) – Execute as Function
- `CUSTOM_YN` (VARCHAR2) – Custom Field Default
- `PARENT_YN` (VARCHAR2) – Inherit Value from Parent Record ?
- `COMPUTE_DATE_YN` (VARCHAR2) – Calculate Date
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.SC$FIELDDEF.RESORT **constraint** OPERA.RESORT.RESORT (confidence 0.9)