# OPERA.RESERVATION_CANCEL_POLICY

## Columns
- `RESV_CANCEL_POLICY_ID` (NUMBER) **NOT NULL** – Internal
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Internal Reservation Number
- `TYPE` (VARCHAR2) – Type of Reservation
- `DESCRIPTION` (VARCHAR2) – Description of the Cancel Policy
- `PERC_CANCEL` (NUMBER) – Percentage to be charged for the cancellation
- `CANCEL_DATE` (DATE) – Date the reservation was cancelled
- `PERC_DUE` (NUMBER) – Percentage due for the cancellation
- `ROOM_NIGHTS` (NUMBER) – Number of nights the reservation is for
- `CANCEL_AMOUNT` (NUMBER) – Amount to be charged for the cancellation
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `DML_SEQ_NO` (NUMBER) – Internal
- `INSERT_ACTION_INSTANCE_ID` (NUMBER) – Internal
- `PROCESSED_YN` (VARCHAR2) – Indicates that a Deposit or Cancellation Rule has been processed
- `RATE_DC_SEQ` (NUMBER) – Key of the scheduled cancellation rule for automatic cancellation requests.
- `RULE_CODE` (VARCHAR2) – Rule code used for cancellation schedule.
- `EXCHANGE_RATE_INFO` (VARCHAR2) – Exchange Rate info used for cancelation penalty if Rate code is in a difference currency.
- `MANUAL_YN` (VARCHAR2) – Indicates if this record was created manually.
- `EXTERNAL_ID` (VARCHAR2)
- `FOREIGN_CANCEL_AMOUNT` (NUMBER) – Cancel Amount in Foreign currency if Rate code is in a different currency.

## Synonyms
- opera (weight 4.789999999999991)