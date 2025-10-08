# OPERA.RESORT_PROFILE_STAT_DAILY

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property code. Part of primary key.
- `STAT_DATE` (DATE) **NOT NULL** – Trunc of system date the statistics are computed for.
- `PROPERTY_PREF_CREATED_COUNT` (NUMBER) – Count of property level preferences created.
- `GLOBAL_PREF_CREATED_COUNT` (NUMBER) – Count of global level preferences created.
- `INTERNAL_NOTES_CREATED_COUNT` (NUMBER) – Internal notes created. Any state.
- `INTERNAL_NOTES_R_COUNT` (NUMBER) – Internal notes count whose state has been changed to rejected.
- `TRANSFERRED_FLG_YN` (VARCHAR2) – Flag indicating if the information was transferred.
- `INTERNAL_NOTES_AR_COUNT` (NUMBER) – Internal notes count which have been auto-rejected.
- `LAST_TRANSFERED_DATE` (DATE) – Date the information was last transfered.
- `INTERNAL_NOTES_S_COUNT` (NUMBER) – Internal notes count whose state has been changed to submitted.
- `INTERNAL_NOTES_A_COUNT` (NUMBER) – Internal notes count whose state has been changed to accepted.

## Synonyms
- opera (weight 4.789999999999991)