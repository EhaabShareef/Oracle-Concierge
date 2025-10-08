# OPERA.ACTIVITY$LINK

## Columns
- `ACT_ID` (NUMBER) **NOT NULL** – Activity ID
- `LINK_TYPE` (VARCHAR2) **NOT NULL** – Activity Link Type: ACCOUNT, CONTACT, BOOKING
- `LINK_ID` (NUMBER) **NOT NULL** – Primary ID of linked record
- `PRIMARY_YN` (VARCHAR2) – Primary Link
- `LAPTOP_CHANGE` (NUMBER) – Laptop change indicator
- `ACT_RESORT` (VARCHAR2)
- `INACTIVE_DATE` (DATE) – Date this record was inactivated
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `UPDATE_DATE` (DATE) – The date the record was updated.
- `UPDATE_USER` (NUMBER) – The user that updated the record.
- `ADDRESS_ID` (NUMBER)
- `EMAIL_ID` (NUMBER)
- `ATTACHMENT_YN` (VARCHAR2) – Identifies a linked attachment.
- `LINK_RESORT` (VARCHAR2) – Stores the property of the linked entity.
- `RELATIONSHIP` (VARCHAR2) – Relationship Code.
- `TO_TYPE` (VARCHAR2) – Entity Type this relationship is pointing to.
- `CHAIN_CODE` (VARCHAR2) – Chain code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ACTIVITY$LINK.ACT_ID **constraint** OPERA.WORK_ORDERS.WO_NUMBER (confidence 0.9)
- OPERA.ACTIVITY$LINK.ACT_RESORT **constraint** OPERA.WORK_ORDERS.RESORT (confidence 0.9)