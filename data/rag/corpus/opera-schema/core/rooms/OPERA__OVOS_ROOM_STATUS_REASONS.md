# OPERA.OVOS_ROOM_STATUS_REASONS

## Columns
- `ID` (NUMBER) – Internal ID for rotation room status reason.
- `REASON_CODE` (VARCHAR2) – Reason code for the room status.
- `INSERT_DATE` (DATE) – Date this record was created.
- `INSERT_USER` (NUMBER) – User who created this record.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The Chain code of the chain for which this record belongs to.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)