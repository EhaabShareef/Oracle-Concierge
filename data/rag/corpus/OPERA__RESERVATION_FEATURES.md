# OPERA.RESERVATION_FEATURES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Internal Reservation number.
- `PREFERENCE_SEQ_ID` (NUMBER) **NOT NULL** – Preference Sequence ID.
- `EXTERNAL_FEATURE_ID` (VARCHAR2) – Unique ID in External System.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `BASED_ON_RULE` (VARCHAR2) – Resv. Auto Attach Rule Code that added this feature.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `SOURCE` (VARCHAR2) – Stores the internal/external system that created this record.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESERVATION_FEATURES.RESORT **constraint** OPERA.RESERVATION_NAME.RESORT (confidence 0.9)
- OPERA.RESERVATION_FEATURES.RESV_NAME_ID **constraint** OPERA.RESERVATION_NAME.RESV_NAME_ID (confidence 0.9)
- OPERA.RESERVATION_FEATURES.PREFERENCE_SEQ_ID **constraint** OPERA.PREFERENCES$.PREFERENCE_SEQ_ID (confidence 0.9)
- OPERA.RESERVATION_FEATURES.RESORT **constraint** OPERA.RESV_AUTO_ATTACH_RULES.RESORT (confidence 0.9)
- OPERA.RESERVATION_FEATURES.BASED_ON_RULE **constraint** OPERA.RESV_AUTO_ATTACH_RULES.RULE_CODE (confidence 0.9)