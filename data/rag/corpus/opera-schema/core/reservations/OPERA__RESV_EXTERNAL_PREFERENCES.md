# OPERA.RESV_EXTERNAL_PREFERENCES

## Columns
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Reservation Name ID.
- `EXTERNAL_SYSTEM` (VARCHAR2) **NOT NULL** – External system that attached this preference to this reservation. Links to EXT_SYSTEMS.CODE.
- `INACTIVE_DATE` (DATE) – Date the record was set to inactive.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user who modified the record.
- `PREFERENCE_TYPE` (VARCHAR2) **NOT NULL** – Links to template_preferences$.preference_type.
- `PREFERENCE` (VARCHAR2) **NOT NULL** – Links to template_preferences$.preference.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)