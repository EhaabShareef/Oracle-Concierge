# OPERA.USER$VIEW

## Columns
- `VIEW_ID` (NUMBER) **NOT NULL** – User View ID
- `FORM_NAME` (VARCHAR2) **NOT NULL** – Form Name
- `USER_ID` (NUMBER) – User ID
- `GRID_ID` (NUMBER) – UDF Grid ID
- `FILTER_ID` (NUMBER) – Filter ID
- `DESCRIPTION` (VARCHAR2) – User View Description
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.USER$VIEW.FILTER_ID **constraint** OPERA.FILTER$HEADER.FILTER_ID (confidence 0.9)
- OPERA.USER$VIEW.GRID_ID **constraint** OPERA.GRID$HEADER.GRID_ID (confidence 0.9)