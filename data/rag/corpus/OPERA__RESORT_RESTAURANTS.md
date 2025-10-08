# OPERA.RESORT_RESTAURANTS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `RESTAURANT_CODE` (VARCHAR2) **NOT NULL** – Restaurant code
- `RESTAURANT_NAME` (VARCHAR2) – Name of the restuarant
- `TYPE` (VARCHAR2) – Type of the restaurant
- `HOURS` (VARCHAR2) – Hours of the restaurant
- `PRICE_RANGE` (VARCHAR2) – Price range for the restaurant
- `COMMENTS` (VARCHAR2) – Comments for the restaurant
- `ORDER_BY` (NUMBER) – Display sequence
- `BEGIN_DATE` (DATE) – Start date for the restaurant
- `END_DATE` (DATE) – End date for the restaurant
- `INSERT_USER` (NUMBER) – The user that created the record
- `INSERT_DATE` (DATE) – The date the record was created
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `CATEGORY` (VARCHAR2) – Category to identify Restaurant or Point Of Sale, null value identify as Restaurant.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESORT_RESTAURANTS.RESORT **constraint** OPERA.RESORT.RESORT (confidence 0.9)