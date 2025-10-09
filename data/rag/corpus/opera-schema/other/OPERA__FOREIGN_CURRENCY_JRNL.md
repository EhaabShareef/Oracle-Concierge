# OPERA.FOREIGN_CURRENCY_JRNL

## Columns
- `CURRENCY_CODE` (VARCHAR2) – Currency Code.
- `DECIMAL_POSITIONS` (NUMBER) – The number of digits after the decimal to allow for this currency.
- `DESCRIPTION` (VARCHAR2) – Description of this currency
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `TRIAN_METHOD_YN` (VARCHAR2) – Indicates whether the currency is Euro participant.
- `PREVIOUS_LOCAL_CURRENCY_YN` (VARCHAR2) – This will be significant after EURO conversion. The currency before the Euro conversion gets a value Y.
- `USED_FOR_CC_PAYMENTS_YN` (VARCHAR2) – Indicates if this currency can be used for Credit Card payments.
- `CHAIN_CODE` (VARCHAR2) – Chain Code.
- `GUID` (RAW) – Unique Row Identifier.
- `SELL_CURRENCY_YN` (VARCHAR2) – Indicates whether this currency code can be sold though currency exchange.
- `INACTIVE_DATE` (DATE) – The Date that the record become inactive.
- `FORMAT_MASK` (VARCHAR2) – Format Mask in which the numbers for of this currency to be shown.
- `CURR_ACTION_ID` (NUMBER) – Internal number to identify the action performed on the Currency Code. Introduced for Business Events.
- `OLD_CURR_ACTION_ID` (NUMBER) – Old Internal number to identify the action performed on the Currency Code. Introduced for Business Events.

## Synonyms
- opera (weight 4.789999999999991)