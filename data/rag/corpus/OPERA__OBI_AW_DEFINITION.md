# OPERA.OBI_AW_DEFINITION

## Columns
- `REBUILD_YN` (VARCHAR2) – Rebuild Y/N Flag.
- `REFRESH_TS` (DATE)
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `SCHEMA_NAME` (VARCHAR2) **NOT NULL** – The schema the AW is stored in (usually OPERABI)
- `AW_NAME` (VARCHAR2) **NOT NULL** – The name of the analytic workspace (usually OPERABIAW)
- `AW_FORMAT_11G_YN` (VARCHAR2) – INDICATES IF THE ANALYTIC WORKSPACE IS IN 11G FORMAT.
- `UPDATE_USER` (NUMBER) – The user that modified the record.

## Synonyms
- opera (weight 4.789999999999991)