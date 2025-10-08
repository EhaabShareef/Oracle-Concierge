# OPERA.BUSINESS_EVENTS

## Columns
- `MODULE` (VARCHAR2) – Module name to which the data elements belong.
- `ACTION_ID` (NUMBER) – This is the changed record Action_ID.
- `EXT_SYSTEM_CODE` (VARCHAR2) – Name of the external system code.
- `DATA_ELEMENT` (VARCHAR2) – This is the Name of the Data element.
- `OLD_VALUE` (VARCHAR2) – This is old value of the data element.
- `NEW_VALUE` (VARCHAR2) – This is the new value of the data element.
- `SCOPE_FROM` (DATE) – This is Scope from date.
- `SCOPE_TO` (DATE) – This is Scope to date.
- `ELEMENT_SEQ` (NUMBER) – Sequence, if multiple group exists, for a element role (1 indicates it is primary).
- `ELEMENT_TYPE` (VARCHAR2) – Grouping of data element by a type eg. WORK ADDRESS.
- `ELEMENT_ROLE` (VARCHAR2) – Grouping of data elements by role eg. HOME.
- `RESORT` (VARCHAR2) – Property code for resort specific info in non-resort specific business events like Profiles.

## Synonyms
- opera (weight 4.789999999999991)