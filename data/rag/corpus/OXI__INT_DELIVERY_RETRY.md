# OXI.INT_DELIVERY_RETRY

> Table to keep track of asynchronous delivery failures to retry those again.

## Columns
- `INTERFACE_ID` (VARCHAR2) **NOT NULL** – Interface ID.
- `RESORT` (VARCHAR2) **NOT NULL** – Resort code.
- `MESSAGE_ID` (NUMBER) **NOT NULL** – Unique ID of the business event failed to deliver to external system.
- `RETRY_COUNT` (NUMBER) **NOT NULL** – Number of retries attempted so far.
- `FIRST_TRY_TIME` (DATE) **NOT NULL** – Timestamp when event was originally processed.
- `LAST_TRY_TIME` (DATE) **NOT NULL** – Timestamp of last retry.
- `MODULE_NAME` (VARCHAR2) **NOT NULL** – Module name of the business event, intended as a quick reference.

## Synonyms
- opera (weight 4.789999999999991)