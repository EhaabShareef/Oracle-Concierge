# OPERA.RESORT_RATE_PRODUCT_PRICES

## Columns
- `RESORT_RATE_PRODUCT_DTL_ID` (NUMBER) **NOT NULL** – Internal id
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `PRODUCT` (VARCHAR2) **NOT NULL** – The product which is valid for this rate code /resort
- `BEGIN_DATE` (DATE) **NOT NULL** – Start date for the rate product price
- `END_DATE` (DATE) **NOT NULL** – End date for the rate product price
- `RATE_CODE` (VARCHAR2) – Rate code for the package
- `PRICE` (NUMBER) **NOT NULL** – Amount of the product
- `SEASON_CODE` (VARCHAR2) – Season code
- `ALLOWANCE_AMOUNT` (NUMBER) – Amount designated for the allowance
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `POINTS_REQUIRED` (NUMBER)
- `BUCKET2_PRICE` (NUMBER) – Price of the product for children in age bucket2.
- `BUCKET2_ALLOWANCE_AMOUNT` (NUMBER) – Amount designated for children in age bucket2 for the allowance.
- `MIN_PERSONS` (NUMBER) – Minimum number of persons for the rate product price.
- `MAX_PERSONS` (NUMBER) – Maximum number of persons for the rate product price.
- `DAY1` (VARCHAR2) – Day the rate set applies (Sunday)
- `DAY2` (VARCHAR2) – Day the rate set applies (Monday)
- `DAY3` (VARCHAR2) – Day the rate set applies (Tuesday)
- `DAY4` (VARCHAR2) – Day the rate set applies (Wednesday)
- `DAY5` (VARCHAR2) – Day the rate set applies (Thursday)
- `DAY6` (VARCHAR2) – Day the rate set applies (Friday)
- `DAY7` (VARCHAR2) – Day the rate set applies (Saturday)
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `MAX_NIGHTS` (NUMBER) – Maximum number of stay nights for the rate product price.
- `BUCKET3_PRICE` (NUMBER) – Price of the product for children in age bucket3.
- `BUCKET3_ALLOWANCE_AMOUNT` (NUMBER) – Amount designated for children in age bucket3 for the allowance.
- `MIN_NIGHTS` (NUMBER) – Minimum number of stay nights for the rate product price.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESORT_RATE_PRODUCT_PRICES.RESORT **constraint** OPERA.RATE_SEASON.RESORT (confidence 0.9)
- OPERA.RESORT_RATE_PRODUCT_PRICES.SEASON_CODE **constraint** OPERA.RATE_SEASON.SEASON_CODE (confidence 0.9)
- OPERA.RESORT_RATE_PRODUCT_PRICES.RESORT **constraint** OPERA.RESORT_PRODUCTS.RESORT (confidence 0.9)
- OPERA.RESORT_RATE_PRODUCT_PRICES.PRODUCT **constraint** OPERA.RESORT_PRODUCTS.PRODUCT (confidence 0.9)