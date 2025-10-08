# OPERA.EVENT$ITEM_TRANSLATION

## Columns
- `EVENT_ITEM_ID` (NUMBER) **NOT NULL** – Custom Event Item ID.
- `LANGUAGE` (VARCHAR2) **NOT NULL** – Language Code.
- `FIELD` (VARCHAR2) **NOT NULL** – Column that is translated.
- `TEXT` (VARCHAR2) – Translation Text.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)