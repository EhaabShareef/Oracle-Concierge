# OPERA.FILTER$DETAILS

## Columns
- `FILTER_ID` (NUMBER) **NOT NULL** – Filter ID
- `OPEN_YN` (VARCHAR2) – Open Bracket
- `TABLE_NAME` (VARCHAR2) – Table Name
- `FIELD_NAME` (VARCHAR2) – Field Name
- `OPERATOR` (VARCHAR2) – Comparison Operator
- `VALUE` (VARCHAR2) – Comparison Value
- `CLOSE_YN` (VARCHAR2) – Close Bracket
- `ORDER_BY` (NUMBER) – Display Order
- `CONNECTOR` (VARCHAR2) – Connects the Statements with AND or OR
- `FIELD_TYPE` (VARCHAR2) – Field Type like Character, NUMBER, etc.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.FILTER$DETAILS.FILTER_ID **constraint** OPERA.FILTER$HEADER.FILTER_ID (confidence 0.9)