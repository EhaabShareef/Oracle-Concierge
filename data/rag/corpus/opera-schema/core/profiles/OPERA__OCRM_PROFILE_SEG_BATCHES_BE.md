# OPERA.OCRM_PROFILE_SEG_BATCHES_BE

## Columns
- `SEG_BATCH_ID` (NUMBER) **NOT NULL** – Batch sequence ID for a particular Campaign in OCMM.
- `DATA_ELEMENT_ID` (NUMBER) **NOT NULL** – Unique ID of this data element record within ACTION_INSTANCE_ID grouping.
- `BE_HEADER_PK` (VARCHAR2) **NOT NULL** – BE_HEADER_TYPE.primary_key from all data_elements.
- `MODULE` (VARCHAR2) **NOT NULL** – BE_HEADER_TYPE.module from all data_elements.
- `ACTION_INSTANCE_ID` (NUMBER) **NOT NULL** – Changed record ACTION_ID from be_details_gtt.
- `DATA_ELEMENT` (VARCHAR2) **NOT NULL** – Name of the data element from be_details_gtt.
- `OLD_VALUE` (VARCHAR2) – Old value of the data element.
- `NEW_VALUE` (VARCHAR2) – New value of the data element.
- `SCOPE_FROM` (DATE) – Scope from date.
- `SCOPE_TO` (DATE) – Scope to date.
- `ELEMENT_SEQ` (NUMBER) – Sequence, if multiple group exists, for a element role (1 indicates it is primary).
- `ELEMENT_TYPE` (VARCHAR2) – Grouping of data element by a type eg. WORK ADDRESS.
- `ELEMENT_ROLE` (VARCHAR2) – Grouping of data elements by role eg. HOME.
- `ACTION_TYPE` (VARCHAR2) – Action type to which the data elements belong. BE_HEADER_TYPE.action_type.
- `RESORT` (VARCHAR2) – Property code for property specific info in non-property specific business events like Profiles from be_details_gtt [if null be_header.resort is populated].

## Synonyms
- opera (weight 4.789999999999991)