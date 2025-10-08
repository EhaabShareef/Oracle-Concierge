# OPERA.SC$PACKAGE

## Columns
- `PKG_ID` (NUMBER) **NOT NULL** – Package ID.
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `PKG_CODE` (VARCHAR2) **NOT NULL** – Package Code.
- `PKG_NAME` (VARCHAR2) – Package Name.
- `DURATION` (NUMBER) **NOT NULL** – Duration in days.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `TEMPLATE_YN` (VARCHAR2) – This record is a Package or a Template.
- `WEB_BOOKING_YN` (VARCHAR2) – Defines if web booking is allowed.
- `INSERT_DATE` (DATE) – The date the record was created.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.NEG_CAT_PKG_COLLECTION_DET.PKG_ID **constraint** OPERA.SC$PACKAGE.PKG_ID (confidence 0.9)
- OPERA.SC$PKG_PRICE.PKG_LINK **constraint** OPERA.SC$PACKAGE.PKG_ID (confidence 0.9)
- OPERA.SC$PKG_TRANSLATION.PKG_ID **constraint** OPERA.SC$PACKAGE.PKG_ID (confidence 0.9)
- OPERA.SC$PKG_EVENT.PKG_LINK **constraint** OPERA.SC$PACKAGE.PKG_ID (confidence 0.9)