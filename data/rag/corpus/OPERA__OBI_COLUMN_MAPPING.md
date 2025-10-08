# OPERA.OBI_COLUMN_MAPPING

## Columns
- `BI_TABLE_NAME` (VARCHAR2) **NOT NULL** – The Table name for which the column is being mapped
- `BI_CODE` (VARCHAR2) **NOT NULL** – The mapped BI code.
- `BI_LABEL` (VARCHAR2) – The display Label for the mapped BI code.
- `OPERA_CODE` (VARCHAR2) **NOT NULL** – The opera code being mapped.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who inserted this record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date this record was inserted.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who updated this record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date this record was updated.
- `BI_DESC` (VARCHAR2) – Description for the mapped BI code.
- `OPERA_RESORT` (VARCHAR2) – The Resort if the code mapped is property specific. For Global code this will be empty.

## Synonyms
- opera (weight 4.789999999999991)