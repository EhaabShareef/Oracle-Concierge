# OPERA.MEMBERSHIP_TRX_EXCEPTIONS

## Columns
- `EXP_GROUP_ID` (NUMBER) **NOT NULL** – Group if for related transactions.
- `MSG_TEXT` (VARCHAR2) – Message text for the exception.
- `CHAIN_CODE` (VARCHAR2) – ASP chain code.
- `EXCEPTION_TYPE` (VARCHAR2) **NOT NULL** – Type of exception
- `MEMBERSHIP_TRX_ID` (NUMBER) **NOT NULL** – Membership transaction id to which this record belong to.

## Synonyms
- opera (weight 4.789999999999991)