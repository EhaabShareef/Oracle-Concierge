# OPERA.ACTION_EVENT_QUEUE

## Columns
- `ACTION_TYPE` (VARCHAR2) **NOT NULL** – The action type which caused update to be queued in this table.
- `INSERT_DATE` (DATE) **NOT NULL** – Date when record was inserted.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who inserted the record.
- `KEY_ID` (NUMBER) **NOT NULL** – The ID for record being updated e.g. this could be the NAME_ID for a profile.

## Synonyms
- opera (weight 4.789999999999991)