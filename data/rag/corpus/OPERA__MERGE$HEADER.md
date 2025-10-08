# OPERA.MERGE$HEADER

## Columns
- `MERGE_ID` (NUMBER) **NOT NULL** – Merge Header ID.
- `DESCRIPTION` (VARCHAR2) – Merge Description.
- `SYSTEM_YN` (VARCHAR2) – System YN

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MERGE$DETAILS.MERGE_ID_LINK **constraint** OPERA.MERGE$HEADER.MERGE_ID (confidence 0.9)