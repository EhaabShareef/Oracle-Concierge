# OPERA.MANUAL_POST_COVERS

## Columns
- `TRX_CODE` (VARCHAR2) **NOT NULL** – Transaction code for which covers of this record applies.
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `COVERS` (NUMBER) **NOT NULL** – Manual covers.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `RESORT` (VARCHAR2) **NOT NULL** – The property for which covers of this record belongs to.
- `DT` (DATE) **NOT NULL** – The date for which covers of this record applies.

## Synonyms
- opera (weight 4.789999999999991)