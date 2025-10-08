# OPERA.RFM_SCORE_DETAILS

## Columns
- `RFM_SCORE_DTL_ID` (NUMBER) **NOT NULL** – Primary Key to identify the record.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `RFM_SCORE_HDR_ID` (NUMBER) **NOT NULL** – Key to indentify the header record.
- `NAME_ID` (NUMBER) **NOT NULL** – Key to identify to which profile this record belongs to.
- `NAME_SCORE` (NUMBER) – Scorecomputed for the profile.
- `PROCESSING_MESSAGE` (VARCHAR2) – Processing log message.
- `PROCESSING_DATE` (DATE) – Date for which the process was triggered.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)