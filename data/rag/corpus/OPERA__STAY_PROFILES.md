# OPERA.STAY_PROFILES

## Columns
- `STAY_RECORD_ID` (NUMBER) **NOT NULL** – Link to stage_stay_records.
- `PMS_NAME_ID` (VARCHAR2) **NOT NULL** – Name id from external system.
- `PRIMARY_YN` (VARCHAR2) – To indicate which is the primary contact if multiple contacts are attached to the stay.
- `NAME_ID` (NUMBER) – OCIS name id. Also links to name table in profiles.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) – ASP chain code.
- `PROFILE_ROLE` (VARCHAR2) **NOT NULL** – Represents how profile is related to the reservation.

## Synonyms
- opera (weight 4.789999999999991)