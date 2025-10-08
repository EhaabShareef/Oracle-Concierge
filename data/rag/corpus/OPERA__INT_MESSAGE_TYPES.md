# OPERA.INT_MESSAGE_TYPES

> Stores the message types used by OXI and their attributes.

## Columns
- `MESSAGE_TYPE` (VARCHAR2) **NOT NULL** – Type of the message.
- `DATA_MART_YN` (VARCHAR2) **NOT NULL** – Whether this message used for datamart information exchange.
- `MAINTAIN_ORDER_YN` (VARCHAR2) **NOT NULL** – Whether this message is sensitive to the order in which it is processed, i.e. whether to ensure FIFO processing.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date and time when this record is updated.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who created this record.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User who updated this record.
- `PRIORITY` (NUMBER) **NOT NULL** – Priority of the message.
- `INSERT_DATE` (DATE) **NOT NULL** – Date and time when this record is created.

## Synonyms
- opera (weight 4.789999999999991)