# OPERA.LM_ACTIVITY_ELEMENT

## Columns
- `ACT_EL_CODE` (VARCHAR2) **NOT NULL** – Activity Element Code.
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code.
- `ACT_TYPE` (VARCHAR2) **NOT NULL** – Activity Type.
- `ACT_DESC` (VARCHAR2) **NOT NULL** – Activity Description.
- `ACT_LONG_DESC` (VARCHAR2) – Activity Long Description.
- `INTERNAL_YN` (VARCHAR2) **NOT NULL** – Indicates if this is an Internal Activity. This is used to book time off for Resorces.
- `CUSTOMER_YN` (VARCHAR2) **NOT NULL** – Indicates this Activity will be exposed to Guests.
- `DEFAULT_DURATION` (NUMBER) – Default duration of this Activity.
- `MIN_DURATION` (NUMBER) – Minimum duration of this Activity.
- `STATUS_ON_END` (VARCHAR2) – Status at the start of this Activity.
- `INACTIVE_DATE` (DATE) – Date the record was made inactive.
- `INSERT_DATE` (DATE) **NOT NULL** – Date the record was inserted.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who inserted this record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User who modified this record.
- `ORDER_BY` (NUMBER) – Display Sequence.
- `INCR_DURATION` (NUMBER) – Incremental duration of this Activity.
- `STATUS_ON_START` (VARCHAR2) – Status at the start of this Activity.

## Synonyms
- opera (weight 4.789999999999991)