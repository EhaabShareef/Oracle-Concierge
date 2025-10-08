# OPERA.AI_ACTION_TYPES

## Columns
- `ACTION_DESCRIPTION` (VARCHAR2) – Description of the AI Action type.
- `ID_COLUMN` (VARCHAR2) **NOT NULL** – Primary identifier depending on the kind of action that is being recorded eg. RESV_NAME_ID, NAME_ID, ROOM etc.
- `AI_MODULE` (VARCHAR2) **NOT NULL** – OPERA AI Module this record belongs to.
- `ACTION_TYPE` (VARCHAR2) **NOT NULL** – The type of AI action being recorded.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.AI_ACTION.AI_MODULE **constraint** OPERA.AI_ACTION_TYPES.AI_MODULE (confidence 0.9)
- OPERA.AI_ACTION.ACTION_TYPE **constraint** OPERA.AI_ACTION_TYPES.ACTION_TYPE (confidence 0.9)
- OPERA.AI_ACTION.ID_COLUMN **constraint** OPERA.AI_ACTION_TYPES.ID_COLUMN (confidence 0.9)