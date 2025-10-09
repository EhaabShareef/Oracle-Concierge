# OPERA.ALLOTMENT_ITEMS

## Columns
- `ID` (NUMBER) **NOT NULL** – Unique ID for this record from ALLOTMENT_ITEMS_SEQNO.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `ITEM_ID` (NUMBER) **NOT NULL** – reference Item ID from GEM$ITEM table.
- `BEGIN_DATE` (DATE) – Item Inventory starts from this date.
- `END_DATE` (DATE) – Item Inventory ends on this date.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date this record was updated.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User that updated this record.
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – User that created this record.
- `ALLOTMENT_HEADER_ID` (NUMBER) **NOT NULL** – references ID from ALLOTMENT_HEADER table.
- `QUANTITY` (NUMBER) **NOT NULL** – Item quantity that is reserved on this date.

## Synonyms
- opera (weight 4.789999999999991)