# OPERA.UPSELL_RULE

## Columns
- `BEGIN_DATE` (DATE) **NOT NULL** – Minimum arrival date for which the rule is active.
- `UPSELL_RULE_ID` (NUMBER) **NOT NULL** – Internal ID of the upsell rule.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `FROM_ROOM_CATEGORY` (VARCHAR2) – Room Category requested by customer before upsell.
- `TO_ROOM_CATEGORY` (VARCHAR2) – Room Category booked after upsell.
- `INACTIVE_DATE` (DATE) – Date the upsell rule was inactivated.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `FORMULA` (VARCHAR2) – Base of calculation for upsell amount
- `OCCUP_LEVELS_YN` (VARCHAR2) – Indicates whether the rule uses occupancy levels or not.
- `CODE` (VARCHAR2) – Code to identify upsell rule.
- `DESCRIPTION` (VARCHAR2) – Description of the upsell rule.
- `FROM_ROOM_CLASS` (VARCHAR2) – Room Class to upgrade from.
- `TO_ROOM_CLASS` (VARCHAR2) – Room Class to upgrade to.
- `DAYS_IN_ADVANCE` (NUMBER) – Number of days the booking can be made before arrival date.
- `CURRENCY_CODE` (VARCHAR2) – Currency on which flat fees are expressed.
- `TRX_CODE` (VARCHAR2) – Transaction code used to post upsell charges.
- `UPSELL_AMOUNT` (NUMBER) – Amount to upsell. 
- `ROUNDING_RULE` (VARCHAR2) – Rule to utilize for rounding the calculated upsell amount.
- `END_DATE` (DATE) – Maximum arrival date for which the rule is active.
- `RATE_SOURCE_TYPE` (VARCHAR2) – Type of rate source where source can be rate code or rate category.

## Synonyms
- opera (weight 4.789999999999991)