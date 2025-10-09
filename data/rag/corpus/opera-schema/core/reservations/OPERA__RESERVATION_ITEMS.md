# OPERA.RESERVATION_ITEMS

## Columns
- `RESERVATION_ITEM_ID` (NUMBER) **NOT NULL** – Primary Key from Sequence.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Reservation Name ID links to Reservation_Name table.
- `PRODUCT_CODE` (VARCHAR2) – Product code, if the item was inserted via an inventory package.
- `RATE_CODE` (VARCHAR2) – Rate code, if the item was inserted via a rate code.
- `ALLOTMENT_HEADER_ID` (NUMBER) – Allotment ID, if the item was inserted via a Business Block.
- `ITEM_ID` (NUMBER) **NOT NULL** – Item ID of the item attached to the reservation.
- `BEGIN_DATE` (DATE) **NOT NULL** – Start Date for which the inventory item is attached.
- `END_DATE` (DATE) **NOT NULL** – End Date until the inventory item is attached.
- `QUANTITY` (NUMBER) – Quantity of the inventory item attached.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `WELCOME_OFFER_YN` (VARCHAR2) – Indicates if this inventory item is linked to a welcome offer.
- `BASED_ON_RULE` (VARCHAR2) – Resv. Auto Attach Rule Code that added this item.
- `RESERVATION_PRODUCT_ID` (NUMBER) – Links to RESERVATION_PRODUCTS.RESERVATION_PRODUCT_ID.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESERVATION_ITEMS.RESORT **constraint** OPERA.RESERVATION_NAME.RESORT (confidence 0.9)
- OPERA.RESERVATION_ITEMS.RESV_NAME_ID **constraint** OPERA.RESERVATION_NAME.RESV_NAME_ID (confidence 0.9)
- OPERA.RESERVATION_ITEMS.RESORT **constraint** OPERA.RESV_AUTO_ATTACH_RULES.RESORT (confidence 0.9)
- OPERA.RESERVATION_ITEMS.BASED_ON_RULE **constraint** OPERA.RESV_AUTO_ATTACH_RULES.RULE_CODE (confidence 0.9)