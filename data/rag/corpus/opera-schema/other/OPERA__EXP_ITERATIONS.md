# OPERA.EXP_ITERATIONS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `EXPORT_TYPE` (VARCHAR2) **NOT NULL** – Type of export. Maps to field export_type in table exp_file_hdr.
- `BUSINESS_DATE` (DATE) **NOT NULL** – Date of the export.
- `ITERATION` (NUMBER) – Number of iterations done for this export on this date.
- `INSERT_DATE` (DATE) – First iteration date.
- `INSERT_USER` (NUMBER) – User who created this record.
- `UPDATE_DATE` (DATE) – Last iteration date.
- `UPDATE_USER` (NUMBER) – User who last updated this record.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)