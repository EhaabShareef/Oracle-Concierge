# OPERA.MEMBERSHIP_BENEFITS

## Columns
- `MEMBERSHIP_ID` (NUMBER) **NOT NULL** – Link to memberships table.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP Chain code.
- `MEMBERSHIP_TYPE` (VARCHAR2) **NOT NULL** – Link to memberships table.
- `BENEFIT_CODE` (VARCHAR2) **NOT NULL** – Link to benefit code.
- `INSERT_DATE` (DATE) – Date of creation.
- `INSERT_USER` (NUMBER) – User id who created the record.
- `UPDATE_DATE` (DATE) – Last date of update.
- `UPDATE_USER` (NUMBER) – User id who last updated the record.
- `PROCESSING_MSG` (VARCHAR2) – Processing message.
- `INACTIVE_DATE` (DATE) – Inactive date

## Synonyms
- opera (weight 4.789999999999991)