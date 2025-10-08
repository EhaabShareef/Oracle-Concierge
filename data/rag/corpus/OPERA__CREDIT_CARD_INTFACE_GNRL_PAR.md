# OPERA.CREDIT_CARD_INTFACE_GNRL_PAR

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `HOTEL_ID` (VARCHAR2) – Hotel Id.
- `TIME_OUT` (NUMBER) – Number of seconds to wait for a reply from the credit card interface.
- `AMOUNT_PERCENT` (NUMBER) – The Fixed amount or the Percentage value as applicable to the rule that corresponds to this record.
- `AUTHORIZATION_AT_CHECKIN_YN` (VARCHAR2) – Flag to specify if the system should automatically go for credit card authorization during guest check-in
- `AUTH_STLMT_AT_CHECK_OUT_YN` (VARCHAR2) – Flag to specify if the system should automatically settle the outstanding balance of the guest folio during guest check-out.
- `ON_LINE_SETTLEMENT_YN` (VARCHAR2) – Flag to specify if the system supports On-line Settlements. This flag and the BATCH_SETTLEMENT_YN flag are mutually exclusive.
- `BATCH_SETTLEMENT_YN` (VARCHAR2) – Flag to specify if the system supports Batch Settlements. This flag and the ON_LINE_SETTLEMENT_YN flag are mutually exclusive.
- `NIGHT_AUDIT_REMOTE_AUTH_YN` (VARCHAR2) – Flag with valid values Y or N.
- `COURTSEY_CARD_HANDLING_YN` (VARCHAR2) – Flag to specify if the system supports Courtesy Cards
- `CREDIT_CARD_USAGE_CHOICES_YN` (VARCHAR2) – Flag with valid values Y or N
- `CREDIT_CARD_TYPE_CHECK_YN` (VARCHAR2) – Flag to specify if the system should perform Credit Card Type checks when card numbers are typed in manually
- `CC_OVER_HTTP_ENABLED_YN` (VARCHAR2) – Flag to specify HTTP is enabled
- `CC_HTTP_SERVICE_PROVIDER` (VARCHAR2) – Service provider name
- `CC_HTTP_SERVICE_URL` (VARCHAR2) – Complete URL Name
- `CC_DEFAULT_CASHIER` (NUMBER) – default cashier number
- `SDC_LOCATION_YN` (VARCHAR2) – flag indicates to send resort code in the field of 8002
- `SDC_TERMINAL_YN` (VARCHAR2) – flag to send AMEX in field 109
- `CC_AMEX_DIRECT_YN` (VARCHAR2)
- `CC_EOD_YN` (VARCHAR2) – Flag to request sending End of Day (End of Batch 0806)
- `SEND_TOTAL_TAX_YN` (VARCHAR2) – Specifies if the system is required to send Total Tax amounts in settlement requests to the interface.
- `MAX_DAYS_TO_AUTHORIZE` (NUMBER) – Maximum number of stay days for which a credit card will be authorized upon Check-In or during End Of Day.
- `AMOUNT` (NUMBER) – Default Amount to be used in credit card authorizations when authorization rule involves a flat amount.
- `PERCENTAGE` (NUMBER) – Default Percentage to be used in credit card authorizations when authorization rule involves a Percentage.
- `AUTHORIZATION_DURING_STAY_YN` (VARCHAR2) – Authorization after checkin and during the stay.
- `MANUAL_AUTH_YN` (VARCHAR2) – Manual Authorization Notification for creditcard transactions.
- `AUTO_AUTH_ACTIVE_YN` (VARCHAR2) – Indicates if the Automatic Credit Card Authorization Scheduling functionality is active.
- `AUTO_AUTH_INTERVAL` (NUMBER) – Specifies the interval in minutes after completion of an automatic credit card authorization and the start of the next instance.
- `CVV2_CHECK_YN` (VARCHAR2) – Determines if this payment type captures the Credit Card Security Code (CVV2)  during payment.
- `ADDRESS_VERIFICATION_YN` (VARCHAR2) – Determines if this payment type captures the credit card billing address information during payment.
- `INSTALLMENTS_ACTIVE_YN` (VARCHAR2) – Is Installment functionality available?
- `MAX_INSTALLMENTS` (NUMBER) – Maximum number of Installments allowed.
- `STORE_OFFLINE_SETTLEMENTS_YN` (VARCHAR2) – Indicates if the property wants to store failed Online Settlements (due to the credit card interface not running) and process them offline at the end of the day.
- `AUTHORIZATION_VALID_FOR_DAYS` (NUMBER) – Indicates the number of days for which an approval code is valid from the day it is obtained.
- `ALT_CHAIN_CODE` (VARCHAR2) – Alternate Chain Code to be used in Credit Card messages.
- `USE_CHAIN_IN_CC_MSGS_YN` (VARCHAR2) – Indicates if the Alternate Chain Code is used in Credit Card Messages.
- `OTHER_WIN_APPROVAL_CALC_METHOD` (NUMBER) – Number that identifies the default calculation rule for approval amount for windows other than 1.
- `OTHER_WIN_APPROVAL_AMOUNT` (NUMBER) – Default Amount to be used in credit card authorizations when authorization rule for windows other than 1 involves a flat amount.
- `OTHER_WIN_APPROVAL_PERCENTAGE` (NUMBER) – Default Percentage to be used in credit card authorizations when authorization rule for windows other than 1 involves a flat amount.
- `CC_REVERSAL_ALLOWED_YN` (VARCHAR2) – Flag to specify if during payments made using credit cards, the system should reverse prior authorizations done to other credit cards for the same reservation.
- `IGNORE_DEPOSITS_YN` (VARCHAR2) – Ignore deposits paid for calculation of the amount to be authorized.
- `BONUS_CHECK_VALIDATION_YN` (VARCHAR2) – Flag to specify if the system should perform Bonus Check Validations.
- `AUTH_REQUIRED_AT_CHECKIN_YN` (VARCHAR2) – Flag to specify if credit card authorization is required at Checkin. No checkin can be performed if authorization is declined/timedout.
- `APPROVAL_AMOUNT_CALC_METHOD` (NUMBER) – Number that identifies the calculation rule for approval amount. Valid Values and their meanings are  (1) -->Sum(Daily Rate)  (2)-->Sum(Daily Rate + Amount) (3) -->Sum(Daily Rate + (Persons*Amount)) (4) -->Sum(Daily Rate) + Percentage (5) -->Amount (6) --

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.CREDIT_CARD_INTERFACE_SETUPS.RESORT **constraint** OPERA.CREDIT_CARD_INTFACE_GNRL_PAR.RESORT (confidence 0.9)