# OPERA.OWS_SCREEN_LABEL

## Columns
- `ID` (NUMBER) **NOT NULL** – unique identifier for the table
- `SCREEN_NAME` (VARCHAR2) **NOT NULL** – Name of the screen
- `SCREEN_ID` (VARCHAR2) **NOT NULL** – ID of that screen label
- `DESCRIPTION` (VARCHAR2) – description of screen label
- `INSERT_USER` (NUMBER) **NOT NULL** – User inserting the record
- `INSERT_DATE` (DATE) **NOT NULL** – date when record is inserted
- `UPDATE_USER` (NUMBER) **NOT NULL** – user who updated the record
- `UPDATE_DATE` (DATE) **NOT NULL** – when the record is last updated
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)