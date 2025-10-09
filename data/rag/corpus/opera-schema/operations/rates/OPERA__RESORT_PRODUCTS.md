# OPERA.RESORT_PRODUCTS

> .

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `PRODUCT` (VARCHAR2) **NOT NULL** – The name of this product.
- `DESCRIPTION` (VARCHAR2) – Description for the package
- `SHORT_DESCRIPTION` (VARCHAR2) – Short description of the package
- `PRINT_SEPARATE_YN` (VARCHAR2) **NOT NULL** – To enable this package element to print as a separate transaction or not
- `ADD_TO_RATE_YN` (VARCHAR2) **NOT NULL** – Add the amount to the rate or not
- `SEPARATELY_SOLD_YN` (VARCHAR2) **NOT NULL** – Can package be sold separately
- `CALCULATION_RULE` (VARCHAR2) – This specifies whether it is a flat rate or per person etc.
- `POSTING_RHYTHM` (VARCHAR2) – Whether this has to be posted daily,or once during the stay etc
- `FORMULA` (VARCHAR2) – User defined formula for posting this package
- `POS_ACCOUNT_YN` (VARCHAR2) – Whether this can be handled in pos or not
- `POS_NEXT_DAY_YN` (VARCHAR2) – If the allowance has to be posted before consumption or not
- `FORECAST_GROUP_CODE` (VARCHAR2) – Not used
- `CURRENCY_CODE` (VARCHAR2) – Currency for the package
- `FROM_VALID_TIME` (DATE) – The starting time on which the package is valid
- `TO_VALID_TIME` (DATE) – The end time on which this package is valid
- `PRODUCT_TYPE` (VARCHAR2) – Type of package (group, element)
- `OUTLET_CODE` (VARCHAR2) – Not used
- `STANDARD_DURATION` (NUMBER) – Not used
- `BOOKING_DURATION` (NUMBER) – Not used
- `FLEXIBLE_DURATION_YN` (VARCHAR2) – Not used
- `STANDARD_PERSONS` (VARCHAR2) – Not used
- `MAX_PERSONS` (VARCHAR2) – Maximum number of persons
- `INVENTORIED_YN` (VARCHAR2) – Keep the package in inventory
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `REDEMPTION_PRODUCT_YN` (VARCHAR2)
- `PKG_FORCAST_GROUP` (VARCHAR2)
- `FORECAST_NEXT_DAY_YN` (VARCHAR2) – Package will be forecasted for consumption the next day.
- `CATERING_YN` (VARCHAR2) – Indicates if this is a catering package.
- `SELL_OWS_YN` (VARCHAR2) – Indicates if this is a bookable via Web Site.
- `DELIVERY_TIME_REQRD_YN` (VARCHAR2) – Indicates if a Delivery Time is required.
- `ARRANGEMENT_CODE` (VARCHAR2) – Arrangement code used for Folio Grouping.
- `LONG_INFO` (VARCHAR2) – Long description of the product.
- `MIN_ADV_BOOK_DAYS` (NUMBER) – Minimum Advance Booking Days required for the product.
- `BEGIN_BOOKING_DATE` (DATE) – Begin sell date of the product.
- `END_BOOKING_DATE` (DATE) – End sell date of the product.
- `EXTERNAL_LOCKED` (VARCHAR2) – Indicator that external system has this locked
- `TICKETS_YN` (VARCHAR2) – Indicates a Ticket Package.
- `OVERRIDE_FIXED_RATE_YN` (VARCHAR2) – Indicates whether or not to override the fixed rate flag on the reservation and recalculate the share amount anyway.
- `GEN_PL_AT_EOD_OF_CO_DATE` (VARCHAR2) – Indicates that the package is configured to generate Profit Loss during EOD on the Day of checkout instead of generating profit loss at the time of Checkout.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESORT_PRODUCTS.RESORT **constraint** OPERA.PKG_FORCAST_GROUPS.RESORT (confidence 0.9)
- OPERA.RESORT_PRODUCTS.PKG_FORCAST_GROUP **constraint** OPERA.PKG_FORCAST_GROUPS.PKG_FORCAST_GROUP (confidence 0.9)
- OPERA.RESORT_PRODUCTS.RESORT **constraint** OPERA.RESORT.RESORT (confidence 0.9)
- OPERA.PRODUCT_POSTING_RULES.RESORT **constraint** OPERA.RESORT_PRODUCTS.RESORT (confidence 0.9)
- OPERA.PRODUCT_POSTING_RULES.PRODUCT **constraint** OPERA.RESORT_PRODUCTS.PRODUCT (confidence 0.9)
- OPERA.ALLOTMENT$PRODUCTS.RESORT **constraint** OPERA.RESORT_PRODUCTS.RESORT (confidence 0.9)
- OPERA.ALLOTMENT$PRODUCTS.PRODUCT_ID **constraint** OPERA.RESORT_PRODUCTS.PRODUCT (confidence 0.9)
- OPERA.RATE_TRANSLATION.RESORT **constraint** OPERA.RESORT_PRODUCTS.RESORT (confidence 0.9)
- OPERA.RATE_TRANSLATION.PRODUCT **constraint** OPERA.RESORT_PRODUCTS.PRODUCT (confidence 0.9)
- OPERA.RESORT_RATE_PRODUCT_PRICES.RESORT **constraint** OPERA.RESORT_PRODUCTS.RESORT (confidence 0.9)
- OPERA.RESORT_RATE_PRODUCT_PRICES.PRODUCT **constraint** OPERA.RESORT_PRODUCTS.PRODUCT (confidence 0.9)
- OPERA.RESERVATION_DEPOSIT_SCHEDULE.RESORT **constraint** OPERA.RESORT_PRODUCTS.RESORT (confidence 0.9)
- OPERA.RESERVATION_DEPOSIT_SCHEDULE.PRODUCT_ID **constraint** OPERA.RESORT_PRODUCTS.PRODUCT (confidence 0.9)
- OPERA.RESORT_RATE_PRODUCTS.RESORT **constraint** OPERA.RESORT_PRODUCTS.RESORT (confidence 0.9)
- OPERA.RESORT_RATE_PRODUCTS.PRODUCT **constraint** OPERA.RESORT_PRODUCTS.PRODUCT (confidence 0.9)
- OPERA.RATE_SET_PRODUCTS.RESORT **constraint** OPERA.RESORT_PRODUCTS.RESORT (confidence 0.9)
- OPERA.RATE_SET_PRODUCTS.PRODUCT **constraint** OPERA.RESORT_PRODUCTS.PRODUCT (confidence 0.9)