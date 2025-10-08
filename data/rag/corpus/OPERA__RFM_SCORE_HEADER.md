# OPERA.RFM_SCORE_HEADER

## Columns
- `RFM_SCORE_HDR_ID` (NUMBER) **NOT NULL** – Key to indentify the unique row.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP chain code.
- `RFM_CODE` (VARCHAR2) **NOT NULL** – Code to identify RFM record.
- `RFM_FORMULA` (VARCHAR2) **NOT NULL** – Formula to compute RFM value.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `PROCESSING_MESSAGE` (VARCHAR2) – Processing Log message.
- `EVALUATION_DATE` (DATE) – Evaluation date for the process.
- `PROCESSING_DATE` (DATE) – Date for which the process was triggered.

## Synonyms
- opera (weight 4.789999999999991)