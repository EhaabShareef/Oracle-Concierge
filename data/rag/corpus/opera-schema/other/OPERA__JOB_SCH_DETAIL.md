# OPERA.JOB_SCH_DETAIL

## Columns
- `JOB_NAME_ID` (VARCHAR2) **NOT NULL** – Link ID for job.
- `TEXT_SEQ_ID` (NUMBER) **NOT NULL** – Sequence no for the detail.
- `TEXT_TYPE` (VARCHAR2) **NOT NULL** – Type of text message.
- `MESSAGE_TEXT` (VARCHAR2) – Message text.
- `MSG_LEVEL` (NUMBER) – Level of message.
- `DATE_TIME_STAMP` (TIMESTAMP(6)) – Date time stamp when the record was created.
- `TEXT_MSG_CODE` (VARCHAR2)
- `CHAIN_CODE` (VARCHAR2) – Chain code.
- `COMPLETE_PERCENT` (NUMBER) – Indicator for work done in the job.

## Synonyms
- opera (weight 4.789999999999991)