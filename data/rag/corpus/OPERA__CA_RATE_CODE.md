# OPERA.CA_RATE_CODE

## Columns
- `CA_ID` (NUMBER) **NOT NULL**
- `RATE_CODE` (VARCHAR2) **NOT NULL**
- `DESCRIPTION` (VARCHAR2)
- `INSERT_DATE` (DATE) **NOT NULL** – The date this record was inserted.
- `UPDATE_DATE` (DATE) **NOT NULL** – The last date this record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who last modified this record.
- `INACTIVE_DATE` (DATE) – The date this record becomes inactive.
- `RESORT` (VARCHAR2) – Resort ID defined for this corporate agreements rate code
- `REGION` (VARCHAR2) – Region ID defined for this corporate agreements rate code
- `DISTRIBUTED_YN` (VARCHAR2)
- `APPLY_RATE_YN` (VARCHAR2) – Apply Rates Y/N.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who inserted  this record.

## Synonyms
- opera (weight 4.789999999999991)