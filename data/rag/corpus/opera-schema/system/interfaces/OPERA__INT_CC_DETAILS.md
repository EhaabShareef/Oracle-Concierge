# OPERA.INT_CC_DETAILS

## Columns
- `CCD_SEQ_NO` (NUMBER) **NOT NULL** – Primary key. Generated using sequence.
- `INTERFACE_ID` (VARCHAR2) **NOT NULL** – Interface ID. References int_interface_setup table.
- `RESORT` (VARCHAR2) – The property that the record belongs to.
- `CONVERSION_CODE` (VARCHAR2) **NOT NULL** – Conversion Code. References to int_conversion_codes.
- `PMS_VALUE` (VARCHAR2) – Target value to be used during download.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `MASTER_VALUE` (VARCHAR2) – Value of the master code (if any) that the current code depends on.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `CRS_DEFAULT_YN` (VARCHAR2) – Flag to indicate if this is the defaulat to be used for uploads.
- `ACTIVE_YN` (VARCHAR2) – Flag to indicate if the conversion code is active or not.
- `EXT_VALUE` (VARCHAR2) – Target value to be used during upload.
- `PMS_DEFAULT_YN` (VARCHAR2) – Flag to identify the target value to be used during download if same values.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.INT_CC_DETAILS.INTERFACE_ID **constraint** OPERA.INT_INTERFACE_SETUP.INTERFACE_ID (confidence 0.9)
- OPERA.INT_CC_DETAILS.RESORT **constraint** OPERA.INT_INTERFACE_SETUP.PMS_RESORT (confidence 0.9)