# OPERA.LM_ACTIVITY_TYPE

## Columns
- `ACT_TYPE` (VARCHAR2) **NOT NULL** – Activity Type.
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code.
- `ACT_TYPE_DESC` (VARCHAR2) **NOT NULL** – Activity Type Description.
- `ACT_TYPE_LONG_DESC` (VARCHAR2) – Activity Type Long Description.
- `OUTLET_TYPE` (VARCHAR2) – Default Outlet Type.
- `INTERNAL_YN` (VARCHAR2) – Internal Activity Type not to be displayed to Guest.
- `TOLERANCE_DUR_CHECKIN` (NUMBER) – Tolerance duration for Checkin.
- `TOLERANCE_DUR_CHECKOUT` (NUMBER) – Tolerance duration for Checkout.
- `ORDER_BY` (NUMBER) – Display Sequence.
- `INACTIVE_DATE` (DATE) – Date the record was made inactive.
- `INSERT_DATE` (DATE) **NOT NULL** – Date the record was inserted.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who inserted this record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User who modified this record.

## Synonyms
- opera (weight 4.789999999999991)