# OPERA.COLOUR$HEADER

## Columns
- `COLOUR_ID` (NUMBER) **NOT NULL** – Primary Key - Unique Identifier
- `COLOURNAME` (VARCHAR2) **NOT NULL** – Colour Name
- `DESCR` (VARCHAR2) – Description for this colouring scheme
- `OWNER_USER` (NUMBER) – User ID who owns this color scheme
- `FORM_NAME` (VARCHAR2) – Color scheme applies to this form
- `COLOUR` (VARCHAR2) – Colour Code
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code.
- `WHERE_CLAUSE` (VARCHAR2) – Generated Where-Clause from the Colour$Details

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.COLOUR$DETAILS.COLOUR_ID **constraint** OPERA.COLOUR$HEADER.COLOUR_ID (confidence 0.9)
- OPERA.COLOUR$DETAILS.CHAIN_CODE **constraint** OPERA.COLOUR$HEADER.CHAIN_CODE (confidence 0.9)
- OPERA.GRID$HEADER.COLOUR_ID **constraint** OPERA.COLOUR$HEADER.COLOUR_ID (confidence 0.9)
- OPERA.GRID$HEADER.CHAIN_CODE **constraint** OPERA.COLOUR$HEADER.CHAIN_CODE (confidence 0.9)