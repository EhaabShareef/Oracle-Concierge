# OPERA.RESERVATION_PRODUCT_PRICES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Internal reservation name id.
- `RESERVATION_PRODUCT_ID` (NUMBER) **NOT NULL** – Internal ID, links to reservation_products table.
- `CONSUMPTION_DATE` (DATE) **NOT NULL** – The consumption date of the package.
- `PRODUCT` (VARCHAR2) **NOT NULL** – The product which is valid for this rate code / Property.
- `PRICE` (NUMBER) **NOT NULL** – Product Price.
- `ALLOWANCE_AMOUNT` (NUMBER) – Allowance for the product.
- `BUCKET2_PRICE` (NUMBER) – Product price for children in age bucket2.
- `BUCKET3_PRICE` (NUMBER) – Product price for children in age bucket3.
- `BUCKET3_ALLOWANCE_AMOUNT` (NUMBER) – Allowance for the product for children in age bucket3.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `DELIVERY_TIME` (DATE) – Delivery Time.
- `RESERVATION_DATE` (DATE) – The reservation date of the package.
- `FIXED_PACKAGE_YN` (VARCHAR2) – Fixing the package rates at the package level. This will not refresh the prices / allowances from configuration when manually refreshed.
- `QTY_EXCLUDED` (NUMBER) – Quantity of the product to be excluded on the day.
- `QUANTITY` (NUMBER) – Quantity of the package.
- `POS_ACCOUNT_YN` (VARCHAR2) – Indicates whether this package is an allowance package.
- `ADD_TO_RATE_YN` (VARCHAR2) – When checked the package amount will be added to the rate amount.
- `PRINT_SEPARATE_YN` (VARCHAR2) – This package price will be posted to the guest account as a separate charge during the End of Day.
- `POS_NEXT_DAY_YN` (VARCHAR2) – When checked indicates that the allowance will be posted during end of day to allow the consumption the following day.
- `POSTING_RHYTHM` (VARCHAR2) – Indicates the posting rhythm: posted daily, once during the stay, etc.
- `PRODUCT_SOURCE` (VARCHAR2) – Indication of where the product is coming from i.e. whether the product is coming from Rate header / Rate detail.
- `ORIG_BUCKET3_PRICE` (NUMBER) – The original product price for children in age bucket3.
- `ORIG_BUCKET3_ALLOWANCE_AMOUNT` (NUMBER) – The original allowance for this product for children in age bucket3.
- `OVERRIDE_FIXED_RATE_YN` (VARCHAR2) – Indicates whether or not to override the fixed rate flag on the reservation and recalculate the share amount anyway.
- `ORIG_BUCKET2_PRICE` (NUMBER) – The original product price for children in age bucket2.
- `ORIG_BUCKET2_ALLOWANCE_AMOUNT` (NUMBER) – The original allowance for this product for children in age bucket2.
- `ORIG_ALLOWANCE` (NUMBER) – The original allowance for the package.
- `GEN_PL_AT_EOD_OF_CO_DATE` (VARCHAR2) – Indicates that the package is configured to generate Profit Loss during EOD on the Day of checkout instead of generating profit loss at the time of Checkout.
- `ORIG_PRICE` (NUMBER) – The original package price.
- `BUCKET2_ALLOWANCE_AMOUNT` (NUMBER) – Allowance for the product for children in age bucket2.
- `CALCULATION_RULE` (VARCHAR2) – This specifies the rule to calculate the price of the package e.g. flat rate, per person etc. Allowable values are [F]lat, per [P]erson, per [C]hild, per [R]oom, per [A]dult

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESERVATION_PRODUCT_PRICES.RESV_NAME_ID **constraint** OPERA.RESERVATION_PRODUCTS.RESV_NAME_ID (confidence 0.9)
- OPERA.RESERVATION_PRODUCT_PRICES.RESERVATION_PRODUCT_ID **constraint** OPERA.RESERVATION_PRODUCTS.RESERVATION_PRODUCT_ID (confidence 0.9)
- OPERA.RESERVATION_PRODUCT_PRICES.RESORT **constraint** OPERA.RESERVATION_PRODUCTS.RESORT (confidence 0.9)