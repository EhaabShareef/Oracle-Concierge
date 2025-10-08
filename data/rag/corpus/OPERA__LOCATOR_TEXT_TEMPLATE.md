# OPERA.LOCATOR_TEXT_TEMPLATE

## Columns
- `LOCATOR_CODE` (NUMBER) **NOT NULL** – Locator code.
- `LOCATOR_TEXT` (VARCHAR2) – Locator text.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `ORDER_BY` (NUMBER) – Display Sequence.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)