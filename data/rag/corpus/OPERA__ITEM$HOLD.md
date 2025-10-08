# OPERA.ITEM$HOLD

## Columns
- `ITEM_HOLD_ID` (NUMBER) **NOT NULL** – Unique ID from Sequence ITEM_HOLD_SEQNO.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `ITEM_ID` (NUMBER) **NOT NULL** – Item ID from GEM$ITEM table.
- `HELD_BY_TYPE` (VARCHAR2) **NOT NULL** – Possible values: EVENT or RESERVATION.
- `HELD_BY_ID` (VARCHAR2) **NOT NULL** – Contains INSTANCE ID + AUDSID.
- `BEGIN_DATE` (DATE) **NOT NULL** – Reservation Start Date/Time.
- `END_DATE` (DATE) **NOT NULL** – Reservation End Date/Time.
- `SETUP_TIME` (NUMBER) – Setup Time in minutes.
- `SETDOWN_TIME` (NUMBER) – Setdown Time in minutes.
- `QUANTITY` (NUMBER) **NOT NULL** – Number of Items held.
- `INSERT_TS` (TIMESTAMP(6)) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_TS` (TIMESTAMP(6)) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified the record.

## Synonyms
- opera (weight 4.789999999999991)