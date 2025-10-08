# OPERA.FORECAST_PROCESSOR_FAILURES

## Columns
- `EVENT_ID` (VARCHAR2) **NOT NULL** – Internal
- `ERROR_MESSAGE` (VARCHAR2) **NOT NULL** – Message as to why the action failed
- `TIME_FAILED` (DATE) **NOT NULL** – Time at which the record failed
- `EVENT_PARAMETERS` (VARCHAR2)
- `EVENT_TYPE` (VARCHAR2) **NOT NULL** – Type of event (Reservations, Blocks, Houskeeping)

## Synonyms
- opera (weight 4.789999999999991)