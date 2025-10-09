# OPERA.ORMS_OVERSELLS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property code.
- `OVERSELL_DATE` (DATE) **NOT NULL** – Date when oversell is applicable.
- `OVERSELL` (NUMBER) **NOT NULL** – No. of oversell rooms.
- `OVERRIDE_OVERSELL` (NUMBER) – User overriden oversell rooms.
- `OVERRIDE_BY` (NUMBER) – User who override the oversell.
- `OVERRIDE_DATE` (DATE) – Date when user overridden.
- `EXPIRY_DATE` (DATE) – Date when overridden oversell is expiring.
- `APPROVED_YN` (VARCHAR2) – Oversell is already approved or not?
- `APPROVED_BY` (NUMBER) – User who approved the oversell if it is manual else system user.
- `APPROVED_DATE` (DATE) – Oversell approval date and time.
- `INSERT_USER` (NUMBER) **NOT NULL** – The date the record was created.
- `INSERT_DATE` (DATE) **NOT NULL** – The user that created the record.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The date the record was modified.
- `UPDATE_DATE` (DATE) **NOT NULL** – The user that modified the record.

## Synonyms
- opera (weight 4.789999999999991)