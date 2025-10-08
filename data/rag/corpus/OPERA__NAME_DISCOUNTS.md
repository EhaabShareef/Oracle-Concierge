# OPERA.NAME_DISCOUNTS

## Columns
- `DISCOUNT_ID` (NUMBER) **NOT NULL** – Unique identifier.
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the discount belongs to.
- `RATE_CODE` (VARCHAR2) **NOT NULL** – The rate code for which this discount applies.
- `NAME_ID` (NUMBER) **NOT NULL** – The profile for which this discount applies.
- `DISCOUNT_CODE` (VARCHAR2) **NOT NULL** – Discount code.
- `DESCRIPTION` (VARCHAR2) – Discount description.
- `BEGIN_DATE` (DATE) **NOT NULL** – The date this discount becomes valid for use in the system.
- `END_DATE` (DATE) – The date this discount becomes invalid for use in the system.
- `DAY1` (VARCHAR2) – A flag (Y/N) indicating whether or not this discount should apply on first day of week.
- `DAY2` (VARCHAR2) – A flag (Y/N) indicating whether or not this discount should apply on second day of week.
- `DAY3` (VARCHAR2) – A flag (Y/N) indicating whether or not this discount should apply on third day of week.
- `DAY4` (VARCHAR2) – A flag (Y/N) indicating whether or not this discount should apply on fourth day of week.
- `DAY5` (VARCHAR2) – A flag (Y/N) indicating whether or not this discount should apply on fifth day of week.
- `DAY6` (VARCHAR2) – A flag (Y/N) indicating whether or not this discount should apply on sixth day of week.
- `SHOW_SEPARATE_LINE_YN` (VARCHAR2) – A flag (Y/N) indicating whether or not to post the discount as a separate line per transaction code per day in the guest�s bill.
- `ORDER_BY` (NUMBER) – Ordering sequence in which the discounts are displayed.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `DAY7` (VARCHAR2) – A flag (Y/N) indicating whether or not this discount should apply on seventh day of week.

## Synonyms
- opera (weight 4.789999999999991)