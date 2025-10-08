# OPERA.TEMPLATE_GDS_RATE_DISTRS

## Columns
- `TEMPLATE_ID` (NUMBER) **NOT NULL** – Unique Identifier of Distribution Template
- `GDS_HOST` (VARCHAR2) **NOT NULL** – Channel code.
- `GDS_RATE_CODE` (VARCHAR2) – Channel rate code.
- `GDS_RATE_CATEGORY` (VARCHAR2) – Channel rate category.
- `GDS_RATE_LEVEL` (VARCHAR2) – Channel rate level.
- `ACCESS_CODE` (VARCHAR2) – Code used to access the negotiated rate.
- `REGIONAL_AVAILABILITY_YN` (VARCHAR2) – Regional availability flag.
- `RATE_UPDATE_YN` (VARCHAR2) – Rate Update flag.
- `RESTRICTION_UPDATE_YN` (VARCHAR2) – Restriction update flag.
- `RETURN_SGA_YN` (VARCHAR2) – Return SGA flag.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The use who last modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Property code.

## Synonyms
- opera (weight 4.789999999999991)