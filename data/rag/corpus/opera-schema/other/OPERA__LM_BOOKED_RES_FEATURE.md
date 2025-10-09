# OPERA.LM_BOOKED_RES_FEATURE

## Columns
- `BOOKED_RES_FEA_ID` (NUMBER) **NOT NULL** – Booked Resource Feature ID.
- `FEATURE` (VARCHAR2) **NOT NULL** – Booked Feature Code.
- `RES_TYPE` (VARCHAR2) **NOT NULL** – Resource Type.
- `RES_ID` (VARCHAR2) – Resource ID.
- `PRIORITY0_10` (NUMBER) – Booked Resource Feature Priority.
- `REQUESTED_YN` (VARCHAR2) – Indicates Requested by Guest.
- `ORDER_BY` (NUMBER) – Display Sequence.
- `INSERT_DATE` (DATE) **NOT NULL** – Date the record was inserted.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who inserted this record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User who modified this record.
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code.
- `FEATURE_TYPE` (VARCHAR2) **NOT NULL**
- `INACTIVE_DATE` (DATE) – Date the record was made inactive.
- `BOOKED_RES_ID` (NUMBER) **NOT NULL** – Booked Resource ID.

## Synonyms
- opera (weight 4.789999999999991)