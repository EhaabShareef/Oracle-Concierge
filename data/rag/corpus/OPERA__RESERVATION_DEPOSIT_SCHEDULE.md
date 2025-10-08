# OPERA.RESERVATION_DEPOSIT_SCHEDULE

## Columns
- `RESV_DEPOSIT_SCHEDULE_ID` (NUMBER) **NOT NULL** – Internal
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Who is this payment schedule to be billed?
- `PRODUCT_ID` (VARCHAR2) – Package code for a package deposit
- `DEPOSIT_AMOUNT` (NUMBER) – The amount of the deposit for this payment schedule
- `DEPOSIT_DUE_DATE` (DATE) – The date this payment schedule is due.
- `CANCEL_PNLTY_AMOUNT` (NUMBER) – Amount to be charged for a cancellation
- `CANCEL_DEADLINE` (DATE) – Date the reservation can be cancelled
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `INSERT_ACTION_INSTANCE_ID` (NUMBER) – Internal
- `PAYMENT_FLAG` (VARCHAR2) – Not used
- `DESCRIPTION` (VARCHAR2) – Depost schedule description
- `EXCHANGE_RATE_INFO` (VARCHAR2) – Exchange Rate info used when the deposit was requested only if Rate code is in a difference currency.
- `RULE_CODE` (VARCHAR2) – Rule Code used for Deposit or Cancellation Schedule.
- `RATE_DC_SEQ` (NUMBER) – Key of the scheduled deposit/cancellation rule for automatic deposit requests.
- `ROOM_DEPOSIT` (NUMBER) – Deposit Amount due to pure room charges.
- `ACTIVITY_DEPOSIT` (NUMBER) – Deposit Amount for the Activity. Populated by Concept system currently.
- `EXTERNAL_ID` (VARCHAR2)
- `MANUAL_YN` (VARCHAR2) – Indicates if this record was manually created.
- `DEPOSIT_REQ_RECEIPT_NO` (NUMBER) – Stores the unique identifier for each deposit request.
- `DEPOSIT_REQ_REVERSAL_YN` (VARCHAR2) – Identifies if this record is a deposit request reversal.
- `DEPOSIT_REQ_LINK_ID` (NUMBER) – ID will be populated for reversal records to link the main deposit request.
- `TRX_DATE` (DATE) – The date when a deposit request receipt was generated.
- `TYPE` (VARCHAR2) – Type of reservation
- `PERCENTAGE` (NUMBER) – Percentage of the deposit requested
- `DML_SEQ_NO` (NUMBER) – Internal
- `PROCESSED_YN` (VARCHAR2) – Indicates that a Deposit or Cancellation Rule has been processed
- `FOREIGN_DEPOSIT_AMOUNT` (NUMBER) – Deposit Amount in Foreign currency if Rate code is in a different currency.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESERVATION_DEPOSIT_SCHEDULE.RESORT **constraint** OPERA.RESERVATION_NAME.RESORT (confidence 0.9)
- OPERA.RESERVATION_DEPOSIT_SCHEDULE.RESORT **constraint** OPERA.RESORT_PRODUCTS.RESORT (confidence 0.9)
- OPERA.RESERVATION_DEPOSIT_SCHEDULE.PRODUCT_ID **constraint** OPERA.RESORT_PRODUCTS.PRODUCT (confidence 0.9)
- OPERA.RESERVATION_DEPOSIT_SCHEDULE.RESV_NAME_ID **constraint** OPERA.RESERVATION_NAME.RESV_NAME_ID (confidence 0.9)