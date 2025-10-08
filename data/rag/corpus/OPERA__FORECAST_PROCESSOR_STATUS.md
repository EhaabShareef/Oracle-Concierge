# OPERA.FORECAST_PROCESSOR_STATUS

## Columns
- `SESSION_ID` (NUMBER) **NOT NULL** – Session in which forecast processor is running
- `EVENT_TYPE` (VARCHAR2) – Type of event (Reservations, Blocks, Housekeeping)
- `EVENT_ID` (VARCHAR2) – Internal
- `TIME_DEQUEUED` (DATE) **NOT NULL** – Time when the record was dequeued.

## Synonyms
- opera (weight 4.789999999999991)