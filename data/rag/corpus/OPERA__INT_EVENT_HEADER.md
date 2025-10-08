# OPERA.INT_EVENT_HEADER

## Columns
- `INTERFACE_ID` (VARCHAR2) **NOT NULL** – OXI Interface ID.
- `BATCH_STATE` (VARCHAR2) **NOT NULL** – State of the current batch. [N]ew or [R]eady, enforced by check constraint.
- `RESORT` (VARCHAR2) **NOT NULL** – OPERA Property code.
- `BATCH_ID` (NUMBER) **NOT NULL** – Sequence generated ID of the current batch, sequence used - reservation_action_seqno.
- `EVENT_COUNT` (NUMBER) **NOT NULL** – Total number of business events accumulated in the current batch.
- `BATCH_SIZE` (NUMBER) **NOT NULL** – Total number of consolidated events accumulated in this batch.
- `INSERT_DATE` (DATE) **NOT NULL** – Insert date.
- `EVENT_DATE` (DATE) **NOT NULL** – Timestamp when last event was received.
- `STATE_DATE` (DATE) **NOT NULL** – Timestamp when batch_state was changed.

## Synonyms
- opera (weight 4.789999999999991)