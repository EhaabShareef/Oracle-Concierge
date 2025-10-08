# OPERA.MEMBER_CARD_REG_USERS

## Columns
- `APP_USER_REG_CODE` (VARCHAR2) **NOT NULL** – Code that identifies the registered user.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP chain code.
- `APP_USER_ID` (NUMBER) – Local database application user ID link. For remote information this will be null.
- `APP_USER_UNIQ` (VARCHAR2) **NOT NULL** – Unique internal ID...needed for ASP module as the same user name can't exists across chains.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `MEMBER_CARD_REG_RESORT` (VARCHAR2) – Resort code where registration had happened.For running app ORS it will always be ORS and not pms_p.resort.
- `APP_USER_EMAIL` (VARCHAR2) – Email of the employee.
- `USER_FIRST` (VARCHAR2) – The first name of an individual name.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `APP_USER` (VARCHAR2) **NOT NULL** – The unique name of application user.
- `USER_LAST` (VARCHAR2) – The last name of the individual Profile and Search name for the other Types of Profiles (Group, Travel Agent and Source) are stored in this column.
- `MEMBER_CARD_REG_CRO` (VARCHAR2) – CRO where the registration had been done.

## Synonyms
- opera (weight 4.789999999999991)