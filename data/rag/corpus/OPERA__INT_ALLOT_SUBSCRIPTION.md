# OPERA.INT_ALLOT_SUBSCRIPTION

> Table to Store allotment Subscriptions to Multiple Interfaces

## Columns
- `ALLOTMENT_ID` (NUMBER) **NOT NULL** – This is Opera Allotment Id corresponding to Allotment_header.allotment_id
- `RESORT` (VARCHAR2) **NOT NULL** – This is Opera Resort for which allotment is created
- `INTERFACE_ID` (VARCHAR2) **NOT NULL** – This is the Interface_id of the System which sent/Received Allotment
- `EXTERNAL_REFERENCE` (VARCHAR2) – This is External systems reference no or Block Code
- `UDFC01` (VARCHAR2) – This is for future use
- `INSERT_DATE` (DATE) **NOT NULL**
- `INSERT_USER` (NUMBER) **NOT NULL**
- `UPDATE_DATE` (DATE) **NOT NULL**
- `UPDATE_USER` (NUMBER) **NOT NULL**
- `EXT_ALLOTMENT_ID` (VARCHAR2)
- `EXCHANGE_YN` (VARCHAR2) – Allow exchange of the block
- `REVISION_TOKEN` (VARCHAR2) – This field stores the revision token from Marsha interface for Marriott.

## Synonyms
- opera (weight 4.789999999999991)