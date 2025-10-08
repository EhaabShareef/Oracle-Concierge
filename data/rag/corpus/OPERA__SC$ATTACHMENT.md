# OPERA.SC$ATTACHMENT

## Columns
- `ATTACH_ID` (NUMBER) **NOT NULL** – Attachement ID
- `LINK_TYPE` (VARCHAR2) **NOT NULL** – Link Type like: ACCOUNT, CONTACT, etc
- `LINK_ID` (NUMBER) **NOT NULL** – Primary ID of Link Type
- `RESORT` (VARCHAR2) **NOT NULL** – Property
- `BLOB_ITEM` (BLOB) – Binary Object stored in Table
- `DESCRIPTION` (VARCHAR2) – Description
- `FILENAME` (VARCHAR2) – Filename
- `IMG_TYPE` (VARCHAR2) – Image Type: HOTEL, MAP, LOCATION
- `LAPTOP_CHANGE` (NUMBER) – Laptop change indicator
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `LANGUAGE` (VARCHAR2) – The language of the merge template.
- `OWNER` (NUMBER) – Current owner of this merge template.
- `GLOBAL_YN` (VARCHAR2) – Defines whether the template should be globally visible.
- `TEMPLATE_TYPE` (VARCHAR2) – Stores the template type.
- `ORDER_BY` (NUMBER) – Display Sequence.
- `CHAIN_CODE` (VARCHAR2) – Chain code.
- `BLOB_TYPE` (VARCHAR2) **NOT NULL** – Binary Object Type: DOCUMENT, GRAPHIC

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.SC$ATTACHMENT.RESORT **constraint** OPERA.RESORT.RESORT (confidence 0.9)
- OPERA.REQUEST_TYPE_TEMPLATES.TEMPLATE_ID **constraint** OPERA.SC$ATTACHMENT.ATTACH_ID (confidence 0.9)