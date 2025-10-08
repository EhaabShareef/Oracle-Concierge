# OPERA.LAPTOP$DOWNLOAD$RECORDS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `RECORD_TYPE` (VARCHAR2) **NOT NULL** – Record Type
- `RECORD_ID` (NUMBER) **NOT NULL** – Record ID
- `ACCOUNT_ID` (NUMBER) **NOT NULL** – Company ID
- `SREP_ID` (NUMBER) **NOT NULL** – Sales Manager/Employee ID
- `BLOB_ID` (NUMBER) – Blob ID
- `RECORD_STATUS` (VARCHAR2) – Record Status
- `EXPECTED_CHECKIN` (DATE) – Expected Checkin Date
- `DOWNLOAD_DATE` (DATE) – Download Date
- `DOWNLOAD_MODE` (VARCHAR2) – Download Mode: MODIFY, VIEW

## Synonyms
- opera (weight 4.789999999999991)