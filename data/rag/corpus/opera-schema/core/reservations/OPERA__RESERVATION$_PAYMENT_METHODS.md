# OPERA.RESERVATION$_PAYMENT_METHODS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – The reservation that the record belongs to.
- `FOLIO_VIEW` (NUMBER) **NOT NULL** – Folio Window.
- `PAYMENT_METHOD` (VARCHAR2) – Indicates the payment method to be used to pay for this folio window.
- `CREDIT_CARD_ID` (NUMBER) – Internal ID of the credit card attached to this folio window.
- `APPROVAL_AMOUNT_CALC_METHOD` (NUMBER) – Rule ID to be used for calculation of approval amount.
- `AMOUNT_PERCENT` (NUMBER) – Percentage of room rate OR a flat amount.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `INSERT_DATE` (DATE) – The date the record was created.
- `EMAIL_FOLIO_YN` (VARCHAR2) – Indicates if the generated Folio for the Folio Window should be send via EMAIL.
- `EMAIL_ADDRESS` (VARCHAR2) – Email Address associated with the Folio Window.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `BONUS_CHECK_ID` (NUMBER) – Identifier for the Bonus Check.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `DIRECT_BILL_VERIFY_RESPONSE` (VARCHAR2) – Store the approval code received from the credit card interface when verification is done for a direct bill.

## Synonyms
- opera (weight 4.789999999999991)