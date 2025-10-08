# OPERA.IFC_MESSAGES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `MACHINE` (VARCHAR2) – Workstation name.
- `ROW_ID` (NUMBER) – Row_id number from ifc_ctrl.
- `PRIORITY` (NUMBER) – Number indicating type of message.
- `OPERATION` (VARCHAR2) – Text describing the type of control operation.
- `INSERT_DATE` (DATE) – DateTime stamp when this message was inserted.
- `IFC_FKT_LOGO` (VARCHAR2) – FKT Logo recognized by IFC8
- `CONTROL_YN` (VARCHAR2) – Y/N. The value will be Y if it is a control message.
- `EXPIRY_TIME` (DATE) – Expiration time for the message.
- `MESSAGE` (CLOB) – Message commmand to sent to IFC.
- `SEQ_NUM` (NUMBER) – Sequence number needed for unique records.
- `DBF_LOGO` (VARCHAR2) – Database name.
- `REQUEST_ID` (VARCHAR2) – Request Id for the corresponding message. This could be used to send a response to OPERA.

## Synonyms
- opera (weight 4.789999999999991)