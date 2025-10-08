# OPERA.HK_YCHOICE_CONFIG_HDR

## Columns
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was inserted.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this task belongs to.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `HK_YCHOICE_SPECIAL_ID` (NUMBER) **NOT NULL** – PREFERENCE_SEQ_ID for Special Request to indicate participation in Your-Choice Housekeeping.
- `MANDATORY_CLEAN_FREQ` (NUMBER) **NOT NULL** – Frequency (in days) of mandatory cleaning for reservations participating in Your-Choice Housekeeping.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.HK_YCHOICE_CONFIG_HDR.HK_YCHOICE_SPECIAL_ID **constraint** OPERA.PREFERENCES$.PREFERENCE_SEQ_ID (confidence 0.9)