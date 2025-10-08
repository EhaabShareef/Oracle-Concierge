# OPERA.RATE_SET_PRODUCTS

## Columns
- `RATE_SET_ID` (NUMBER) **NOT NULL** – Internal rate set id
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `PRODUCT` (VARCHAR2) **NOT NULL** – Product code
- `GROUP_PRODUCT` (VARCHAR2) – Product id of the element in the group

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RATE_SET_PRODUCTS.RESORT **constraint** OPERA.RESORT_PRODUCTS.RESORT (confidence 0.9)
- OPERA.RATE_SET_PRODUCTS.PRODUCT **constraint** OPERA.RESORT_PRODUCTS.PRODUCT (confidence 0.9)
- OPERA.RATE_SET_PRODUCTS.RATE_SET_ID **constraint** OPERA.RATE_SET.RATE_SET_ID (confidence 0.9)