# OPERA.TEMP_NA_REPORTS

## Columns
- `SESSION_ID` (NUMBER) – Session id to identify the session that is printing the Night audit reports.
- `MODULE_ID` (NUMBER) – Module Id.
- `ACTIVE_YN` (VARCHAR2) – Identifies whether the report is active.
- `BEFORE_IA_FLAG` (VARCHAR2) – Indicates whether the report needs to be printed Before / After the Income Aduit.
- `TRACE_YN` (VARCHAR2) – Does a trace needs to be created for this report during the End of Day.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)