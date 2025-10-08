# OPERA.BUSINESS$PROFILE_LINK

## Columns
- `LINK_TYPE` (VARCHAR2) **NOT NULL** – Type of the link
- `LINK_ID` (NUMBER) **NOT NULL** – Link Id
- `PRIMARY_YN` (VARCHAR2) – Primary link Indicator
- `RELATIONSHIP` (VARCHAR2) – Relationship between profiles
- `TO_TYPE` (VARCHAR2) – Relation to type
- `DESCRIPTION` (VARCHAR2) – Description of link
- `LAPTOP_CHANGE` (NUMBER) – Code to synchronize changes with laptop
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.
- `PROFILE_ID` (NUMBER) **NOT NULL** – Id to refer Business$ profile

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.BUSINESS$PROFILE_LINK.PROFILE_ID **constraint** OPERA.BUSINESS$PROFILE.PROFILE_ID (confidence 0.9)
- OPERA.BUSINESS$PROFILE_LINK.LINK_ID **constraint** OPERA.NAME.NAME_ID (confidence 0.9)