# OPERA.GRID$HEADER

## Columns
- `GRID_ID` (NUMBER) **NOT NULL** – Grid ID
- `FORM_NAME` (VARCHAR2) **NOT NULL** – Form Name for Grid
- `USER_ID` (NUMBER) – User ID
- `GROUP_ID` (NUMBER) – User Group ID
- `RESORT` (VARCHAR2) – The property that the record belongs to
- `COLOUR_ID` (NUMBER) – Color ID
- `TABLE_NAME` (VARCHAR2) – Table Name
- `GRID_NAME` (VARCHAR2) – Grid Description
- `FOOTER_YN` (VARCHAR2) – Display Grid Footers
- `GROUP_BY` (VARCHAR2) – Grouping Column
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `SUBTOTALS_YN` (VARCHAR2)
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.GRID$HEADER.COLOUR_ID **constraint** OPERA.COLOUR$HEADER.COLOUR_ID (confidence 0.9)
- OPERA.GRID$HEADER.CHAIN_CODE **constraint** OPERA.COLOUR$HEADER.CHAIN_CODE (confidence 0.9)
- OPERA.GRID$DETAILS.GRID_HEADER_LINK **constraint** OPERA.GRID$HEADER.GRID_ID (confidence 0.9)
- OPERA.USER$VIEW.GRID_ID **constraint** OPERA.GRID$HEADER.GRID_ID (confidence 0.9)