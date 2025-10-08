# OPERA.BOOKING$LINK

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `BOOKING_ID` (NUMBER) **NOT NULL** – Business Block ID
- `LINK_TYPE` (VARCHAR2) **NOT NULL** – Linked Entity: ACCOUNT, CONTACT
- `LINK_ID` (NUMBER) **NOT NULL** – Primary Key of linked entity
- `PRIMARY_YN` (VARCHAR2) – This is the primary link
- `RELATIONSHIP` (VARCHAR2) – Relationship Code
- `TO_TYPE` (VARCHAR2) – Relationship
- `DESCRIPTION` (VARCHAR2) – Relationship Description
- `LAPTOP_CHANGE` (NUMBER) – Laptop Change Indicator
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INACTIVE_DATE` (DATE) – Date this record was inactivated
- `UPDATE_DATE` (DATE)
- `UPDATE_USER` (NUMBER)
- `EXTERNAL_YN` (VARCHAR2) – Applies to contacts only and if set to "Y", the contact will be exchanged with CRS.
- `DEFAULT_PRINT_YN` (VARCHAR2) – Defines if this linked profile is the Default to be used when creating activities and printing BEOs, S&C ProForma and S&C Contracts.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.BOOKING$LINK.RESORT **constraint** OPERA.ALLOTMENT$HEADER.RESORT (confidence 0.9)
- OPERA.BOOKING$LINK.BOOKING_ID **constraint** OPERA.ALLOTMENT$HEADER.ALLOTMENT_HEADER_ID (confidence 0.9)