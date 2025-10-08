# OPERA.GPMS_NOC_PAYMENT

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property code; used to find the matching reservation in OPERA.
- `LEGACY_NO` (VARCHAR2) **NOT NULL** – Unique ID from legacy system; used to find the matching reservation in OPERA.
- `FOLIO_VIEW` (NUMBER) – Folio window number.
- `CC_TYPE` (VARCHAR2) – Credit card type.
- `PAYMENT_METHOD` (VARCHAR2) **NOT NULL** – Payment method.
- `CREDIT_CARD_NUMBER_4_DIGITS` (VARCHAR2) – Last 4 digits of credit card number.
- `CREDIT_CARD_EXPIRATION_DT_STR` (VARCHAR2) – Credit card expiration date; month and year.
- `CREDIT_CARD_NUMBER_STR` (VARCHAR2) – Credit card vault token.
- `CREDIT_CARD_NAME` (VARCHAR2) – Name on credit card.
- `ORIGINAL_APPROVAL_CODE` (VARCHAR2) – Original approval code.
- `LATEST_APPROVAL_CODE` (VARCHAR2) – Lasted approval code.
- `TOTAL_APPROVAL_AMOUNT` (NUMBER) – Total approval amount.
- `PRIMARY_CARD_YN` (VARCHAR2) – Primary payment method (not used).
- `SEQ_NO` (NUMBER) – Unique sequence number; populated by SQL Loader and used internally during processing.
- `PROCESSED_YN` (VARCHAR2) – Indicates if the record has been processed successfully; used internally during processing.
- `CREDIT_CARD_EXPIRATION_DATE` (DATE) – Credit card expiration date in DATE format; used internally during processing.

## Synonyms
- opera (weight 4.789999999999991)