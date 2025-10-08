# OPERA.FISCAL_MAPPINGS

## Columns
- `FISCAL_MAPPINGS_ID` (NUMBER) **NOT NULL** – Oracle sequence from FISCAL_MAPPINGS_SEQ
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code.
- `OPERA_COLUMN` (VARCHAR2) **NOT NULL** – The OPERA  column for this mapping.
- `MAPPING_TYPE` (VARCHAR2) **NOT NULL** – The export mapping type.
- `CONFIG_TYPE` (VARCHAR2) **NOT NULL** – The export mapping code.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who updated the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.

## Synonyms
- opera (weight 4.789999999999991)