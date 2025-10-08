# OPERA.SUMMARY_REFRESH_LOG

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `LAST_REFRESH_TIME` (DATE) – The Date on which the summary table that this record applies to, was last refreshed.
- `TABLE_NAME` (VARCHAR2) **NOT NULL** – The name of the Summary Table that this record applies to.
- `PROGRAM_NAME` (VARCHAR2) – The name of the Program that refreshes the summary table that this record applies to.
- `SUCCESS_FLAG` (VARCHAR2) – A Flag to indicate the exit status of the last run of the program that this record applies to.
- `CHAIN_CODE` (VARCHAR2) – Chain code.
- `LAST_PROCESSED_KEY` (VARCHAR2) – Control Field used to identify which was the last key value  that was processed by this program.

## Synonyms
- opera (weight 4.789999999999991)