# OPERA.LM_BOOKED_ELEMENTS

## Columns
- `BOOKED_EL_ID` (NUMBER) **NOT NULL** – Booked Element ID.
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code.
- `ACT_EL_CODE` (VARCHAR2) **NOT NULL** – Activity Element Code.
- `BEGIN_TIME` (DATE) **NOT NULL** – Begin Date and Time.
- `END_TIME` (DATE) **NOT NULL** – End Date and Time.
- `STATUS` (VARCHAR2) **NOT NULL** – Begin Date and Time.
- `OUTLET_CODE` (VARCHAR2) – Outlet Code.
- `CANCEL_DATE` (DATE) – Cancel Date.
- `ORDER_BY` (NUMBER) – Display Sequence.
- `INACTIVE_DATE` (DATE) – Date the record was made inactive.
- `INSERT_DATE` (DATE) **NOT NULL** – Date the record was inserted.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who inserted this record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User who modified this record.
- `BOOKED_ACT_ID` (NUMBER) **NOT NULL** – Booked Activity ID.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.LM_BOOKED_ELEMENTS.RESORT **constraint** OPERA.LM_BOOKED_ACTIVITY.RESORT (confidence 0.9)
- OPERA.LM_BOOKED_ELEMENTS.BOOKED_ACT_ID **constraint** OPERA.LM_BOOKED_ACTIVITY.BOOKED_ACT_ID (confidence 0.9)
- OPERA.LM_BOOKED_RESOURCE.RESORT **constraint** OPERA.LM_BOOKED_ELEMENTS.RESORT (confidence 0.9)
- OPERA.LM_BOOKED_RESOURCE.BOOKED_EL_ID **constraint** OPERA.LM_BOOKED_ELEMENTS.BOOKED_EL_ID (confidence 0.9)