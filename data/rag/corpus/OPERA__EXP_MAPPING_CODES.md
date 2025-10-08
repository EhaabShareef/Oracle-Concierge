# OPERA.EXP_MAPPING_CODES

## Columns
- `EXP_MAPPING_ID` (NUMBER) **NOT NULL** – Primary key, internal mapping ID.
- `MAPPING_CODE` (VARCHAR2) **NOT NULL** – Code for the mapping code.
- `CODE_DESC` (VARCHAR2) – Description for the mapping code.
- `DATA_TYPE` (VARCHAR2) – Data type [VARCHAR2, DATE, NUMBER]
- `SEQ_NO` (NUMBER) – Display sequence.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – User who last updated this record.
- `CAN_DELETE_YN` (VARCHAR2) – Can this row be deleted.
- `SHORT_COLUMN_TITLE` (VARCHAR2) – Short text for column headers while configuring consolidated export mapping.
- `RESORT` (VARCHAR2) – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `INSERT_DATE` (DATE) – The date the record was created.
- `USE_LOV_YN` (VARCHAR2) – Show LOV button when linking this mapping code to the configuration item.
- `LOV_NAME` (VARCHAR2) – Name of the LOV group to be used (from Screen Design)
- `REQUIRED_YN` (VARCHAR2) – The configuration item cannot be saved until a mapping for this mapping detail has been entered.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EXP_MAPPING_LINKS.EXP_MAPPING_ID **constraint** OPERA.EXP_MAPPING_CODES.EXP_MAPPING_ID (confidence 0.9)
- OPERA.EXP_MAPPING_LINKS.MAPPING_CODE **constraint** OPERA.EXP_MAPPING_CODES.MAPPING_CODE (confidence 0.9)