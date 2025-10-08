# OPERA.LMI_IMPORT

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `IMPORT_ID` (NUMBER) **NOT NULL** – Unique ID.
- `START_DATE` (DATE) – Date when the import started.
- `ACTIVE_YN` (VARCHAR2) – Value indicates if Import is ACTIVE.
- `LOCKED_YN` (VARCHAR2) – Value indicates if any validation or import job is running on this import.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.LMI_FILES.IMPORT_ID **constraint** OPERA.LMI_IMPORT.IMPORT_ID (confidence 0.9)