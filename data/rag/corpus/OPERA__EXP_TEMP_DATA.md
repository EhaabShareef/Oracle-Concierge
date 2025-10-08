# OPERA.EXP_TEMP_DATA

## Columns
- `EXP_DATA_ID` (NUMBER) **NOT NULL** – Internal id.
- `EXP_CLOB_DATA` (CLOB) – Exported  data.
- `OXI_GROUP_ID` (NUMBER) – Uniaue number for each set of export record
- `OXI_RESORT` (VARCHAR2) – Resort for which the export is being taken
- `OXI_UPLOAD_KEY_ID` (NUMBER) – OXI Upload status table key id
- `OXI_STATUS` (VARCHAR2) – Status of this record like NEW,WAITING RESPONSE etc
- `OXI_RECORD_TYPE` (VARCHAR2)
- `OXI_FILE_NAME` (VARCHAR2)
- `OXI_INSERT_DATE` (DATE)
- `OXI_INTERFACE_ID` (VARCHAR2) – Identifies to which interface this export record belong to.
- `OXI_UPLOAD_TYPE` (VARCHAR2) – Identifies the export record type.
- `EXP_BLOB_DATA` (BLOB) – Temporary storage for the exported data.
- `EXPORT_DATE` (DATE) – Date of export.
- `BUSINESS_DATE` (DATE) – Business Date when export was done.
- `EXPORT_TYPE` (VARCHAR2) – Type of Export: BOF, GENERAL etc.
- `FILE_NAME` (VARCHAR2) – Export File Name, used by BOF to determine if file has to be appended to.
- `PMS_STATUS` (VARCHAR2) – PMS status of this record: COMPLETED or NEW.
- `RESORT` (VARCHAR2) – Property this record belongs to.
- `EXP_FILE_ID` (NUMBER) – Id of the parent record in exp_file_hdr table.
- `AUTH_KEY` (CLOB) – Authentication Key.
- `CHAIN_CODE` (VARCHAR2) – Chain code.
- `EXP_DATA_HDR_ID` (NUMBER) – ID of the parent record in EXP_DATA_HDR table.

## Synonyms
- opera (weight 4.789999999999991)