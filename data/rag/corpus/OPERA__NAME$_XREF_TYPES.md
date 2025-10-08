# OPERA.NAME$_XREF_TYPES

## Columns
- `TO_RELATIONSHIP` (VARCHAR2) – To Relationship type.
- `TO_INDIVIDUAL_YN` (VARCHAR2) – Indicates if this relationship is applicable for the Individual Profiles.
- `RELATION_CATEGORY` (VARCHAR2) **NOT NULL** – Where this relationship type can be used in PMS or S&C etc.
- `TO_INHERIT_RATES_YN` (VARCHAR2) – Not used.
- `PRIMARY_YN` (VARCHAR2) – Not used.
- `RELATIONSHIP` (VARCHAR2) **NOT NULL** – Relationship Type.  Like CONTACT, SPOUSE, EMPLOYER etc.
- `RELATIONSHIP_ROLE` (VARCHAR2) – Used in S&C Module.
- `FROM_TYPE` (VARCHAR2) **NOT NULL** – From Relationship Type.
- `TO_DESCRIPTION` (VARCHAR2) – Description of the To Relationship.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `TO_TYPE` (VARCHAR2) **NOT NULL** – To Relationship Type.
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `DESCRIPTION` (VARCHAR2) – Description of the from relationship type.
- `CAN_DELETE_YN` (VARCHAR2)
- `GLOBAL_YN` (CHAR) – Defines this relationship as Global, i.e this relationship will be exchanged between SFA and Property by OXI.
- `HIERARCHY_YN` (VARCHAR2) – Indicates if this relationship is hierarchical.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `IGNORE_PROTECTION_YN` (VARCHAR2) – Indicates if custom profile protection is not applicable for this relationship type.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INHERIT_RATES_YN` (VARCHAR2) – Not used.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `INDIVIDUAL_YN` (VARCHAR2) **NOT NULL** – Indicates if this relationship is applicable for the Individual Profiles.

## Synonyms
- opera (weight 4.789999999999991)