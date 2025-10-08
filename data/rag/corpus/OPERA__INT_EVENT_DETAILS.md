# OPERA.INT_EVENT_DETAILS

> Detail table for storing consolidated business events collected by OXI.

## Columns
- `BATCH_ID` (NUMBER) **NOT NULL** – Id of the current batch, references to int_event_header.batch_id.
- `MODULE` (VARCHAR2) **NOT NULL** – Module name of the current event, enforced by check constraint.
- `UPDATE_COUNT` (NUMBER) **NOT NULL** – Number of updates received for the current consolidated event.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `INSERT_DATE` (DATE) **NOT NULL** – Insert date.
- `UPDATE_DATE` (DATE) **NOT NULL** – Update date.
- `ACTION_ID` (NUMBER) **NOT NULL** – Action instance id of the consolidate business event, this is not inherited from the original event received, instead regenerated.
- `PRIMARY_KEY` (VARCHAR2) **NOT NULL** – Primary key of the consolidate business event, format varies from module to module.

## Synonyms
- opera (weight 4.789999999999991)