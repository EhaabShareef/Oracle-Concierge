# OPERA.GRID$DETAILS

## Columns
- `GRID_HEADER_LINK` (NUMBER) **NOT NULL** – Grid Header ID
- `COL_POS` (NUMBER) – Column Position
- `COL_NAME` (VARCHAR2) – Column name
- `COL_TITLE` (VARCHAR2) – Column Title
- `COL_WIDTH` (NUMBER) – Column Width
- `EDITABLE_YN` (VARCHAR2) – Editable ?
- `VISIBLE_YN` (VARCHAR2) – Visible in Grid
- `DATA_TYPE` (VARCHAR2) – Data Type: Character, Number, Date, etc.
- `FOOTER_FUNCTION` (VARCHAR2) – Using Grid Foot Function: SUM, AVG, COUNT
- `RESORT` (VARCHAR2) – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.GRID$DETAILS.GRID_HEADER_LINK **constraint** OPERA.GRID$HEADER.GRID_ID (confidence 0.9)