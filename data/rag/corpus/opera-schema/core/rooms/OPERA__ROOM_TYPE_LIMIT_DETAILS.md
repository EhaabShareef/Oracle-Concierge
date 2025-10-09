# OPERA.ROOM_TYPE_LIMIT_DETAILS

## Columns
- `LIMIT_ID` (NUMBER) **NOT NULL** – FK on table room_type_limit.
- `ITEM_ID` (NUMBER) **NOT NULL** – Inventory item ID.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP chain code.
- `QUANTITY` (NUMBER) **NOT NULL** – Quantity of inventory items reserved for current limit.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ROOM_TYPE_LIMIT_DETAILS.LIMIT_ID **constraint** OPERA.ROOM_TYPE_LIMIT.LIMIT_ID (confidence 0.9)