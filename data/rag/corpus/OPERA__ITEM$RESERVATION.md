# OPERA.ITEM$RESERVATION

## Columns
- `ITEM_RESV_ID` (NUMBER) **NOT NULL** – Unique ID from Sequence ITEM_RESERVATION_SEQNO.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `ITEM_ID` (NUMBER) **NOT NULL** – Item ID from GEM$ITEM table.
- `RESERVED_BY` (VARCHAR2) **NOT NULL** – possible values: EVENT or RESERVATION.
- `RESERVED_BY_ID` (NUMBER) **NOT NULL** – contains either Event ID or Reservation Name ID.
- `RESOURCE_ID` (NUMBER) **NOT NULL** – contains either Event Item ID or Reservation Package ID.
- `BEGIN_DATE` (DATE) **NOT NULL** – Reservation Start Date/Time includes setup time.
- `END_DATE` (DATE) **NOT NULL** – Reservation End Date/Time includes setdown time.
- `SETUP_TIME` (NUMBER) – Setup Time in minutes.
- `SETDOWN_TIME` (NUMBER) – Setdown Time in minutes.
- `QUANTITY` (NUMBER) **NOT NULL** – Number of Items reserved.
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was created.
- `DEDUCT_INVENTORY_YN` (VARCHAR2) – Indicates if the item deducts from inventory or not.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date this record was updated.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User that updated this record.
- `INSERT_USER` (NUMBER) **NOT NULL** – User that created this record.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ITEM$RESERVATION.ITEM_ID **constraint** OPERA.GEM$ITEM.ITEM_ID (confidence 0.9)
- OPERA.ITEM$RESERVATION.RESORT **constraint** OPERA.GEM$ITEM.RESORT (confidence 0.9)