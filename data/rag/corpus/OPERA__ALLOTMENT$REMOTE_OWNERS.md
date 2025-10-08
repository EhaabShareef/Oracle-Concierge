# OPERA.ALLOTMENT$REMOTE_OWNERS

## Columns
- `ALLOT_REMOTE_OWNER_ID` (NUMBER) **NOT NULL** – Allotment Remote Owner ID (PK).
- `RESORT` (VARCHAR2) **NOT NULL** – Property of the Business Block the remote owner is linked to.
- `ALLOTMENT_HEADER_ID` (NUMBER) **NOT NULL** – Business Block ID the remote owner is linked to.
- `OWNER_RESORT` (VARCHAR2) **NOT NULL** – Owner default Property Code.
- `OWNER_CODE` (VARCHAR2) **NOT NULL** – Owner initials.
- `OWNER_TYPE` (VARCHAR2) **NOT NULL** – Identifies the Owner type: BOOK, ROOM, CATERING.
- `OWNER_ORIGIN` (VARCHAR2) **NOT NULL** – Owner Origin: [C]entral / [P]roperty.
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

## Relationships
- OPERA.ALLOTMENT$REMOTE_OWNERS.RESORT **constraint** OPERA.ALLOTMENT$HEADER.RESORT (confidence 0.9)
- OPERA.ALLOTMENT$REMOTE_OWNERS.ALLOTMENT_HEADER_ID **constraint** OPERA.ALLOTMENT$HEADER.ALLOTMENT_HEADER_ID (confidence 0.9)