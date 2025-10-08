# OPERA.RFM_NAME_CURR_SCORE

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP chain code.
- `RFM_CODE` (VARCHAR2) **NOT NULL** – Code to identify RFM record.
- `NAME_ID` (NUMBER) **NOT NULL** – Key to identify to which profile this record belongs to.
- `RFM_SCORE_DTL_ID` (NUMBER) **NOT NULL** – Key to identify the score card details.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.

## Synonyms
- opera (weight 4.789999999999991)