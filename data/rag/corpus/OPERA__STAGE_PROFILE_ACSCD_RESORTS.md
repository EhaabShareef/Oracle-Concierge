# OPERA.STAGE_PROFILE_ACSCD_RESORTS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code.
- `RESORT_NAME_ID` (VARCHAR2) **NOT NULL** – Internal property profile id.
- `ACCESS_CD_SEQNO` (NUMBER) **NOT NULL** – Internal SeqId linked to stage_profile_access_codes
- `EXT_RESORT_CODE` (VARCHAR2) **NOT NULL** – External resort code.
- `OPERA_RESORT_CODE` (VARCHAR2) – Opera resort code.

## Synonyms
- opera (weight 4.789999999999991)