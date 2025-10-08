# OPERA.RESORT_TRANSPORTATION_PREFS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `TRANSPORT_CODE` (VARCHAR2) **NOT NULL** – Unique Transportation Code.
- `PREFERENCES_SEQ_ID` (NUMBER) **NOT NULL** – Unique Key Option Preference ID.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESORT_TRANSPORTATION_PREFS.PREFERENCES_SEQ_ID **constraint** OPERA.PREFERENCES$.PREFERENCE_SEQ_ID (confidence 0.9)
- OPERA.RESORT_TRANSPORTATION_PREFS.RESORT **constraint** OPERA.RESORT_TRANSPORTATION.RESORT (confidence 0.9)
- OPERA.RESORT_TRANSPORTATION_PREFS.TRANSPORT_CODE **constraint** OPERA.RESORT_TRANSPORTATION.TRANSPORT_CODE (confidence 0.9)