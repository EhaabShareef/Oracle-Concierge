# OPERA.EVENT$MENU_TRANSLATION

## Columns
- `MENU_ID` (NUMBER) **NOT NULL** – Menu ID
- `LANGUAGE` (VARCHAR2) **NOT NULL** – Language Code
- `FIELD` (VARCHAR2) **NOT NULL** – Field that is translated: Description, Name, Restriction
- `TEXT` (VARCHAR2) – Translation
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)