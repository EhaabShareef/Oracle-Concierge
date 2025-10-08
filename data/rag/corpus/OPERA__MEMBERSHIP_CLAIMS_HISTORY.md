# OPERA.MEMBERSHIP_CLAIMS_HISTORY

## Columns
- `MEMBERSHIP_CLAIM_ID` (NUMBER) **NOT NULL** – Foreign key to membership_claims
- `SEQUENCE` (NUMBER) **NOT NULL** – counter to keep track of each transaction affecting the claim
- `CLAIM_DATE` (DATE) **NOT NULL** – Date that the transaction was recorded
- `INSERT_DATE` (DATE) – System date when record got created.
- `CHAIN_CODE` (VARCHAR2) – ASP chain code.
- `COMMENTS` (VARCHAR2) – Comments on the transaction
- `INSERT_USER` (NUMBER) – Application user who created the record.
- `CLAIM_ACTIVITY` (VARCHAR2) – Code to indicate the activity ocuured in the transaction (i.e. OPEN, CLOSE)

## Synonyms
- opera (weight 4.789999999999991)