# OPERA.ERROR_CODES

## Columns
- `MODULE` (VARCHAR2) **NOT NULL** – Module name for the error code.
- `REFERENCE_ID` (VARCHAR2) **NOT NULL** – Internal reference id to the respective module.
- `ERR_CODE` (VARCHAR2) **NOT NULL** – Error Code.
- `ERR_DESC` (VARCHAR2) – Error Description.
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record

## Synonyms
- opera (weight 4.789999999999991)