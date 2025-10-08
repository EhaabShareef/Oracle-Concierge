# OPERA.ENTITY_DETAIL

## Columns
- `ENTITY_NAME` (VARCHAR2) **NOT NULL** – The entity that owns this value.
- `ATTRIBUTE_CODE` (VARCHAR2) **NOT NULL** – The attribute value for this row.
- `DESCRIPTION` (VARCHAR2) – The description of this value.
- `LANGUAGE_CODE` (VARCHAR2) – Language code of the entity if applicable
- `ORDER_BY` (NUMBER) – The order to display a list of these values.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `COMMENTS` (VARCHAR2) – Additional Comment
- `DISPLAY_COLOR` (VARCHAR2) – Color to display this code.
- `TITLE_SUFFIX` (NUMBER) – Title Suffix for advanced title configuration.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code.
- `EXTERNAL_ATTRIBUTE_CODES` (VARCHAR2) – Contains a list of codes used by a vendor.
- `CAN_DELETE_YN` (VARCHAR2) – Set to N if this attribute code is required by the system and should not be deleted, else set to Y
- `RANKING` (NUMBER) – Stores the AI priority order of these entities.
- `BUSINESS_TITLE` (VARCHAR2) – Business Title for advanced title configuration.
- `MASTER_SUB_KEYWORD_YN` (VARCHAR2) – Indicates if the KEYWORD TYPE is to be copied from a Company Master to a Company Subsidiary.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ENTITY_DETAIL.ENTITY_NAME **constraint** OPERA.ENTITY_HEADER.ENTITY_NAME (confidence 0.9)
- OPERA.ENTITY_DETAIL.CHAIN_CODE **constraint** OPERA.ENTITY_HEADER.CHAIN_CODE (confidence 0.9)