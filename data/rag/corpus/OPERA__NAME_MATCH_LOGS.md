# OPERA.NAME_MATCH_LOGS

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `RESORT` (VARCHAR2) – The property this record belongs to.
- `NAME_TYPE` (VARCHAR2) – Type of name this log is applied to.
- `RUN_DATE` (DATE) – Date when process was run.
- `MATCHES_FOUND` (NUMBER) – Total no of matches found.
- `PROFILES_MERGED` (NUMBER) – Number of profiles merged.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user who created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user who last updated the record.
- `LAST_MATCH_DATE` (DATE) – Date for which last match was done.
- `RULE_CODE` (VARCHAR2) – Code that identify the rule.
- `LOG_ID` (NUMBER) **NOT NULL** – Id for the log.
- `LAST_NAME_ID` (NUMBER) – Last name id processed

## Synonyms
- opera (weight 4.789999999999991)