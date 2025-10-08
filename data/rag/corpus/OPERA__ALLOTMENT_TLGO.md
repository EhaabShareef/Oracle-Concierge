# OPERA.ALLOTMENT_TLGO

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `TYPE` (VARCHAR2) **NOT NULL** – Identifies the Record Type: HOUSE_RULE or OTHER_REVENUE.
- `CODE` (VARCHAR2) **NOT NULL** – TLGO Rule / Revenue Code.
- `VALUE` (VARCHAR2) – Column contains values based on Configuration setting.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `OTHER_REVENUE_AMOUNT` (NUMBER) – Stores the Other Revenue Amount if Type is OTHER_REVENUE.
- `ALLOTMENT_HEADER_ID` (NUMBER) **NOT NULL** – Business Block ID.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ALLOTMENT_TLGO.ALLOTMENT_HEADER_ID **constraint** OPERA.ALLOTMENT$HEADER.ALLOTMENT_HEADER_ID (confidence 0.9)
- OPERA.ALLOTMENT_TLGO.RESORT **constraint** OPERA.ALLOTMENT$HEADER.RESORT (confidence 0.9)
- OPERA.ALLOTMENT_TLGO.TYPE **constraint** OPERA.TLGO_CONFIG.TYPE (confidence 0.9)
- OPERA.ALLOTMENT_TLGO.CODE **constraint** OPERA.TLGO_CONFIG.CODE (confidence 0.9)