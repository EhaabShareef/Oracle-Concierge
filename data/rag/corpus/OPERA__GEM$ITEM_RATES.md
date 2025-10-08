# OPERA.GEM$ITEM_RATES

## Columns
- `INSERT_DATE` (DATE) – The date the record was created
- `ITEMRATE_ID` (NUMBER) **NOT NULL** – Item Rate ID
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `ITEM_ID` (NUMBER) **NOT NULL** – Item ID
- `NAME` (VARCHAR2) – Rate Name
- `HOURLY_YN` (VARCHAR2) – Hourly Rate ?
- `PRICE` (NUMBER) – Item Price
- `PRICE_CODE` (VARCHAR2) – Item Price Code
- `INACTIVE_DATE` (DATE) – Date when this record was marked as inactive.
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `INSERT_USER` (NUMBER) – The user that created the record
- `DEFAULT_YN` (VARCHAR2) – Defines the default rate code when booking an item.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EVENT$ITEM.ITEMRATE_ID **constraint** OPERA.GEM$ITEM_RATES.ITEMRATE_ID (confidence 0.9)
- OPERA.GEM$ITEMGROUP_DETAILS.ITEMRATE_ID **constraint** OPERA.GEM$ITEM_RATES.ITEMRATE_ID (confidence 0.9)
- OPERA.GEM$ITEMR_TRANSLATION.ITEMRATE_ID **constraint** OPERA.GEM$ITEM_RATES.ITEMRATE_ID (confidence 0.9)
- OPERA.GEM$ITEM_RATES.RESORT **constraint** OPERA.GEM$ITEM.RESORT (confidence 0.9)
- OPERA.GEM$ITEM_RATES.ITEM_ID **constraint** OPERA.GEM$ITEM.ITEM_ID (confidence 0.9)