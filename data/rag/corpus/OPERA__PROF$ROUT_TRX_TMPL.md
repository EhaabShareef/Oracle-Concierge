# OPERA.PROF$ROUT_TRX_TMPL

## Columns
- `NAME_ID` (NUMBER) **NOT NULL** – Name id for whom this Billing Instructions are attached to.
- `RESORT` (VARCHAR2) – The property that the record belongs to
- `TRX_CODE` (VARCHAR2) – Transaction code attached for this Profile as a part of Billing Instructions.
- `ARRANGEMENT_ID` (NUMBER) – Arrangement Id attached to this Profile.
- `ADD_TRX_YN` (VARCHAR2) – Internal
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `INACTIVE_DATE` (DATE) – Inactive date is to mark the record as if it is deleted.

## Synonyms
- opera (weight 4.789999999999991)