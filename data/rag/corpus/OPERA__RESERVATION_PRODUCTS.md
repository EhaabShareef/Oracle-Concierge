# OPERA.RESERVATION_PRODUCTS

## Columns
- `RESERVATION_PRODUCT_ID` (NUMBER) **NOT NULL** – Internal
- `RATE_CODE` (VARCHAR2) – Rate code on the reservation
- `QUANTITY` (NUMBER) – Number of packages attached
- `BEGIN_DATE` (DATE) – Package begin date
- `DML_SEQ_NO` (NUMBER) – Internal
- `END_DATE` (DATE) – Package end date
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `INSERT_ACTION_INSTANCE_ID` (NUMBER) – Internal
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Internal reservation name ID.
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `PRODUCT_ID` (VARCHAR2) **NOT NULL** – Package code
- `QTY_EXCLUDED` (NUMBER) – Quantity of the product that is excluded.
- `AWARD_CODE` (VARCHAR2) – Award code used to redeem the product
- `POINTS` (NUMBER) – Points consumed to redeem this product
- `FORMULA` (VARCHAR2) – User defined formula to post this package.
- `POSTING_RHYTHM` (VARCHAR2) – Indicates the posting rhythm: posted daily, once during the stay, etc.
- `CURRENCY_CODE` (VARCHAR2) – Currency for the package.
- `PRODUCT_GROUP` (VARCHAR2) – The product group this product belongs to.
- `DELIVERY_TIME` (DATE) – Delivery Time.
- `POS_ACCOUNT_YN` (VARCHAR2) – Indicates whether this package is an allowance package.
- `ADD_TO_RATE_YN` (VARCHAR2) – When checked the package amount will be added to the rate amount.
- `PRINT_SEPARATE_YN` (VARCHAR2) – This package price will be posted to the guest account as a separate charge during the End of Day.
- `POS_NEXT_DAY_YN` (VARCHAR2) – Indicates that the allowance will be posted during end of day to allow the consumption for the following day.
- `CALCULATION_RULE` (VARCHAR2) – Specifies the rule how to calculate the package price, e.g. flat rate, per person etc. Allowable values are [F]lat, per [P]erson, per [C]hild, per [R]oom, per [A]dult
- `FROM_VALID_TIME` (DATE) – The package will be available for consumption starting from this time.
- `TO_VALID_TIME` (DATE) – The package will NOT be available for consumption after this time.
- `FORECAST_NEXT_DAY_YN` (VARCHAR2) – Package will be forecasted for consumption the next day.
- `CATERING_YN` (VARCHAR2) – Indicates if this is a catering package.
- `FIXED_PACKAGE_YN` (VARCHAR2) – Fixing the package rates at the package level. This will not refresh the prices / allowances from configuration when manually refreshed.
- `TICKETS_YN` (VARCHAR2) – Indicates a Reservation Ticket Package.
- `OVERRIDE_FIXED_RATE_YN` (VARCHAR2) – Indicates whether or not to override the fixed rate flag on the reservation and recalculate the share amount anyway.
- `BASED_ON_RULE` (VARCHAR2) – Resv. Auto Attach Rule Code that added this Product.
- `PRODUCT_SOURCE` (VARCHAR2) – This has been introduced to indicate the source of the product. i.e. When you go to reservation screen and open up the products screen to select / deselect a product, if the product is de-selected, the source (whether it is coming from Rate header / Rate

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESERVATION_PRODUCTS.RESV_NAME_ID **constraint** OPERA.RESERVATION_NAME.RESV_NAME_ID (confidence 0.9)
- OPERA.RESERVATION_PRODUCTS.RESORT **constraint** OPERA.RESERVATION_NAME.RESORT (confidence 0.9)
- OPERA.RESERVATION_PRODUCT_PRICES.RESV_NAME_ID **constraint** OPERA.RESERVATION_PRODUCTS.RESV_NAME_ID (confidence 0.9)
- OPERA.RESERVATION_PRODUCT_PRICES.RESERVATION_PRODUCT_ID **constraint** OPERA.RESERVATION_PRODUCTS.RESERVATION_PRODUCT_ID (confidence 0.9)
- OPERA.RESERVATION_PRODUCTS.RESORT **constraint** OPERA.RESV_AUTO_ATTACH_RULES.RESORT (confidence 0.9)
- OPERA.RESERVATION_PRODUCTS.BASED_ON_RULE **constraint** OPERA.RESV_AUTO_ATTACH_RULES.RULE_CODE (confidence 0.9)
- OPERA.RESERVATION_PRODUCT_PRICES.RESORT **constraint** OPERA.RESERVATION_PRODUCTS.RESORT (confidence 0.9)