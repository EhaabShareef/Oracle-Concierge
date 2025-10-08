# OPERA.MEMBERSHIP_CLASS

## Columns
- `MEMBERSHIP_CLASS` (VARCHAR2) **NOT NULL** – Primary key of this table
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Descripion of membership class
- `ORDER_BY` (NUMBER) – Display sequence
- `INSERT_USER` (NUMBER) – The user that created the record
- `INSERT_DATE` (DATE) – The date the record was created
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `LOYALTY_PROGRAM_YN` (VARCHAR2) – Flag to indicate if this is a loyalty program
- `FREQUENT_FLYER_YN` (VARCHAR2) – Flag to indicate if this is a frequent flyer class
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)