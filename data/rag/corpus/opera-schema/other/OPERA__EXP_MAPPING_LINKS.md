# OPERA.EXP_MAPPING_LINKS

## Columns
- `EXP_MAPPING_ID` (NUMBER) **NOT NULL** – Primary key, internal mapping ID.
- `MAPPING_CODE` (VARCHAR2) **NOT NULL** – Code of the export mapping type.
- `LINKED_CODE` (VARCHAR2) **NOT NULL** – Code of the configuration item to which this mapping type is linked, e.g. financial transaction code.
- `EXPORT_VALUE` (VARCHAR2) – Code to be sent in the export.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – User who last updated this record.
- `RESORT` (VARCHAR2) – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EXP_MAPPING_LINKS.EXP_MAPPING_ID **constraint** OPERA.EXP_MAPPING_CODES.EXP_MAPPING_ID (confidence 0.9)
- OPERA.EXP_MAPPING_LINKS.MAPPING_CODE **constraint** OPERA.EXP_MAPPING_CODES.MAPPING_CODE (confidence 0.9)