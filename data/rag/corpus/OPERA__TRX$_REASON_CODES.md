# OPERA.TRX$_REASON_CODES

## Columns
- `ADJUSTMENT_TYPE` (VARCHAR2) – Type of the adjustment. L = Linked Adjustment.  (Not recommended)U = Update Adjustment. (Not recommended)N = No link Adjustment. (Recommended).
- `TRAN_REASON_CODE` (VARCHAR2) **NOT NULL** – Reason Code.
- `TRAN_REASON_DESC` (VARCHAR2) – Description
- `TRAN_CODE_TYPE` (VARCHAR2) **NOT NULL** – Correction type. e.g. ADJ for adjustment, COR for correction, DEL for deletion.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `AMOUNT_PERCENT_FLAG` (VARCHAR2) – Percentage / Amount flag. Allowed values: AMOUNT, PERCENT.
- `AMOUNT_PERCENT_VALUE` (NUMBER) – Amount or Percentage to consider during the adjustment.
- `BIR_GUEST_TYPE` (VARCHAR2) – Stores the the guest type while configuring an adjustment type in PH country mode.

## Synonyms
- opera (weight 4.789999999999991)