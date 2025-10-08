# OPERA.INV_ITEMS_EXT_REFERENCES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `EXTERNAL_LEG_NO` (NUMBER) – Reservation leg number for Inventory Item's Parent itinerary reservations.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `EXT_REFERENCE_TYPE` (VARCHAR2) **NOT NULL** – Identifies which external system the external reference number is received from.
- `EXTERNAL_REFERENCE` (VARCHAR2) **NOT NULL** – Inventory Items Parent's external reference number.
- `PARENT_TYPE` (VARCHAR2) **NOT NULL** – Parent of Inventory Items that have been consumed in the external system: 'EXT_BLOCK', 'EXT_EVENT' or 'EXT_RESERVATION'.
- `PARENT_ID` (NUMBER) **NOT NULL** – Local ID of the Parent that consumed Inventory Items in the remote system.

## Synonyms
- opera (weight 4.789999999999991)