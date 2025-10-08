# OPERA.ENTITY_HEADER

## Columns
- `ENTITY_NAME` (VARCHAR2) **NOT NULL** – The primary key for this table.
- `USER_MAINTAINABLE` (VARCHAR2) **NOT NULL** – Is this entity maintainable by the user? Y/N.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `DESCRIPTION` (VARCHAR2) – A description of this lookup entity.
- `PROPERTY_LEVEL_YN` (VARCHAR2) – Indicates if this entity name is stored at the property level in the ENTITY_DETAIL_RESORT table.
- `CAN_DELETE_YN` (VARCHAR2) – Can this entity be deleted?
- `DATA_TYPE` (VARCHAR2) – Data type allowed for this entity: Integer/CHAR.
- `DATA_LENGTH` (NUMBER) – Maximum data length allowed for Integer and Char data types.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ENTITY_DETAIL.ENTITY_NAME **constraint** OPERA.ENTITY_HEADER.ENTITY_NAME (confidence 0.9)
- OPERA.ENTITY_DETAIL.CHAIN_CODE **constraint** OPERA.ENTITY_HEADER.CHAIN_CODE (confidence 0.9)