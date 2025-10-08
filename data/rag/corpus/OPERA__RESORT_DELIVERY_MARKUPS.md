# OPERA.RESORT_DELIVERY_MARKUPS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `DELIVERY_TYPE` (VARCHAR2) **NOT NULL** – Deliver Type. Possible values: CONFIRMATION
- `MARKUP_TYPE` (VARCHAR2) **NOT NULL** – MarkUp Type.Possible values: GOOGLENOW
- `MARKUP_SCRIPT` (VARCHAR2) – MarkUp script text.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)