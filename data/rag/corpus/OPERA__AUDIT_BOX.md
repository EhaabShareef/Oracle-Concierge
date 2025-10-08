# OPERA.AUDIT_BOX

## Columns
- `TRX_DATE` (DATE) **NOT NULL** – Transaction Date.
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `TRX_CODE` (VARCHAR2) **NOT NULL** – Transaction Code.
- `DESCRIPTION` (VARCHAR2) – Description.
- `NO_OF_TRANS` (NUMBER) – Number of transaction for a particular transaction code.
- `ACTUAL_AMOUNT` (NUMBER) – Actual amount of the transaction
- `INPUT_ATTEMPT1` (NUMBER) – Amount during the first attempt
- `INPUT_ATTEMPT2` (NUMBER) – Amount during the second attempt
- `INPUT_ATTEMPT3` (NUMBER) – Amount during the third attempt

## Synonyms
- opera (weight 4.789999999999991)