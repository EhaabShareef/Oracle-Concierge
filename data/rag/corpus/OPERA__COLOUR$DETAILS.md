# OPERA.COLOUR$DETAILS

## Columns
- `COLOUR_ID` (NUMBER) **NOT NULL** – Linking ID from COLOUR$HEADER
- `TABLE_NAME` (VARCHAR2) – Table Name
- `FIELD_NAME` (VARCHAR2) – Field Name
- `FIELD_TYPE` (VARCHAR2) – Field Type indicated Character, Numeric, Date, etc.
- `OPEN_YN` (VARCHAR2) – Open Bracket
- `OPERATOR` (VARCHAR2) – Comparison Operator
- `VALUE` (VARCHAR2) – Comparison Value
- `CLOSE_YN` (VARCHAR2) – Close Bracket
- `ORDER_BY` (NUMBER) – Display Order
- `CONNECTOR` (VARCHAR2) – Connects the comparison conditions (AND OR)
- `COLOUR` (VARCHAR2) – Colour Code
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.COLOUR$DETAILS.COLOUR_ID **constraint** OPERA.COLOUR$HEADER.COLOUR_ID (confidence 0.9)
- OPERA.COLOUR$DETAILS.CHAIN_CODE **constraint** OPERA.COLOUR$HEADER.CHAIN_CODE (confidence 0.9)