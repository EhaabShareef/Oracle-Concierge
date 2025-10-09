# OPERA.REMOTE$OWNERS

## Columns
- `REMOTE_OWNER_ID` (NUMBER) **NOT NULL** – Remote Owner ID.
- `OWNER_RESORT` (VARCHAR2) **NOT NULL** – Owner default Property Code.
- `OWNER_CODE` (VARCHAR2) **NOT NULL** – Owner initials.
- `OWNER_TYPE` (VARCHAR2) **NOT NULL** – Owner Type: [C]entral / [P]roperty.
- `LAST_NAME` (VARCHAR2) – Owner Last Name.
- `FIRST_NAME` (VARCHAR2) – Owner First Name.
- `PRIMARY_EMAIL` (VARCHAR2) – Owner Primary Email address.
- `PRIMARY_PHONE` (VARCHAR2) – Owner Primary Phone Number.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Identifies ASP chain this record belongs to

## Synonyms
- opera (weight 4.789999999999991)