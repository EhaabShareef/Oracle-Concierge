# OPERA.GDS_PROPUPD_ERROR_DETAIL

> Table stored error message received form pegasus for property update message

## Columns
- `PROPUPD_ID` (NUMBER) **NOT NULL** – Message unique id.
- `ERROR_TEXT` (VARCHAR2) – error message receive from pegasus.
- `ERROR_TYPE` (VARCHAR2) – category type for which we have received errors.
- `WARNING` (VARCHAR2) – Message is processed but any warnings received from pegasus.
- `RETRY_COUNT` (NUMBER) – retry count for message to resend.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The Chain code of the chain for which this record belongs to.
- `ERROR_ID` (VARCHAR2) – Error code received from pegasus.

## Synonyms
- opera (weight 4.789999999999991)