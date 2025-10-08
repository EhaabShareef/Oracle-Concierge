# OPERA.ALLOTMENT_DATE_PROTECTION

## Columns
- `ALLOTMENT_PROTECTION_ID` (NUMBER) **NOT NULL** – Unique Allotment Protection ID.
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `ALLOTMENT_HEADER_ID` (NUMBER) **NOT NULL** – Business Block ID.
- `PROTECTION_DATE` (DATE) – Date of Protection within the Block date range.
- `PROTECTION_TYPE` (VARCHAR2) **NOT NULL** – Identifies the protection type: [R]ate Protection, [N]on-Compete.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ALLOTMENT_DATE_PROTECTION.RESORT **constraint** OPERA.ALLOTMENT$HEADER.RESORT (confidence 0.9)
- OPERA.ALLOTMENT_DATE_PROTECTION.ALLOTMENT_HEADER_ID **constraint** OPERA.ALLOTMENT$HEADER.ALLOTMENT_HEADER_ID (confidence 0.9)