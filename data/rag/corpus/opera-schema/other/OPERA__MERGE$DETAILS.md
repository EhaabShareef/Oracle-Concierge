# OPERA.MERGE$DETAILS

## Columns
- `MERGE_ID_LINK` (NUMBER) **NOT NULL** – Merge Header ID
- `TABLE_NAME` (VARCHAR2) – Table Name
- `FIELD_NAME` (VARCHAR2) – Field Name

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MERGE$DETAILS.MERGE_ID_LINK **constraint** OPERA.MERGE$HEADER.MERGE_ID (confidence 0.9)