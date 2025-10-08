# OPERA.NAME$XREF

## Columns
- `NAME_ID` (NUMBER) **NOT NULL** – The reference to the name that owns this relationship.
- `RELATIONSHIP_TYPE` (VARCHAR2) **NOT NULL** – The type of relationship this name id has to the relationship_to_name_id.
- `RELATIONSHIP_DESC` (VARCHAR2) – Description of the relationship.
- `RELATION_TO_NAME_ID` (NUMBER) **NOT NULL** – The reference to the name that the "Name_id" is related to.
- `PRIMARY_YN` (VARCHAR2) – Indicates the Primary relationship where Multiple Relationships are attached to a profile.
- `RELATIONSHIP_ROLE` (VARCHAR2) – Used in S&C Module
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `RESORT` (VARCHAR2) – The property that the record belongs to
- `LAPTOP_CHANGE` (NUMBER) – Changed by laptop Y or N
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.
- `NAME_XREF_ID` (NUMBER) **NOT NULL** – The primary key for this table.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.NAME$XREF.RELATION_TO_NAME_ID **constraint** OPERA.NAME.NAME_ID (confidence 0.9)
- OPERA.NAME$XREF.NAME_ID **constraint** OPERA.NAME.NAME_ID (confidence 0.9)