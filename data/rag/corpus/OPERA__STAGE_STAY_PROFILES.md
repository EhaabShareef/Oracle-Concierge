# OPERA.STAGE_STAY_PROFILES

## Columns
- `STAGE_STAY_RECORD_ID` (NUMBER) **NOT NULL** – Link to stage_stay_records.
- `PMS_NAME_ID` (VARCHAR2) **NOT NULL** – Name id from external system.
- `PROFILE_ROLE` (VARCHAR2) **NOT NULL** – Represents how profile is related to the reservation.
- `PRIMARY_YN` (VARCHAR2) – To indicate which is the primary contact if multiple contacts are attached to the stay.
- `NAME_ID` (NUMBER) – OCIS name id. Also links to name table in profiles.
- `CHAIN_CODE` (VARCHAR2) – ASP chain code.

## Synonyms
- opera (weight 4.789999999999991)