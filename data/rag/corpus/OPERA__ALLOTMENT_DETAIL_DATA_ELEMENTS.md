# OPERA.ALLOTMENT_DETAIL_DATA_ELEMENTS

## Columns
- `OLD_VALUE` (VARCHAR2) – The Old value of the changed data element.
- `NEW_VALUE` (VARCHAR2) – The new value of the changed data element.
- `SCOPE_FROM` (DATE) – The FROM date for a scope change.
- `SCOPE_TO` (DATE) – The TO date for a scope change.
- `ALLOTMENT_HEADER_ID` (NUMBER) – Linked ID to the ALLOTMENT$HEADER table.
- `ROOM_CATEGORY` (NUMBER) – The Room Type changed for this room block.
- `DATA_ELEMENT` (VARCHAR2) **NOT NULL** – The name of the data element changed.

## Synonyms
- opera (weight 4.789999999999991)