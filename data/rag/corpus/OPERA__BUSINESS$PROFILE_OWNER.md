# OPERA.BUSINESS$PROFILE_OWNER

## Columns
- `PROFILE_ID` (NUMBER) **NOT NULL** – Profile Id
- `USER_RESORT` (VARCHAR2) **NOT NULL** – Name of the user resort
- `USER_ID` (NUMBER) **NOT NULL** – User Id
- `PRIMARY_YN` (VARCHAR2) – Represents Primary owner or not
- `RELATIONSHIP` (VARCHAR2) – Relationship with other profiles
- `TO_TYPE` (VARCHAR2) – Type of the relationship
- `DESCRIPTION` (VARCHAR2) – Description of the relation
- `LAPTOP_CHANGE` (NUMBER) – Code to Synchronize changes with Laptop
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.BUSINESS$PROFILE_OWNER.PROFILE_ID **constraint** OPERA.BUSINESS$PROFILE.PROFILE_ID (confidence 0.9)
- OPERA.BUSINESS$PROFILE_OWNER.USER_ID **constraint** OPERA.NAME.NAME_ID (confidence 0.9)