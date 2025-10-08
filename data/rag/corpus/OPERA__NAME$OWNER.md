# OPERA.NAME$OWNER

## Columns
- `NAME_ID` (NUMBER) **NOT NULL** – Primary Key of the Profile
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `USER_ID` (NUMBER) **NOT NULL** – Owner Id of the Profile. Also refers to name_id in name Table.
- `PRIMARY_YN` (VARCHAR2) – Indicates who is the primary owner of the profile.
- `RELATIONSHIP` (VARCHAR2) – Future Use
- `TO_TYPE` (VARCHAR2) – Future Use
- `DESCRIPTION` (VARCHAR2) – Future Use.
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `LAPTOP_CHANGE` (NUMBER) – Laptop change indicator.
- `INACTIVE_DATE` (DATE) – Date this record was inactivated
- `UPDATE_DATE` (DATE) – The date the record was updated.
- `UPDATE_USER` (NUMBER) – The user that updated the record.
- `CHAIN_CODE` (VARCHAR2) – ASP chain code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.NAME$OWNER.NAME_ID **constraint** OPERA.NAME.NAME_ID (confidence 0.9)