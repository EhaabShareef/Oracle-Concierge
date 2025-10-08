# OPERA.RESORT_LOCATOR_TEXT

## Columns
- `LOCATOR_CODE` (NUMBER) **NOT NULL** – Locator code.
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `LOCATOR_TEXT` (VARCHAR2) – Locator text.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `ORDER_BY` (NUMBER) – Display Sequence.

## Synonyms
- opera (weight 4.789999999999991)