# OPERA.RESORT_RATE_PRODUCTS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `RATE_CODE` (VARCHAR2) **NOT NULL** – The rate code for which this product is valid
- `PRODUCT` (VARCHAR2) **NOT NULL** – The product which is valid for this rate code /resort
- `GROUP_PRODUCT` (VARCHAR2) – Product is part of a group
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – The description of this product at this particular property for this rate code
- `ADD_TO_RATE_YN` (VARCHAR2) – Add the amount to the rate or not
- `CALCULATION_RULE` (VARCHAR2) – This specifies whether it is a flat rate or per person etc.
- `POSTING_RHYTHM` (VARCHAR2) – Whether this has to be posted daily,or once during the stay etc
- `FORMULA` (VARCHAR2) – Not used
- `POS_ACCOUNT_YN` (VARCHAR2) – Whether this can be handled in pos or not
- `POS_NEXT_DAY_YN` (VARCHAR2) – If the allowance has to be posted before consumption or not
- `FORECAST_GROUP_CODE` (VARCHAR2) – Not used
- `CURRENCY_CODE` (VARCHAR2) – Currency for the package
- `FROM_VALID_TIME` (DATE) – The starting time on which the package is valid
- `TO_VALID_TIME` (DATE) – The ending time on which the package is valid
- `INCLUDED_QTY_IN_RATE` (NUMBER) – Default quantity when attached to the rate
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `FORECAST_NEXT_DAY_YN` (VARCHAR2) – Package will be forecasted for consumption the next day.
- `DELIVERY_TIME_REQRD_YN` (VARCHAR2) – Delivery Time Required Flag.
- `BEGIN_BOOKING_DATE` (DATE) – Begin sell date of the product.
- `END_BOOKING_DATE` (DATE) – End sell date of the product.
- `GEN_PL_AT_EOD_OF_CO_DATE` (VARCHAR2) – Indicates that the package is configured to generate Profit Loss during EOD on the Day of checkout instead of generating profit loss at the time of Checkout.
- `MIN_ADV_BOOK_DAYS` (NUMBER) – Minimum Advance Booking Days required for the product.
- `PRINT_SEPARATE_YN` (VARCHAR2) – To enable this package element to print as a separate transaction or not
- `OVERRIDE_FIXED_RATE_YN` (VARCHAR2) – Indicates whether or not to override the fixed rate flag on the reservation and recalculate the share amount anyway.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESORT_RATE_PRODUCTS.RESORT **constraint** OPERA.RATE_HEADER.RESORT (confidence 0.9)
- OPERA.RESORT_RATE_PRODUCTS.RATE_CODE **constraint** OPERA.RATE_HEADER.RATE_CODE (confidence 0.9)
- OPERA.RESORT_RATE_PRODUCTS.RESORT **constraint** OPERA.RESORT_PRODUCTS.RESORT (confidence 0.9)
- OPERA.RESORT_RATE_PRODUCTS.PRODUCT **constraint** OPERA.RESORT_PRODUCTS.PRODUCT (confidence 0.9)