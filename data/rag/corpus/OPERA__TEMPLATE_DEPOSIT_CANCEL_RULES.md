# OPERA.TEMPLATE_DEPOSIT_CANCEL_RULES

## Columns
- `RULE_CODE` (VARCHAR2) **NOT NULL** – Code for DEPOSIT or CANCELLATION Rule.
- `RULE_DESCRIPTION` (VARCHAR2) – Description for DEPOSIT or CANCELLATION Rule.
- `DEP_DAYS_PRIOR_TO_ARRIVAL` (NUMBER) – Number of days prior to arrival before deposit is due.
- `DEP_DAYS_AFTER_BOOKING` (NUMBER) – Number of days deposit is due after booking reservation.
- `DEP_AMOUNT` (NUMBER) – Deposit amount required.
- `DEP_AMOUNT_TYPE` (VARCHAR2)
- `CNCL_DAYS_PRIOR_TO_ARRIVAL` (NUMBER) – Number of days prior to arrival cancellation is allowed.
- `CNCL_BEFORE_TIME` (DATE) – Time alloted before cancel rule applies.
- `CNCL_PENLTY_AMOUNT` (NUMBER) – Amount of penalty if cancellation occurs.
- `CNCL_PNLTY_AMOUNT_TYPE` (VARCHAR2) – Type of penalty amount if cancellation occurs.
- `RESERVATION_TYPE` (VARCHAR2) – Reservation Type Code.
- `ORDER_BY` (NUMBER) – Display Sequence.
- `INACTIVE_DATE` (DATE) – Date the rule was set to inactive.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `RULE_TYPE` (VARCHAR2) **NOT NULL** – Type of rule (DEPOSIT, CANCEL).
- `APPLY_RULE_TO` (VARCHAR2) – For Web Bookings only the deposit amount will be calculated either from room or catering revenue or from both. This column stores either: [ALL], [ROOMS] or [CATERING].

## Synonyms
- opera (weight 4.789999999999991)