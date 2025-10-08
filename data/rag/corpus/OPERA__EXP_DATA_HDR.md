# OPERA.EXP_DATA_HDR

## Columns
- `EXP_DATA_ID` (NUMBER) **NOT NULL** – Primary Identifier Exp_data_Id
- `EXP_FILE_ID` (NUMBER) **NOT NULL** – Export_File_id
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `TOT_RECORDS` (NUMBER) – Totel Records exported
- `GENERATED_FILENAME` (VARCHAR2) – Genereated File name
- `GENERATED_FILEEXTN` (VARCHAR2) – Generated File Extension
- `GENERATED_FILELOC` (VARCHAR2) – Generated File Location
- `GENERATED_DATE` (DATE) **NOT NULL** – Data Geneted Date
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `INACTIVE_YN` (VARCHAR2) – Inactive Flag
- `BATCH_NUMBER` (NUMBER) – Internal
- `DATA_TO_DATE` (DATE) – To Date
- `CHECKSUM_YN` (VARCHAR2) – Indicates if the generated data contains a checksum. If a checksum value exists, no editing is allowed.
- `XML_EXP_TEMP_ID` (NUMBER) – Temporary ID used to generate xml files
- `ITERATION_BY_DATE` (NUMBER) – The iteration count of this export for the this data_from_date.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.
- `STATUS` (VARCHAR2) – If the export was started by a job then this column will hold the status of the export.
- `ERROR_TEXT` (VARCHAR2) – Stores information related to errors occurred during processing.
- `DATA_FROM_DATE` (DATE) – Date form which data to be taken for export

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EXP_DATA_XML_VALUES.EXP_DATA_ID **constraint** OPERA.EXP_DATA_HDR.EXP_DATA_ID (confidence 0.9)
- OPERA.EXP_DATA_FILE.EXP_DATA_ID **constraint** OPERA.EXP_DATA_HDR.EXP_DATA_ID (confidence 0.9)
- OPERA.EXP_DATA_HDR_RESORT.EXP_DATA_ID **constraint** OPERA.EXP_DATA_HDR.EXP_DATA_ID (confidence 0.9)
- OPERA.EXP_DATA_DTL.EXP_DATA_ID **constraint** OPERA.EXP_DATA_HDR.EXP_DATA_ID (confidence 0.9)
- OPERA.EXP_DATA_HDR.EXP_FILE_ID **constraint** OPERA.EXP_FILE_HDR.EXP_FILE_ID (confidence 0.9)