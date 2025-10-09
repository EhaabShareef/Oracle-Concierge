# OPERA.MEMBERSHIP_TRX_EXCEPTION_LOG

> This table stores the process message log for the exceptions

## Columns
- `MEMBERSHIP_TRX_ID` (NUMBER) **NOT NULL** – Membership transaction id to which this record belong to.
- `EXCEPTION_TYPE` (VARCHAR2) **NOT NULL** – Type of exception.
- `RELATED_TRX_ID` (NUMBER) **NOT NULL** – Transaction id again which the main transaction is evaluated.
- `PROCESSING_MSG` (VARCHAR2) – Processing message text for the user.
- `CHAIN_CODE` (VARCHAR2) – ASP chain code.

## Synonyms
- opera (weight 4.789999999999991)