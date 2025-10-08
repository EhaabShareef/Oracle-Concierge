# OPERA.FILTER$HEADER

## Columns
- `FILTER_ID` (NUMBER) **NOT NULL** – FILTER_HEADER_SEQNO
- `FILTERNAME` (VARCHAR2) **NOT NULL** – Filter Name
- `DESCR` (VARCHAR2) – Description
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `GROUP_ID` (NUMBER)
- `RESORT` (VARCHAR2)
- `GRID_ID` (NUMBER)
- `CHAIN_CODE` (VARCHAR2)
- `GLOBAL_YN` (VARCHAR2) – Global Filter
- `CALLER` (VARCHAR2) – Identifies the Filter Type
- `OWNER_USER` (NUMBER) – User ID of Owner, if private Filter
- `WHERE_CLAUSE` (VARCHAR2) – Constructed WHERE Clause from Details

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.USER$VIEW.FILTER_ID **constraint** OPERA.FILTER$HEADER.FILTER_ID (confidence 0.9)
- OPERA.FILTER$DETAILS.FILTER_ID **constraint** OPERA.FILTER$HEADER.FILTER_ID (confidence 0.9)