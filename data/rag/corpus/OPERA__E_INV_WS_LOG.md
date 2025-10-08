# OPERA.E_INV_WS_LOG

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `FOLIO_TAX_SEQ_NO` (NUMBER) **NOT NULL** – Stores the sequence number from E_INV_WS_LOG_SEQ_NO.
- `REQUEST_DATE` (DATE) **NOT NULL** – The date the WS request was made.
- `DESCRIPTION` (VARCHAR2) – Detailed description for the WS call.
- `ERROR_TEXT` (VARCHAR2) – The error message returned by WS.
- `INSERT_DATE` (DATE) **NOT NULL** – The date this record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.

## Synonyms
- opera (weight 4.789999999999991)