# OPERA.DEPOSIT_CANCEL_RULES

## Columns
- `RATE_DC_SEQ` (NUMBER) **NOT NULL** – Display sequence of the deposit/cancellation rules
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `RATE_SET_ID` (NUMBER) – Internal rate set id
- `RATE_CODE` (VARCHAR2) – Rate code to which the rule applies
- `SEASON_CODE` (VARCHAR2) – Season code the rule applies
- `DEP_DAYS_PRIOR_TO_ARRIVAL` (NUMBER) – Number of days prior to arrival before deposit is due
- `DEP_DAYS_AFTER_BOOKING` (NUMBER) – Number of days deposit is due after booking reservation
- `DEP_AMOUNT` (NUMBER) – Deposit amount required
- `DEP_AMOUNT_TYPE` (VARCHAR2) – Type of deposit amount
- `CNCL_DAYS_PRIOR_TO_ARRIVAL` (NUMBER) – Number of days prior to arrival cancellation is allowed
- `RULE_TYPE` (VARCHAR2) **NOT NULL** – Type of rule (DEPOSIT, CANCEL)
- `BEGIN_DATE` (DATE) – Start date of the deposit cancel rule
- `END_DATE` (DATE) – End date of the deposit cancel rule
- `RULE_CODE` (VARCHAR2) – Code for DEPOSIT or CANCELLATION Rule
- `RULE_DESCRIPTION` (VARCHAR2) – Description for DEPOSIT or CANCELLATION Rule
- `PARENT_RATE_DC_SEQ` (NUMBER) – Refers to Master ID for this child record
- `RESERVATION_TYPE` (VARCHAR2) – Reservation Type Code
- `ORDER_BY` (NUMBER) – Display Sequence
- `INACTIVE_DATE` (DATE) – Date the rule was set to inactive
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `OVERRIDE_YN` (VARCHAR2)
- `CREDIT_RATING` (VARCHAR2) – Credit rating code.
- `PAYMENT_REQUIRED` (VARCHAR2) – Payment Required within Rule Period. (FULL, NONE, PARTIAL)
- `GUARANTEE_CLASS` (VARCHAR2) – Guarantee class for cancel policy. Specifically added for BWI.
- `DAYSOFWEEK` (VARCHAR2) – Day of week values as Y or N applicable for the cancel policies starting Sun to Sat.
- `CNCL_PENLTY_AMOUNT` (NUMBER) – Amount of penalty if cancellation occurs
- `CNCL_PNLTY_AMOUNT_TYPE` (VARCHAR2) – Type of penalty amount if cancellation occurs
- `CNCL_BEFORE_TIME` (DATE) – Time alloted before cancel rule applies
- `ALLOTMENT_HEADER_ID` (NUMBER) – Link to the block the rule applies to. Can be set only if rate_code and reservation_type are null.
- `APPLY_RULE_TO` (VARCHAR2) – For Web Bookings only the deposit amount will be calculated either from room or catering revenue or from both. This column stores either: [ALL], [ROOMS] or [CATERING].

## Synonyms
- opera (weight 4.789999999999991)