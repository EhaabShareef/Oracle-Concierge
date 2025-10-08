# OPERA.AI_ROOM_ASSIGNMENT_LOG

## Columns
- `LOG_ID` (NUMBER) **NOT NULL** – Unique log ID generated for each entry.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `BUSINESS_DATE` (DATE) – The business date when this record was inserted.
- `MSG_TYPE` (VARCHAR2) – Type of the message.
- `MSG_TEXT` (VARCHAR2) – The message content.
- `INSERT_DATE` (DATE) **NOT NULL** – The date this record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created this record.
- `RUN_ID` (NUMBER) – Unique ID generated for each run of the AI Room Assignment workflow. This ID stays the same for all logs inserted for a particular run.

## Synonyms
- opera (weight 4.789999999999991)