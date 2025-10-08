# OPERA.MINI$HOTEL_DOWNLOAD_LOG

## Columns
- `USER_ID` (NUMBER) **NOT NULL** – Logged in user ID when the download of the mini hotel was processed.
- `RESORT` (VARCHAR2) **NOT NULL** – Property against which the mini hotel download was processed.
- `MINI_HOTEL_CODE` (VARCHAR2) **NOT NULL** – Mini-Hotel code.
- `MINI_HOTEL_DESC` (VARCHAR2) **NOT NULL** – Mini-Hotel name.
- `START_DATE` (DATE) **NOT NULL** – Mini-Hotel start date.
- `END_DATE` (DATE) **NOT NULL** – Mini-Hotel end date.
- `MESSAGE_TYPE` (VARCHAR2) **NOT NULL** – Type of message, possible values [E]rror or [W]arning.
- `INSERT_DATE` (DATE) – The date when the log record was added.
- `MESSAGE` (VARCHAR2) **NOT NULL** – Error or Warning message received when the mini hotel download was processed.

## Synonyms
- opera (weight 4.789999999999991)