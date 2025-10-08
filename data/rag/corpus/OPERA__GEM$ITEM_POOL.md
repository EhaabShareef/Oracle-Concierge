# OPERA.GEM$ITEM_POOL

## Columns
- `ITEM_POOL_ID` (NUMBER) **NOT NULL** – Synthetic Key based on sequence ITEM_POOL_SEQ.
- `ITEM_POOL_CODE` (VARCHAR2) **NOT NULL** – User Definable Item Pool Code.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `DESCRIPTION` (VARCHAR2) – Item Pool Description.
- `ORDER_BY` (NUMBER) – Display Order.
- `INSERT_TS` (TIMESTAMP(6)) **NOT NULL** – The date/time the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `UPDATE_TS` (TIMESTAMP(6)) – The date/time the record was last modified.
- `UPDATE_USER` (NUMBER) – The user that last modified the record.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.GEM$ITEM.ITEM_POOL_ID **constraint** OPERA.GEM$ITEM_POOL.ITEM_POOL_ID (confidence 0.9)