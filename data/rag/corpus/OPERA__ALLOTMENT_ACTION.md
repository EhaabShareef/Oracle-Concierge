# OPERA.ALLOTMENT_ACTION

## Columns
- `IP_ADDRESS` (VARCHAR2) – IP Address of the client.
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `ALLOTMENT_HEADER_ID` (NUMBER) **NOT NULL** – Unique ID for Allotment.
- `ACTION_ID` (NUMBER) **NOT NULL** – System generated Action Id
- `ACTION_DESC` (VARCHAR2) – Action Description
- `MACHINE` (VARCHAR2) – Machine from where the action was performed in the system
- `TERMINAL` (VARCHAR2) – Workstation from where the action was performed in the system
- `INSERT_USER` (NUMBER) – The user that created the record
- `INSERT_DATE` (DATE) – The date the record was created
- `LAPTOP_CHANGE` (NUMBER) – Laptop Change Indicator
- `PARENT_ACTION_ID` (NUMBER) – Stores the parent Action ID for grouped Allotment Actions
- `MODULE` (VARCHAR2) – Contains the module name that triggered this action
- `CHILD_PRIMARY_ID` (VARCHAR2) – Contains linking ID to a child table of Allotment_Header as defined by ACTION_TYPE.
- `CHAIN_CODE` (VARCHAR2) – Chain code.
- `CHANGE_DATE` (DATE) – Contains the latest Business Date when changes have occured.
- `EXT_PROCESSED_SYSTEM` (VARCHAR2) – Stores a comma delimited list of external system codes for an enqueued message by the BE processor.
- `EXT_MESSAGE_FAILURE_REASON` (VARCHAR2) – Contains the reason for suppressing the BE on OPERA side.
- `EXT_MESSAGE_STATUS` (VARCHAR2) – Contains the current message status: FAILED or SUCCESS.
- `CALL_STACK` (VARCHAR2) – This column stores the API call stack used for debugging purposes.
- `ACTION_TYPE` (VARCHAR2) **NOT NULL** – Type of action that this record corresponds to.

## Synonyms
- opera (weight 4.789999999999991)