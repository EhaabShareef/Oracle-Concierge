# OPERA.GEM$ITEM_RANGES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `ITEM_ID` (NUMBER) **NOT NULL** – Item ID of the bracelet.
- `ITEM_NUMBER_TO` (NUMBER) **NOT NULL** – Item number to range of the bracelet.
- `INACTIVE_DATE` (DATE) – Date when this record was marked as inactive.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `ITEM_NUMBER_FROM` (NUMBER) **NOT NULL** – Item number from range of the bracelet.

## Synonyms
- opera (weight 4.789999999999991)