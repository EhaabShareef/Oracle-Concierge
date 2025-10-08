# OPERA.WORK_ORDERS_RESV

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `WO_NUMBER` (NUMBER) **NOT NULL** – Work order # which was created in a room wirh guests in it
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – This is the key to get all the guests' info who stayed in that room when the workorder was created

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.WORK_ORDERS_RESV.RESORT **constraint** OPERA.WORK_ORDERS.RESORT (confidence 0.9)
- OPERA.WORK_ORDERS_RESV.WO_NUMBER **constraint** OPERA.WORK_ORDERS.WO_NUMBER (confidence 0.9)