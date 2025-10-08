# OPERA.QROOMS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belong to.
- `QUEUE_START` (DATE) – Timestamp when the reservation was placed on queue.
- `QUEUE_END` (DATE) – Timestamp when the reservation was removed from queue.
- `QUEUE_PRIORITY` (NUMBER) – Queue priority of the reservation.
- `BUSINESS_DATE` (DATE) – Property Business date when this reservation was placed on queue.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `SMS_SENT_ON` (DATE) – Last Date when a QRUSH SMS Text message was sent.
- `SMS_SENT_BY` (VARCHAR2) – Last user that sent a QRUSH SMS Text message.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Linked Reservation ID of the reservation on queue.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.QROOMS.RESORT **constraint** OPERA.RESERVATION_NAME.RESORT (confidence 0.9)
- OPERA.QROOMS.RESV_NAME_ID **constraint** OPERA.RESERVATION_NAME.RESV_NAME_ID (confidence 0.9)