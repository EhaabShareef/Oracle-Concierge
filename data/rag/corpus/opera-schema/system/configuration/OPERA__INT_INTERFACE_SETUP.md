# OPERA.INT_INTERFACE_SETUP

## Columns
- `INTERFACE_ID` (VARCHAR2) **NOT NULL** – Interface ID.
- `PMS_RESORT` (VARCHAR2) **NOT NULL** – Property ID used in PMS.
- `EXTERNAL_RESORT` (VARCHAR2) **NOT NULL** – Property ID used in external systems.
- `ACTIVE_YN` (VARCHAR2) – Flag to indicate if the interface is active or not.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `IMAGE_ID` (NUMBER) – ID of the logo associated with the interface.
- `INTERFACE_TYPE` (VARCHAR2) – Type of the interface (FTCRS, HOLIDEX, etc.).
- `DELTACHANGES_YN` (VARCHAR2) – Flag to indicate if the interface uses delta or full overlay messages.
- `MESSAGE_FORMAT` (VARCHAR2) – Type of the message. (XML, TPI, AMF, etc.).
- `COLUMN_DELETE_INDICATOR` (VARCHAR2) – For delta interfaces, indicator to be used to delete information.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain to which the property belongs to
- `DELETE_CHAR_IND` (VARCHAR2) – Delete Character Indicator.
- `DELETE_NUMBER_IND` (NUMBER) – Delete Number Indicator.
- `DELETE_DATE_IND` (DATE) – Delete Date Indicator.
- `KEEPING_CHAR_IND` (VARCHAR2) – Keeping Character Indicator.
- `KEEPING_NUMBER_IND` (NUMBER) – Keeping Number Indicator.
- `KEEPING_DATE_IND` (DATE) – Keeping Date Indicator.
- `CONSUMER_NAME` (VARCHAR2) – Consumer name for the messages in OXI inbound and outbound queues.
- `MACHINE_ID` (NUMBER) – Logical id of the machine that runs the OXIHUB processor responsible for this resort (applicable for OXIHUB only).
- `SYSTEM_TYPE` (VARCHAR2) – Type of interface - copied from ext_systems.system_type for efficient querying.
- `INT_DESCRIPTION` (VARCHAR2) – Detailed information about the interface.
- `TIME_LIMIT_SEC` (NUMBER) – Maximum number of processing seconds allotted for this resort in each sweep, when null falls back to global setting (applicable for OXIHUB only).

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.INT_PARAMETERS.INTERFACE_ID **constraint** OPERA.INT_INTERFACE_SETUP.INTERFACE_ID (confidence 0.9)
- OPERA.INT_PARAMETERS.RESORT **constraint** OPERA.INT_INTERFACE_SETUP.PMS_RESORT (confidence 0.9)
- OPERA.INT_CC_DETAILS.INTERFACE_ID **constraint** OPERA.INT_INTERFACE_SETUP.INTERFACE_ID (confidence 0.9)
- OPERA.INT_CC_DETAILS.RESORT **constraint** OPERA.INT_INTERFACE_SETUP.PMS_RESORT (confidence 0.9)
- OPERA.INT_RESORT_CONV_CODES.RESORT **constraint** OPERA.INT_INTERFACE_SETUP.PMS_RESORT (confidence 0.9)
- OPERA.INT_RESORT_CONV_CODES.INTERFACE_ID **constraint** OPERA.INT_INTERFACE_SETUP.INTERFACE_ID (confidence 0.9)
- OPERA.INT_CC_DEFAULTS.INTERFACE_ID **constraint** OPERA.INT_INTERFACE_SETUP.INTERFACE_ID (confidence 0.9)
- OPERA.INT_CC_DEFAULTS.RESORT **constraint** OPERA.INT_INTERFACE_SETUP.PMS_RESORT (confidence 0.9)