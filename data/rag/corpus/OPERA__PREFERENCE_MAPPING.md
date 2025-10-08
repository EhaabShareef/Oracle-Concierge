# OPERA.PREFERENCE_MAPPING

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `MAPPED_PREFERENCE_RESORT` (VARCHAR2) – Resort the mapped preference belongs to. Can be NULL to indicate a global code.
- `PREFERENCE_TYPE` (VARCHAR2) **NOT NULL** – Preference Group or Type.
- `MAPPED_PREFERENCE` (VARCHAR2) **NOT NULL** – Mapped Preference Code.
- `PREFERENCE` (VARCHAR2) **NOT NULL** – Preference Code.
- `MAPPED_PREFERENCE_TYPE` (VARCHAR2) **NOT NULL** – Group or Type of mapped preference code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.PREFERENCE_MAPPING.MAPPED_PREFERENCE **constraint** OPERA.PREFERENCES$.PREFERENCE (confidence 0.9)
- OPERA.PREFERENCE_MAPPING.PREFERENCE **constraint** OPERA.PREFERENCES$.PREFERENCE (confidence 0.9)
- OPERA.PREFERENCE_MAPPING.PREFERENCE_TYPE **constraint** OPERA.PREFERENCES$.PREFERENCE_TYPE (confidence 0.9)
- OPERA.PREFERENCE_MAPPING.RESORT **constraint** OPERA.PREFERENCES$.RESORT (confidence 0.9)
- OPERA.PREFERENCE_MAPPING.MAPPED_PREFERENCE_RESORT **constraint** OPERA.PREFERENCES$.RESORT (confidence 0.9)
- OPERA.PREFERENCE_MAPPING.MAPPED_PREFERENCE_TYPE **constraint** OPERA.PREFERENCES$.PREFERENCE_TYPE (confidence 0.9)
- OPERA.PREFERENCE_MAPPING.CHAIN_CODE **constraint** OPERA.PREFERENCES$.CHAIN_CODE (confidence 0.9)