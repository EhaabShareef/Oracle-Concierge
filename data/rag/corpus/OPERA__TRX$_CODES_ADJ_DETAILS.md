# OPERA.TRX$_CODES_ADJ_DETAILS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that this record belongs to.
- `TRX_CODE` (VARCHAR2) **NOT NULL** – Transaction Code.
- `ADJUSTMENT_CODE` (VARCHAR2) **NOT NULL** – Adjustment Code applicable for the transaction code.
- `ADJ_TRX_CODE` (VARCHAR2) **NOT NULL** – Transaction code for a specific adjustment code.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `ADJUSTMENT_TYPE` (VARCHAR2) **NOT NULL** – Type of adjustment. a) Regular kind of adjustment. b) Adjustment by providing a department for service recovery. Possible values: REGULAR / SERVICE_RECOVERY

## Synonyms
- opera (weight 4.789999999999991)