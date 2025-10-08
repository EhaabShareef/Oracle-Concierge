# OPERA.TEMP_OLD_RDS_DATA

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Who is this payment schedule to be billed?
- `RESV_DEPOSIT_SCHEDULE_ID` (NUMBER) **NOT NULL** – Internal
- `DEPOSIT_AMOUNT` (NUMBER) – The amount of the deposit for this payment schedule
- `DEPOSIT_DUE_DATE` (DATE) – The date this payment schedule is due.
- `PERCENTAGE` (NUMBER) – Percentage of the deposit requested
- `RULE_CODE` (VARCHAR2) – Rule Code used for Deposit or Cancellation Schedule.
- `TYPE` (VARCHAR2) – Type of reservation
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record

## Synonyms
- opera (weight 4.789999999999991)