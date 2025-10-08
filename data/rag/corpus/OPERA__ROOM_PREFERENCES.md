# OPERA.ROOM_PREFERENCES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL**
- `ROOM` (VARCHAR2) **NOT NULL**
- `PREFERENCE_SEQ_ID` (NUMBER) **NOT NULL**
- `INSERT_USER` (NUMBER) – The user that created the record.
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified the record.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ROOM_PREFERENCES.PREFERENCE_SEQ_ID **constraint** OPERA.PREFERENCES$.PREFERENCE_SEQ_ID (confidence 0.9)