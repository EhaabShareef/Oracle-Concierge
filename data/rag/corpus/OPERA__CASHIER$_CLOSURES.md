# OPERA.CASHIER$_CLOSURES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `CASHIER_ID` (NUMBER) **NOT NULL** – Cashier ID from cashiers$ table.
- `BUSINESS_DATE` (DATE) – Business Date of cashier closure.
- `OPEN_DATE` (DATE) – Date and time cashier was opened.
- `CLOSE_DATE` (DATE) – Date and time cashier was closed.
- `TO_TRAN_ACTION_ID` (NUMBER) – Action ID from financial_transactions for the last transaction posted by this cashier for this closure.
- `CLOSED_BY` (NUMBER) – User ID who closed the cashier.
- `REPRINTS` (NUMBER) – No of times this cashier closure has been reprinted.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `TOTAL_CASH_RECEIVED` (NUMBER) – Total cash amount received during the shift.
- `TOTAL_CHECK_RECEIVED` (NUMBER) – Total check amount received during the shift.
- `TOTAL_PAIDOUTS` (NUMBER) – Total amount which was given out as paidouts during the shift.
- `ACTUAL_CASH_DROP` (NUMBER) – Actual Cash amount which was dropped during the shift closure.
- `ACTUAL_CHECK_DROP` (NUMBER) – Actual Check amount which was dropped during the shift closure.
- `AUTO_CLOSED_DURING_EOD_YN` (VARCHAR2) – Indicates if the cashier was closed automatically via the EOD.
- `CLOSURE_NO` (NUMBER) **NOT NULL** – Cashier closure number for this cashier_id.
- `CASHIER_SHIFT_DROP_LOCATION` (VARCHAR2) – Cashier Shift drop location used while closing the shift.
- `FROM_TRAN_ACTION_ID` (NUMBER) – Action ID from financial_transactions for the first transaction posted by this cashier for this closure.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.CASHIER$_CLOSURE_DETAILS.RESORT **constraint** OPERA.CASHIER$_CLOSURES.RESORT (confidence 0.9)
- OPERA.CASHIER$_CLOSURE_DETAILS.CASHIER_ID **constraint** OPERA.CASHIER$_CLOSURES.CASHIER_ID (confidence 0.9)
- OPERA.CASHIER$_CLOSURE_DETAILS.CLOSURE_NO **constraint** OPERA.CASHIER$_CLOSURES.CLOSURE_NO (confidence 0.9)