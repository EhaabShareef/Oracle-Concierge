# OPERA.OWS_SCREEN_LABEL_DETAIL

## Columns
- `ID` (NUMBER) **NOT NULL** – ID this the foreign key to the screen_label table
- `SCREEN_LANGUAGE` (VARCHAR2) **NOT NULL** – Language of the screen item
- `SCREEN_DESCRIPTION` (VARCHAR2) – Screen description in the given language
- `TOOLTIP` (VARCHAR2) – Tooltip to be shown
- `INSERT_USER` (NUMBER) **NOT NULL** – user inserting the record
- `INSERT_DATE` (DATE) **NOT NULL** – Date when record is inserted
- `UPDATE_USER` (NUMBER) **NOT NULL** – Last updated user
- `UPDATE_DATE` (DATE) **NOT NULL** – Last updated date
- `HOST` (VARCHAR2) **NOT NULL** – Channel Name.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)