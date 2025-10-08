# OPERA.RESORT_HK_BREAKOUT_DETAILS

## Columns
- `HK_BREAKOUT_JOB_ID` (NUMBER) **NOT NULL** – Unique ID for each breakout job.
- `DETAIL_TYPE` (VARCHAR2) **NOT NULL** – Detail Type. Valid values are: 'EXTRA_TURNDOWN_NIGHT', 'HK_CREDIT_RULE', 'HK_ISOLATED_ROOM', 'HK_ISOLATED_RATE'
- `DETAIL_VALUE` (VARCHAR2) **NOT NULL** – Value applicable for this breakout.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESORT_HK_BREAKOUT_DETAILS.HK_BREAKOUT_JOB_ID **constraint** OPERA.RESORT_HK_BREAKOUT.HK_BREAKOUT_JOB_ID (confidence 0.9)