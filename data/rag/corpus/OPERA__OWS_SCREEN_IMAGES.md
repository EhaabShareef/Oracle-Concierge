# OPERA.OWS_SCREEN_IMAGES

## Columns
- `IMAGE_DESC` (VARCHAR2) – The description of the image
- `IMAGE_FILENAME` (VARCHAR2) **NOT NULL** – Filename of the image
- `IMAGE_ORDER` (NUMBER) – Order in which image needs to be displayed
- `INSERT_USER` (NUMBER) **NOT NULL** – User who inserted the record
- `INSERT_DATE` (DATE) **NOT NULL** – Date when record is inserted
- `UPDATE_USER` (NUMBER) **NOT NULL** – Last updated user
- `UPDATE_DATE` (DATE) **NOT NULL** – Last updated date
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The Chain code of the chain for which this record belongs to.
- `SCREEN_NAME` (VARCHAR2) **NOT NULL** – The screen where image needs to be displayed

## Synonyms
- opera (weight 4.789999999999991)