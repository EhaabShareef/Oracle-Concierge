# OPERA.LMI_FILE_TYPE

## Columns
- `FILE_TYPE` (VARCHAR2) **NOT NULL** – Unique File Type for which the validation and import procedures are written
- `VALIDATION_PROCEDURE` (VARCHAR2) **NOT NULL** – Validation Procedure for file type
- `IMPORT_PROCEDURE` (VARCHAR2) **NOT NULL** – Import procedure for file type
- `IMPORT_PRIORITY` (NUMBER) **NOT NULL** – Import Priority for file type

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.LMI_FILES.FILE_TYPE **constraint** OPERA.LMI_FILE_TYPE.FILE_TYPE (confidence 0.9)