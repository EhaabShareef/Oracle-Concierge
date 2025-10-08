# OPERA.PIM$DOWNLOAD$RECORDS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Requesting RESORT
- `RECORD_TYPE` (VARCHAR2) **NOT NULL** – possible values: CONTACT or ACTIVITY
- `SREP_ID` (NUMBER) **NOT NULL** – SalesRep ID
- `DOWNLOAD_MODE` (VARCHAR2) – possible values: Modify,View,Delete
- `BLOB_ID` (NUMBER) – BLOB ID from PIM$DOWNLOAD$BLOB
- `RECORD_STATUS` (VARCHAR2) – updated when record is processed
- `EXPECTED_CHECKIN` (DATE) – expected checkin-date
- `DOWNLOAD_DATE` (DATE) – Date Record was downloaded
- `PIM_ID` (VARCHAR2) – Primary Key assigned by PIM
- `RECORD_ID` (NUMBER) **NOT NULL** – Primary Key for the record type either NAME_ID or ACT_ID

## Synonyms
- opera (weight 4.789999999999991)