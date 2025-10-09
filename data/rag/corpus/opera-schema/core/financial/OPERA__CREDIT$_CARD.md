# OPERA.CREDIT$_CARD

## Columns
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `EXTRA_PERC` (NUMBER) – Extra Percentage.
- `CREDIT_LIMIT` (NUMBER) – Credit Limit
- `CARD_TYPE` (VARCHAR2) **NOT NULL** – The unique identifier for this credit card type.
- `CC_TYPE_IFC` (VARCHAR2) – Abbreviates the card_type and is used exclusively for the interface.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `NUMBER_DIGITS` (NUMBER) – The number of digits to allow for this type of credit card.
- `DESCRIPTION` (VARCHAR2) – A description of this credit card type.
- `TRX_CODE` (VARCHAR2) – Transaction Code
- `ISSUE_NUMBER` (NUMBER) – Issue number for switch cards.
- `START_DATE` (NUMBER) – Start date for switch cards.
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `POST_YN` (VARCHAR2)
- `CARD_NUMBER_LENGTH` (VARCHAR2) – Comma separated credit card number lengths.
- `CARD_PREFIX` (VARCHAR2) – Comma separated prefixes for credit card.
- `VALIDATION_RULE` (VARCHAR2) – Validation rule to be used for card validation. MOD7, MOD10, USER and NONE
- `FORMULA` (VARCHAR2) – Formula to used for card validation. Only valid in case of user defined validation.
- `TRX_USAGE1` (VARCHAR2) – Transaction Code for Card Usage 1, for ex. Credit Card
- `TRX_USAGE2` (VARCHAR2) – Transaction Code for Card Usage 2, for ex. Debit Card
- `ORDER_BY` (NUMBER) – Display Sequence
- `AUTH_AT_CHECKIN_YN` (VARCHAR2) – Authorization has to be done during check in.
- `AUTH_REVERSAL_YN` (VARCHAR2) – Authorization reversal  has to be done.
- `AUTH_DURING_STAY_YN` (VARCHAR2) – Authorization is done during stay.
- `ADDRESS_VERIFICATION_YN` (VARCHAR2) – Determines if this payment type captures the credit card billing address information during payment.
- `PROMPT_AT_CHECKIN_YN` (VARCHAR2) – Prompt user to go to cashiering after Check-In if this value equals 'Y'.
- `CHIP_PIN_YN` (VARCHAR2) – Indicates if the payment type can be used with the chip and pin card functionality.
- `RESV_PAYMENT_YN` (VARCHAR2) – Indicates if the card type can be used as a payment method for a reservation.
- `CALC_POINTS` (VARCHAR2) – Indicates if points have to be calculated. [A]lways, [P]rompt to check. NULL = No points will be calculated.
- `AUTOPAY_AT_CHECKIN_YN` (VARCHAR2) – Determines if this payment type can be used in Auto Advance Bill and Payment process after Check-In if this value equals 'Y'.
- `CC_TRX_FEE_PCT` (NUMBER) – Fee (surcharge) percentage amount for a credit card transaction.
- `CC_TRX_FEE_THRESHOLD` (NUMBER) – Fee (surcharge) threshold that will indicate the minimum credit card transaction amount for which the fee applies.
- `BONUS_CHECK_TYPE` (VARCHAR2) – Bonus Check Type (Scandic - S1,S2,S3)
- `CURRENCY_CODE` (VARCHAR2) – Currency code attached to the credit card payment type. Not applicable for non credit card payment types. A null value will be treated as the property�s currency code.
- `PRINT_AUTH_RECEIPT_YN` (VARCHAR2) – Indicates if an Authorization Receipt needs to be printed.
- `CASH_SURCHARGE_YN` (VARCHAR2) – Indicates that the payment method selected is subject to an additional surcharge. The surcharge amount / percentage is based on range of amount. The functionality is introduced for Algeria and is only applicable for Cash.
- `EXPIRATION_RULE` (VARCHAR2) – Expiration Rule
- `FORMAT_MASK` (VARCHAR2) – The format mask for use by the system when entering a credit card #.
- `MERCHANT_NUMBER` (VARCHAR2) – The merchant # to use when settling / transmitting credit card information.
- `CVV2_CHECK_YN` (VARCHAR2) – Determines if this payment type captures the Credit Card Security Code (CVV2) during payment.
- `AUTH_STLMT_AT_CHECK_OUT_YN` (VARCHAR2) – Indicates if this payment method supports credit card interface functionality of sending a combined message for Auth & Settlement.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESORT_CREDIT_CARD.RESORT **constraint** OPERA.CREDIT$_CARD.RESORT (confidence 0.9)
- OPERA.RESORT_CREDIT_CARD.CARD_TYPE **constraint** OPERA.CREDIT$_CARD.CARD_TYPE (confidence 0.9)
- OPERA.MEMBERSHIP_PAYMENT_TYPES.RESORT **constraint** OPERA.CREDIT$_CARD.RESORT (confidence 0.9)
- OPERA.MEMBERSHIP_PAYMENT_TYPES.PAYMENT_TYPE **constraint** OPERA.CREDIT$_CARD.CARD_TYPE (confidence 0.9)