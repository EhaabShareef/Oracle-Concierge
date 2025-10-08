# OPERA.RESORT_AMENITY_LEVEL_LINKS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `AMENITY_CODE` (VARCHAR2) **NOT NULL** – Links to PREFERENCES$.PREFERENCE.
- `AMENITY_SEQ_ID` (NUMBER) **NOT NULL** – Links to PREFERENCES$.PREFERENCE_SEQ_ID.
- `AMENITY_LEVEL_CODE` (VARCHAR2) **NOT NULL** – Amenity Level Code as stored in ENTITY_DETAILS table.
- `ORDER_BY` (NUMBER) – Display Sequence.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESORT_AMENITY_LEVEL_LINKS.AMENITY_SEQ_ID **constraint** OPERA.PREFERENCES$.PREFERENCE_SEQ_ID (confidence 0.9)