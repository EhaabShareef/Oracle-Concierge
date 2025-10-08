# OPERA.COMPUTED_COMMISSIONS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `PREPAID_COMM` (NUMBER) – Amount paid to TA/Source.
- `AR_AMOUNT` (NUMBER) – Receivables Amount.
- `VAT_AMOUNT` (NUMBER) – Tax Amount for Commission.
- `COMM_STATUS` (VARCHAR2) – Commission status.
- `COMMISSION_HOLD_CODE` (VARCHAR2) – Commission Hold Code.
- `COMMISSION_HOLD_DESC` (VARCHAR2) – Hold Code Description.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `COMM_TYPE` (VARCHAR2) – Type of commission.
- `TA_COMM_CODE` (VARCHAR2) – Commission Code for TA/Source.
- `MANUAL_EDIT_YN` (VARCHAR2) – Stores the manually entered amount.
- `PAYEE_TYPE` (VARCHAR2) – Payee Type Code.
- `MANUAL_RESV_YN` (VARCHAR2) – Indicates if the reservation was added from the Commissions menu and attached to the travel agent or source.
- `REMARKS` (VARCHAR2) – Remarks for the commission.
- `PPD_REMARKS` (VARCHAR2) – Remarks for the prepaid commission.
- `PPD_EDIT_YN` (VARCHAR2) – Prepaid commission was edited Y/N.
- `DECIMAL_POSITIONS` (NUMBER) – Decimal Positions for TA/Source Currency Format.
- `EXCHANGE_RATE` (NUMBER) – Exchange Rate for the TA/Source Currency.
- `BUSINESS_DATE_CREATED` (DATE) – The Business Date on which the reservation was created.
- `COMM_CODE_DIFF_YN` (VARCHAR2) – Whether reservation has different rates codes of different commission codes.
- `DEPARTURE` (DATE) – Departure date of the reservation.
- `ADJUSTMENT_NOTE` (VARCHAR2) – Contains notes about user actions when user manually adjusts commission.
- `AR_YN` (VARCHAR2) – Indicate that this commission should be treated as a direct bill settlement.
- `TAX_FILE_STATUS` (VARCHAR2) – Record status for 1099 report ( [N]-not sent, [Y]-sent, [M]-modified )
- `TAX_FILE_DATE` (DATE) – Date when this record has been extracted for 1099 report.
- `OWNER_COMM_PROCESSED_YN` (VARCHAR2) – Indicates if commission for owner has been processed.
- `COMMISSION_ID` (NUMBER) **NOT NULL** – Primary Key.
- `BEGIN_DATE` (DATE) **NOT NULL** – The start date of the date interval.
- `END_DATE` (DATE) **NOT NULL** – The end date of the date interval.
- `TRAVEL_AGENT_ID` (NUMBER) **NOT NULL** – TA/Source ID.
- `GROSS_COMM_AMT` (NUMBER) – Commission for TA.
- `PAYMENT_ID` (NUMBER) – Unique ID used for individual TAs when they paid.
- `COMMISSIONABLE_REVENUE` (NUMBER) – Amount for which TA/Source receives commission.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Reservation Name ID to which TA/Source is attached.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.COMPUTED_COMMISSIONS.PAYMENT_ID **constraint** OPERA.COMMISSION_PAYMENTS.PAYMENT_ID (confidence 0.9)
- OPERA.COMPUTED_COMMISSIONS.TRAVEL_AGENT_ID **constraint** OPERA.NAME.NAME_ID (confidence 0.9)