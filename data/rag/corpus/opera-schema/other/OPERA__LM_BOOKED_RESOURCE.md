# OPERA.LM_BOOKED_RESOURCE

## Columns
- `BOOKED_RES_ID` (NUMBER) **NOT NULL** – Booked Resource ID.
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code.
- `BOOKED_ACT_ID` (NUMBER) **NOT NULL** – Booked Activity ID.
- `BOOKED_EL_ID` (NUMBER) – Booked Activity Element ID.
- `RES_TYPE` (VARCHAR2) **NOT NULL** – Resource Type.
- `RES_ID` (VARCHAR2) – Resource ID.
- `PRICE` (NUMBER) **NOT NULL** – Price of this Resource.
- `QTY` (NUMBER) **NOT NULL** – Quantity.
- `PRIORITY0_10` (NUMBER) **NOT NULL** – Requested priority of the Booked Resource.
- `ADDON_YN` (VARCHAR2) – Indicates if this Resource is an Addon.
- `TRX_NO` (NUMBER) – Posted Financial Transaction ID.
- `ORDER_BY` (NUMBER) – Display Sequence.
- `INACTIVE_DATE` (DATE) – Date the record was made inactive.
- `INSERT_DATE` (DATE) **NOT NULL** – Date the record was inserted.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who inserted this record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User who modified this record.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.LM_BOOKED_RESOURCE.RESORT **constraint** OPERA.LM_BOOKED_ELEMENTS.RESORT (confidence 0.9)
- OPERA.LM_BOOKED_RESOURCE.BOOKED_EL_ID **constraint** OPERA.LM_BOOKED_ELEMENTS.BOOKED_EL_ID (confidence 0.9)