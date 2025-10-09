# OPERA.BE_DETAILS_GTT

## Columns
- `DATA_ELEMENT` (VARCHAR2) **NOT NULL** – This is the Name of the Data element.
- `OLD_VALUE` (VARCHAR2) – This is old value of the data element.
- `SCOPE_FROM` (DATE) – This is Scope from date.
- `SCOPE_TO` (DATE) – This is Scope to date.
- `ELEMENT_SEQ` (NUMBER) – Sequence, if multiple group exists, for a element role (1 indicates it is primary).
- `ELEMENT_TYPE` (VARCHAR2) – Grouping of data element by a type eg. WORK ADDRESS.
- `ELEMENT_ROLE` (VARCHAR2) – Grouping of data elements by role eg. HOME.
- `RESORT` (VARCHAR2) – Property code for resort specific info in non-resort specific business events like Profiles.
- `ACTION_TYPE` (VARCHAR2) **NOT NULL** – Action type to which the data elements belong.
- `ACTION_INSTANCE_ID` (NUMBER) **NOT NULL** – This is the changed record Action_ID.
- `ORIGINAL_TABLE` (VARCHAR2) **NOT NULL** – Prefix of the original table where this data element would have been stored (AA for AA_DATA_ELEMENTS).
- `DATA_ELEMENT_ID` (NUMBER) **NOT NULL** – Unique ID of this data element record.
- `NEW_VALUE` (VARCHAR2) – This is the new value of the data element.

## Synonyms
- opera (weight 4.789999999999991)