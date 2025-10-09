# OPERA.RESERVATION_ITEM_DETAILS

## Columns
- `RESERVATION_ITEM_DETAIL_ID` (NUMBER) **NOT NULL** – Primary Key from Sequence.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Reservation Name ID links to reservation_name table.
- `RESERVATION_ITEM_ID` (NUMBER) **NOT NULL** – links to reservation_items.reservation_item_id.
- `ITEM_TYPE` (VARCHAR2) **NOT NULL** – links to BRACELET_RULE_TYPES_VIEW.rule_type_code
- `ITEM_NUMBER` (NUMBER) – Item number of the bracelet.
- `ACTIVE_YN` (VARCHAR2) – Indicates if the record is active.
- `REASON_CODE` (VARCHAR2) – Reason Code for items that are manually inactivated or added.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user who modified the record.

## Synonyms
- opera (weight 4.789999999999991)