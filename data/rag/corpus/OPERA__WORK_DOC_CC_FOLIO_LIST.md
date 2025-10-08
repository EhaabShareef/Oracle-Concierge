# OPERA.WORK_DOC_CC_FOLIO_LIST

## Columns
- `RESP_TYPE` (VARCHAR2) – This is the response type from the credit card company.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `WORKING_DOC_ID` (NUMBER) – Oracle Sequence to identify the folio for Information and Pro-forma folios. This is same as the folio_style column in gst_ar_folio_header table.
- `RESV_NAME_ID_MERCHANT` (NUMBER) – This is the internal identification number for the reservation to which this record applies.
- `FOLIO_VIEW_MERCHANT` (NUMBER) – This is the Window number of the folio to which this record applies.
- `FOLIO_NO_MERCHANT` (NUMBER) – The internal identification number of the Guest Folio to which this credit card settlement applies.
- `BILL_NUMBER_MERCHANT` (NUMBER) – This is the value of the field BILL_NO taken from the table Financial_Transactions, for the Transaction Identification number to which this record applies.
- `REVISION_NUMBER_MERCHANT` (NUMBER) – This is the value of the field REVISION_NO taken from the table Financial_Transactions, for the Transaction Identification number to which this record applies.
- `TRX_AMOUNT` (NUMBER) – This is the value of the field TRX_AMOUNT taken from the table Financial_Transactions, for the Transaction Identification number to which this record applies.
- `LEDGER_AMOUNT` (NUMBER) – This is the NVL result of GUEST_ACCOUNT_CREDIT and DEP_LED_CREDIT taken from the table Financial_Transactions, for the Transaction Identification number to which this record applies.
- `APPROVAL_CODE` (VARCHAR2) – This is the Authorization code against which the settlement has to be made.
- `CREDIT_CARD_TYPE` (VARCHAR2) **NOT NULL** – This is the type of credit card.
- `CREDIT_CARD_NUMBER` (VARCHAR2) – This is the Unique ID or Encrypted Credit Card Number.
- `CREDIT_TRANS_TYPE` (VARCHAR2) – This returns if the credit card was Swiped or Manually entered.
- `APPROVAL_AMOUNT` (NUMBER) – This is the approval amount for the credit card used for this folio.
- `MERCHANT_NUMBER_MERCHANT` (VARCHAR2) – This is the merchant number for the credit card settlement.
- `EXPIRY_DATE_MERCHANT` (VARCHAR2) – This is the expiry date for the credit card used for settlement on this folio.
- `RESP_REF` (VARCHAR2) – This is the response reference from the credit card company.
- `TRX_AMOUNT_MASK` (VARCHAR2) – This is the TRX_AMOUNT column converted to a string using AMOUNT_FORMAT parameter.
- `APPROVAL_AMOUNT_MASK` (VARCHAR2) – This is the SETTLEMENT_AMT column converted to a string using AMOUNT_FORMAT parameter.
- `CC_CURRENCY_CODE` (VARCHAR2) – This is the CC_CURRENCY_CODE column taken from CR_CARD_SETTLE.
- `CC_EXCHANGE_RATE` (NUMBER) – This is the Dynamic Currency Conversion Exchange Rate.
- `CC_CURRENCY_AMOUNT` (VARCHAR2) – This is the Dynamic Currency Conversion Amount converted to a string.
- `DCC_RECEIPT_NO` (NUMBER) – Indicates the receipt number printed for Dynamic Currency Conversion.
- `INSTALLMENTS_MERCHANT` (NUMBER) – This is the number of installments associated with a credit card payment to show on the folio.
- `PROMOTIONAL_TEXT1` (VARCHAR2) – This is the Promotional Text One returned by the credit card company.
- `PROMOTIONAL_TEXT2` (VARCHAR2) – This is the Promotional Text Two returned by the credit card company.
- `CURRENCY_CODE_MERCHANT` (VARCHAR2) – This is currency code used for the credit card payment.
- `SETTLEMENT_AMOUNT_FC` (NUMBER) – This is the credit card Settlement Amount in Foreign Currency.
- `SETTLEMENT_AMOUNT_FC_MASK` (VARCHAR2) – This is the is the Settlement Amount in Foreign Currency converted to a string.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.
- `CREDIT_CARD_ID` (NUMBER) – Stores the Credit Card ID of the credit card posting.

## Synonyms
- opera (weight 4.789999999999991)