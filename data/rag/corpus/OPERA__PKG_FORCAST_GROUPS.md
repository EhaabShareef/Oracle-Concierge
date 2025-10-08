# OPERA.PKG_FORCAST_GROUPS

## Columns
- `DESCRIPTION` (VARCHAR2) – Description of the Package forcast group
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `SELL_SEQUENCE` (NUMBER) – Display sequence
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `PKG_FORCAST_GROUP` (VARCHAR2) **NOT NULL** – Package forcast group code

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESORT_PRODUCTS.RESORT **constraint** OPERA.PKG_FORCAST_GROUPS.RESORT (confidence 0.9)
- OPERA.RESORT_PRODUCTS.PKG_FORCAST_GROUP **constraint** OPERA.PKG_FORCAST_GROUPS.PKG_FORCAST_GROUP (confidence 0.9)