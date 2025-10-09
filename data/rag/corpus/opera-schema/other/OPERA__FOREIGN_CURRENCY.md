# OPERA.FOREIGN_CURRENCY

## Columns
- `CURRENCY_CODE` (VARCHAR2) **NOT NULL** – Currency Code.
- `DECIMAL_POSITIONS` (NUMBER) – The number of digits after the decimal to allow for this currency.
- `DESCRIPTION` (VARCHAR2) – A description of this currency.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `TRIAN_METHOD_YN` (VARCHAR2) – Indicates whether the currency is Euro participant.
- `PREVIOUS_LOCAL_CURRENCY_YN` (VARCHAR2) – This will be significant after EURO conversion. The currency before the Euro conversion gets a value Y.
- `CURR_ACTION_ID` (NUMBER) – Internal number to identify the action performed on the Currency Code. Introduced for Business Events.
- `CAN_DELETE_YN` (VARCHAR2) – Decides whether the Currency Code can be deleted. The value will be Y for SID data and N for the values entered by the user.
- `CURRENCY_SYMBOL` (VARCHAR2) – Currency Symbol like $ or EURO symbol
- `SELL_CURRENCY_YN` (VARCHAR2) – Indicates whether this currency code can be sold though currency exchange.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code.
- `INACTIVE_DATE` (DATE) – The Date that the record become inactive.
- `USED_FOR_CC_PAYMENTS_YN` (VARCHAR2) – Indicates if this currency can be used for Credit Card payments.
- `ORDER_BY` (NUMBER) – Display Sequence.
- `MOBILE_YN` (VARCHAR2) – Indicates if this Currency Exchange Rate is available for consumer mobility.
- `FORMAT_MASK` (VARCHAR2) – Format Mask in which the numbers for of this currency to be shown.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.FOREIGN_CURRENCY_LIMITS.CURRENCY_CODE **constraint** OPERA.FOREIGN_CURRENCY.CURRENCY_CODE (confidence 0.9)
- OPERA.FOREIGN_CURRENCY_LIMITS.CHAIN_CODE **constraint** OPERA.FOREIGN_CURRENCY.CHAIN_CODE (confidence 0.9)