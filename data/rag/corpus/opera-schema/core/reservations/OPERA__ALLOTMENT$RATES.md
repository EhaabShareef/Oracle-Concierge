# OPERA.ALLOTMENT$RATES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `ALLOTMENT_HEADER_ID` (NUMBER) **NOT NULL** – Unique Contract/Business Block ID.
- `RATE_CODE` (VARCHAR2) **NOT NULL** – Stores the rate code.
- `PRIMARY_YN` (VARCHAR2) – Indicates the primary rate code.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `RECORD_TYPE` (VARCHAR2) **NOT NULL** – The allotment detail record type this rate code applies to.
- `BEGIN_DATE` (DATE) – Date this rate code takes effect.
- `END_DATE` (DATE) – Date until this rate code is in effect.
- `OFFSET_TYPE` (VARCHAR2) **NOT NULL** – Identifies the detail record for Offset Type internal values.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ALLOTMENT$RATES.RESORT **constraint** OPERA.ALLOTMENT$HEADER.RESORT (confidence 0.9)
- OPERA.ALLOTMENT$RATES.ALLOTMENT_HEADER_ID **constraint** OPERA.ALLOTMENT$HEADER.ALLOTMENT_HEADER_ID (confidence 0.9)
- OPERA.ALLOTMENT$RATES.RESORT **constraint** OPERA.ALLOTMENT$OFFSET_TYPE.RESORT (confidence 0.9)
- OPERA.ALLOTMENT$RATES.ALLOTMENT_HEADER_ID **constraint** OPERA.ALLOTMENT$OFFSET_TYPE.ALLOTMENT_HEADER_ID (confidence 0.9)
- OPERA.ALLOTMENT$RATES.OFFSET_TYPE **constraint** OPERA.ALLOTMENT$OFFSET_TYPE.OFFSET_TYPE (confidence 0.9)