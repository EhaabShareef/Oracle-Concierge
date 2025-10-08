# OPERA.RATE$CODE_ROUT_INSTR

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `RATE_CODE` (VARCHAR2) **NOT NULL** – Rate Code.
- `TRX_CODE` (VARCHAR2) **NOT NULL** – Transaction Code.
- `PROFILE_TYPE` (VARCHAR2) **NOT NULL** – Profile Type attached to this rate code.
- `ARRANGEMENT_ID` (NUMBER) – Arrangement ID attached to this profile.
- `INACTIVE_DATE` (DATE) – Inactive date is to mark the record as if it is deleted.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RATE$CODE_ROUT_INSTR.RESORT **constraint** OPERA.RATE_HEADER.RESORT (confidence 0.9)
- OPERA.RATE$CODE_ROUT_INSTR.RATE_CODE **constraint** OPERA.RATE_HEADER.RATE_CODE (confidence 0.9)