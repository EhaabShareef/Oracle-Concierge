# OPERA.BOF$INTERFACE

## Columns
- `BOF_INTERFACE_ID` (NUMBER) **NOT NULL** – Internal Number
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `BOF_INTERFACE_NAME` (VARCHAR2) – Name of the Interface
- `BOF_BATCH_MODE` (VARCHAR2) – Indicator to define whether the export can be run in Batch Mode or not
- `BOF_ACC_PERIOD_YN` (VARCHAR2) – Accounting Period
- `BOF_CODE1` (VARCHAR2) – Back Office Interface User-Defined codes 1-15, type=character
- `BOF_CODE2` (VARCHAR2) – Back Office Interface User-Defined codes 1-15
- `BOF_CODE3` (VARCHAR2) – Back Office Interface User-Defined codes 1-15
- `BOF_CODE4` (VARCHAR2) – Back Office Interface User-Defined codes 1-15
- `BOF_CODE5` (VARCHAR2) – Back Office Interface User-Defined codes 1-15
- `BOF_CODE6` (VARCHAR2) – Back Office Interface User-Defined codes 1-15
- `BOF_CODE7` (VARCHAR2) – Back Office Interface User-Defined codes 1-15
- `BOF_CODE8` (VARCHAR2) – Back Office Interface User-Defined codes 1-15
- `BOF_CODE9` (VARCHAR2) – Back Office Interface User-Defined codes 1-15
- `BOF_CODE10` (VARCHAR2) – Back Office Interface User-Defined codes 1-15
- `BOF_CODE14` (VARCHAR2) – Back Office Interface User-Defined codes 1-15
- `BOF_CODE15` (VARCHAR2) – Back Office Interface User-Defined codes 1-15
- `LST_CITY_TRANS_DATE` (DATE) – Last City ledger export date performed on
- `LST_REV_SEQ_NO` (NUMBER) – Last Revenue Sequence Number
- `LST_CITY_SEQ_NO` (NUMBER) – Last City Ledger sequence Number
- `BOF_ACTIVE_FLAG` (VARCHAR2) – Internal Flag to indicate which Interface is Active
- `CAN_DELETE_YN` (VARCHAR2) – Can the record be deleted Y/N
- `LST_MKT_TRANS_DATE` (DATE) – Last Market Statistics Transfer Date the export is performed on
- `LST_STA_TRANS_DATE` (DATE) – Last Daily Statistics export date performed on
- `LST_MKT_SEQ_NO` (NUMBER) – Last Market Statistics Sequence Number
- `LST_STA_SEQ_NO` (NUMBER) – Last Daily Statistics Sequence Number
- `OXI_UPLOAD_YN` (VARCHAR2) – File creation and upload done by OXI.
- `OXI_INTERFACE_ID` (VARCHAR2) – OXI interface used to create and upload the file.
- `REV_PRE_DEFINED_DELIVERY_ID` (NUMBER) – EXP_FILE_ID of the pre-defined delivery method for revenue records.
- `CITY_PRE_DEFINED_DELIVERY_ID` (NUMBER) – EXP_FILE_ID of the pre-defined delivery method for city ledger records.
- `MKT_PRE_DEFINED_DELIVERY_ID` (NUMBER) – EXP_FILE_ID of the pre-defined delivery method for market code records.
- `STA_PRE_DEFINED_DELIVERY_ID` (NUMBER) – EXP_FILE_ID of the pre-defined delivery method for statistics records.
- `LST_REV_TRANS_STATUS` (VARCHAR2) – File transfer status of the last revenue export.
- `LST_CITY_TRANS_STATUS` (VARCHAR2) – File transfer status of the last city ledger export.
- `LST_MKT_TRANS_STATUS` (VARCHAR2) – File transfer status of the last market code export.
- `LST_STA_TRANS_STATUS` (VARCHAR2) – File transfer status of the last statistics export.
- `BOF_CODE13` (VARCHAR2) – Back Office Interface User-Defined codes 1-15
- `BOF_CODE11` (VARCHAR2) – Back Office Interface User-Defined codes 1-15
- `LST_REV_TRANS_DATE` (DATE) – Last Revenue Transfer Date the export is performed on
- `BOF_CODE12` (VARCHAR2) – Back Office Interface User-Defined codes 1-15

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.BOF$TRANSLATION.BOF_INTF_CODE **constraint** OPERA.BOF$INTERFACE.BOF_INTERFACE_ID (confidence 0.9)
- OPERA.BOF$TRANSLATION.RESORT **constraint** OPERA.BOF$INTERFACE.RESORT (confidence 0.9)
- OPERA.BOF$DEF_RECORDS.RESORT **constraint** OPERA.BOF$INTERFACE.RESORT (confidence 0.9)
- OPERA.BOF$DEF_RECORDS.BOF_INTF_CODE **constraint** OPERA.BOF$INTERFACE.BOF_INTERFACE_ID (confidence 0.9)
- OPERA.BOF$DEF_RECORD_COLUMNS.BOF_INTF_CODE **constraint** OPERA.BOF$INTERFACE.BOF_INTERFACE_ID (confidence 0.9)
- OPERA.BOF$DEF_RECORD_COLUMNS.RESORT **constraint** OPERA.BOF$INTERFACE.RESORT (confidence 0.9)
- OPERA.BOF$INTSETUP.RESORT **constraint** OPERA.BOF$INTERFACE.RESORT (confidence 0.9)
- OPERA.BOF$INTSETUP.BOF_INTF_CODE **constraint** OPERA.BOF$INTERFACE.BOF_INTERFACE_ID (confidence 0.9)