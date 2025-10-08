# OPERA.PROPERTY_PRICE_RANGE

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `BEGIN_DATE` (DATE) **NOT NULL** – Start date of the price range
- `END_DATE` (DATE) **NOT NULL** – End date of the price range
- `MIN_RATE` (NUMBER) – Minimum rate of the price range for that period
- `MAX_RATE` (NUMBER) – Maximum price range for that period
- `CURRENCY_CODE` (VARCHAR2) – Currency code

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.PROPERTY_PRICE_RANGE.RESORT **constraint** OPERA.RESORT.RESORT (confidence 0.9)