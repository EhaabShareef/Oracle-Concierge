# OPERA.NIGHT_AUDIT$_PROCEDURES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `NA_ID` (NUMBER) **NOT NULL** – Sequence to identify the entry.
- `DATE3` (DATE) – Third Date on which the Procedure/ Report needs to be executed. This is applicable when the user selects the option to execute a Procedure/ Report on selected dates.
- `DATE2` (DATE) – Second Date on which the Procedure/ Report needs to be executed. This is applicable when the user selects the option to execute a Procedure/ Report on selected dates.
- `OUTPUT_FILE` (VARCHAR2) – Output File Name.
- `BEFORE_INCOME_AUDIT_YN` (VARCHAR2) – Whether the Procedure / Report needs to be executed before the income audit or  after.
- `ACTIVE_YN` (VARCHAR2) – Action / Inactive.
- `PRINT_YN` (VARCHAR2) – Print Flag.
- `FILE_YN` (VARCHAR2) – Output to file flag.
- `SCREEN_YN` (VARCHAR2) – Output to Screen flag.
- `REPORT_PROCEDURE_FLAG` (VARCHAR2) – Distinguish Report from Procedure.
- `LIST_NAME` (VARCHAR2) – User given name to the Procedure / Report.
- `NA_SEQUENCE` (NUMBER) – Sequence to be followed while executing the procedures during night audit.
- `PROCEDURE_NAME` (VARCHAR2) – Procedure Name .
- `MODULE_ID` (NUMBER) – Module ID.
- `COPIES` (NUMBER) – Number of copies of the report to be printed.
- `MANDATORY_YN` (VARCHAR2) – Indicates whether the procedure is mandatory.
- `SPOOL_NAME` (VARCHAR2) – Stores the name of the spooler to send output to.
- `DISPLAY_YN` (VARCHAR2) – Display Procedure / Report
- `FILE_FORMAT` (VARCHAR2) – File format in which the End of Day reports will be generated
- `DEVICEDRIVER` (VARCHAR2) – Device Driver for Output to File
- `BACKUP_ACTIVE_YN` (VARCHAR2) – Internal. Used to backup active_yn column before multiple end of days.
- `CHAIN_CODE` (VARCHAR2) – Chain code.
- `FREQUENCY` (VARCHAR2) – Frequency of the Procedure / Report.
- `WHEN_TO_EXECUTE` (VARCHAR2) – Days/ Dates on which the Procedure/ Report needs to be executed.
- `DATE1` (DATE) – First Date on which the Procedure/ Report needs to be executed. This is applicable when the user selects the option to execute a Procedure/ Report on selected dates.
- `DATE4` (DATE) – Fourth Date on which the Procedure/ Report needs to be executed. This is applicable when the user selects the option to execute a Procedure/ Report on selected dates.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.NIGHT_AUDIT$_PROCEDURES.MODULE_ID **constraint** OPERA.APP$_MODULES.MODULE_ID (confidence 0.9)
- OPERA.NIGHT_AUDIT$_PROCEDURES.RESORT **constraint** OPERA.RESORT.RESORT (confidence 0.9)