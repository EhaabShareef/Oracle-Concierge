# OPERA.RATE_STRATEGY

## Columns
- `RATE_STRATEGY_ID` (NUMBER) **NOT NULL** – Internal stategy id
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `RATE_CLASS` (VARCHAR2) – Rate class to which strategy is applied
- `RATE_CATEGORY` (VARCHAR2) – Rate category to which strategy is applied
- `RATE_CODE` (VARCHAR2) – Rate code to which strategy is applied
- `ROOM_CLASS` (VARCHAR2) – Room Class to which the restriction applies
- `ROOM_CATEGORY` (VARCHAR2) – The room category for which this record applies
- `CONDITION_TYPE` (VARCHAR2) – Type of condition when the rate stategy is applied
- `CONDITION_VALUE_TYPE` (VARCHAR2) – Internal
- `RESTRICTION_TYPE` (VARCHAR2) – Type of restiction (Open, Close, MLOS)
- `LOS_UNITS` (NUMBER) – Lenth of Stay control, if strategy sets a restriction type having los control.
- `RESTR_START_DATE` (DATE) **NOT NULL** – Start date of the restriction
- `RESTR_END_DATE` (DATE) **NOT NULL** – End date of the restriction
- `DAY1` (VARCHAR2) **NOT NULL** – First day of the week
- `DAY2` (VARCHAR2) **NOT NULL** – Second day of the week
- `DAY3` (VARCHAR2) **NOT NULL** – Third day of the week
- `DAY4` (VARCHAR2) **NOT NULL** – Fourth day of the week
- `DAY5` (VARCHAR2) **NOT NULL** – Fifth day of the week
- `DAY6` (VARCHAR2) **NOT NULL** – Sixth day of the week
- `DAY7` (VARCHAR2) **NOT NULL** – Seventh day of the week
- `CONTROL_START_DATETIME` (DATE) – Control start time for the rate strategy
- `CONTROL_END_DATETIME` (DATE) – Control end time for the rate strategy
- `DAYS_IN_ADVANCE_FROM` (NUMBER) – The number of day in advance from this strategy applies.
- `DAYS_IN_ADVANCE_TO` (NUMBER) – The number of day in advance to this strategy applies.
- `APPLY_SEQUENCE` (NUMBER) – Sequence order for rate strategy application during night audit
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `PHYSICAL` (NUMBER)
- `APPLY_YN` (VARCHAR2)
- `AUTO_COUNTER_CONDITION_YN` (VARCHAR2) – If set to 'Y' then a counter condition action will be performed automatically.
- `INCLUDE_OVERBOOKING_YN` (VARCHAR2) – Indicates if overbooking levels should be considered in the rate strategy.
- `GDS_HOST` (VARCHAR2) – The channel for which this restriction applies.
- `INCLUDE_OUT_OF_ORDER_YN` (VARCHAR2) – Indicates if Out of Order rooms should be considered in the rate strategy.
- `THRESHOLD_VALUE` (NUMBER) – Threshold value for email notification.
- `CONDITION_VALUE` (NUMBER) – Value of the condition when the rate strategy is applied
- `THRSHOLD_REACHED_EMAIL_SENT_YN` (VARCHAR2) – Indicates whether an email was sent when rate strategy threshold was reached.
- `ORIG_RATE_STRATEGY_ID` (NUMBER) – Stores the original RATE_STRATEGY_ID prior to a migration.
- `OCCUPANCY_BASED_YN` (VARCHAR2) – Indicates if the current rate strategy should control the occupancy based rate code.
- `OCCUPANCY_BASED_AMOUNT` (NUMBER) – Stores the differential amount which will be applied to the occupancy based rate code when this strategy is triggered.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RATE_CODE_STRATEGY.RATE_STRATEGY_ID **constraint** OPERA.RATE_STRATEGY.RATE_STRATEGY_ID (confidence 0.9)