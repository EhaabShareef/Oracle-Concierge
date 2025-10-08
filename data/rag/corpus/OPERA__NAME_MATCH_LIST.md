# OPERA.NAME_MATCH_LIST

## Columns
- `MERGE_ID` (NUMBER) **NOT NULL** – Primary key id for the record.
- `NAME_ID1` (NUMBER) **NOT NULL** – Name id of the profile.
- `NAME_ID2` (NUMBER) **NOT NULL** – Name id of the profile.
- `MERGE_KEY` (VARCHAR2) **NOT NULL** – Composite id for merge profiles.
- `DO_NOT_MERGE_FLG` (VARCHAR2) **NOT NULL** – Flag for do not merge.
- `DO_NOT_MERGE_UID` (NUMBER) – User that flagged  do not merge.
- `MERGE_CRITERIA_RULE_CODE` (VARCHAR2) – Merge criteria rule code.
- `MATCH_DESC` (VARCHAR2) – Description of match points.
- `MATCH_POINTS` (NUMBER) – Match points computed.
- `POINTS_COMPUTED_DATE` (DATE) – Last date when points were computed.
- `RULE_CODE` (VARCHAR2) – Code that identify the rule.
- `MERGE_DIRECTION_FLG` (VARCHAR2) **NOT NULL** – Which way merge will happen.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who last updated the record.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.
- `PROCESSING_MESSAGE` (VARCHAR2) – Process message while merging.
- `USER_MESSAGE` (VARCHAR2) – User free text message.
- `DO_NOT_MERGE_DATE` (DATE) – Date when do not merge was flagged.
- `STATUS` (VARCHAR2) **NOT NULL** – Status of record.Match Points Computed(MPC) , Do not Merge(DNM), Can not Merge(CNM).

## Synonyms
- opera (weight 4.789999999999991)