# OPERA.EXP_MAPPING_TYPES_TEMPLATE

## Columns
- `EXP_MAPPING_ID` (NUMBER) **NOT NULL** – Primary key for this mapping type, internal ID.
- `CHAIN_CODE` (VARCHAR2) – Chain Code.
- `CONFIG_TYPE` (VARCHAR2) **NOT NULL** – Configuration item this export mapping type applies to, e.g. Financial Transaction codes (FINTRXCODES)
- `MAPPING_TYPE` (VARCHAR2) **NOT NULL** – Code for the export mapping type.
- `TYPE_DESC` (VARCHAR2) – Description of the export mapping type.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – User who last updated this record.
- `CAN_DELETE_YN` (VARCHAR2) – Can this row be deleted.
- `COMBINED_MAPPING_YN` (VARCHAR2) – Types configured with Y can be mapped via the Combined Export Mapping screen in OPERA.  User will be presented with a consolidated view of all codes.

## Synonyms
- opera (weight 4.789999999999991)