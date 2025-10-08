# OPERA.CC$_AUTH_LOG

## Columns
- `RESORT` (VARCHAR2) – The property that the record belongs to
- `BUSINESS_DATE` (DATE) – Business Date that this record corresponds to.
- `ROOM` (VARCHAR2) – Room Number that this record corresponds to.
- `RESV_NAME_ID` (NUMBER) – Reservation Id. that this record corresponds to.
- `CREDIT_CARD_NUMBER` (VARCHAR2) – Credit Card Number
- `CREDIT_CARD_TYPE` (VARCHAR2) – Credit Card Type  ( VA / MC / AX / DI etc ).
- `EXPIRY_DATE` (DATE) – Expiry Date of the credit card.
- `AUTHORIZATION_COUNT` (NUMBER) – The authorization attempt count.
- `APPROVAL_AMOUNT` (NUMBER) – Amount for which the authorization is sought.
- `TOTAL_APPROVAL_AMOUNT` (NUMBER) – Total amount approved on the credit card before this authorization attempt
- `AUTH_STATUS` (VARCHAR2) – Status of authorization.  ( S for Success & F for Failure ).
- `APPROVAL_CODE` (VARCHAR2) – Approval Code sent by the credit card company ( Applicable only for Successful Attempts ).
- `REASON_TEXT` (VARCHAR2) – Reason for Failure ( Applicable only for failed attempts )
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (VARCHAR2) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `FOLIO_VIEW` (NUMBER) – Folio Window that this record corresponds to.
- `TMP_CCN` (VARCHAR2) – Temporary Credit Card number.
- `TMP_EDS` (VARCHAR2) – Temporary Expiry Date.
- `TRANSACTION_TYPE` (VARCHAR2) – Process that went out for authorization/Settlement.
- `AUTH_SETTLE_FLAG` (VARCHAR2) – [A]uthorization / [S]ettlement Flag.
- `NAME_ID` (NUMBER) – Reference to Profile ID.
- `AR_NUMBER` (NUMBER) – Reference to AR Account ID.
- `AUTH_SEQUENCE_NO` (NUMBER) – Authorization�s Sequence Number.
- `APPROVAL_AMOUNT_FC` (NUMBER) – Approval amount in foreign currency.
- `GUID` (RAW) – Unique Row Identifier.
- `BATCH_ID` (NUMBER) – Credit Card Batch Authorization Identifier.
- `EXPIRY_DATE_STR` (VARCHAR2) – Encrypted credit card expiration date.
- `UPDATE_USER` (VARCHAR2) – The user that modified the record
- `CREDIT_CARD_ID` (NUMBER) – Internal ID for the credit card. Links to NAME$_CREDIT_CARD table.
- `CURRENCY_CODE` (VARCHAR2) – Currency in which approval / settlement amount is obtained. Applicable only when ADVANCED_CREDIT_CARD_HANDLING is active.

## Synonyms
- opera (weight 4.789999999999991)