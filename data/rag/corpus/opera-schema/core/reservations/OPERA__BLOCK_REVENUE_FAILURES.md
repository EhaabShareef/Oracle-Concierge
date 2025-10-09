# OPERA.BLOCK_REVENUE_FAILURES

## Columns
- `EVENT_TYPE` (VARCHAR2) **NOT NULL** – Type of event (Reservations, Blocks, Houskeeping).
- `EVENT_ID` (VARCHAR2) **NOT NULL** – Internal ID.
- `ERROR_MESSAGE` (VARCHAR2) **NOT NULL** – Message why the action failed.
- `TIME_FAILED` (DATE) **NOT NULL** – Time at which the record failed.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.
- `GUID` (RAW) – Unique Row Identifier.

## Synonyms
- opera (weight 4.789999999999991)