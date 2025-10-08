# OPERA.BOOK$OWNER

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `BOOK_ID` (NUMBER) **NOT NULL** – Business Block ID
- `USER_RESORT` (VARCHAR2) **NOT NULL** – Property User belongs to
- `USER_ID` (NUMBER) **NOT NULL** – User ID
- `OWNER_TYPE` (VARCHAR2) **NOT NULL** – Identifies Owner type: BOOK, ROOM, CATERING
- `PRIMARY_YN` (VARCHAR2) – Primary Owner of Business Block
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `INACTIVE_DATE` (DATE) – Date this record was inactivated
- `UPDATE_DATE` (DATE) – The date the record was updated.
- `UPDATE_USER` (NUMBER) – The user that updated the record.
- `PRIMARY_SFA_YN` (VARCHAR2) – Primary SFA owner before the property owner was assigned
- `DESCRIPTION` (VARCHAR2) – Relationship Description
- `LAPTOP_CHANGE` (NUMBER) – Laptop Change Indicator
- `RELATIONSHIP` (VARCHAR2) – Relationship to Owner
- `TO_TYPE` (VARCHAR2) – Relationship Type in reverse direction

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.BOOK$OWNER.RESORT **constraint** OPERA.ALLOTMENT$HEADER.RESORT (confidence 0.9)
- OPERA.BOOK$OWNER.BOOK_ID **constraint** OPERA.ALLOTMENT$HEADER.ALLOTMENT_HEADER_ID (confidence 0.9)
- OPERA.BOOK$OWNER.USER_ID **constraint** OPERA.NAME.NAME_ID (confidence 0.9)