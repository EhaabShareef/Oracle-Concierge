# OPERA.AR$_MAILING_HISTORY

## Columns
- `RESORT` (VARCHAR2) – Property code the record was created in.
- `ACCOUNT_CODE` (NUMBER) – Account Code for which the reminder/Statement is generated for
- `SEQUENCE_ID` (NUMBER) – Internal seq ID
- `REPORT_FLAG` (VARCHAR2) – Report Flag to indicate whether the record is for Reminder Letter or Statement allowed values are REM or STMT
- `REPORT_NAME` (VARCHAR2) – Name of the Reminder Letter or the statement Name that was generated
- `INSERT_USER` (VARCHAR2) **NOT NULL** – User who created the record
- `INSERT_DATE` (VARCHAR2) **NOT NULL** – System Date/Time when record was created
- `REMINDER_LEVEL` (NUMBER)
- `GUID` (RAW) – Unique Row Identifier.

## Synonyms
- opera (weight 4.789999999999991)