# OPERA.RESERVATION_RESTRICTIONS_LOG

## Columns
- `RESERVATION_RESTRICTION_ID` (NUMBER) – The primary key for this table.
- `RESORT` (VARCHAR2) – The property that the record belongs to.
- `RATE_CODE` (VARCHAR2) – The rate code for which this restriction applies.
- `ROOM_CATEGORY` (VARCHAR2) – The room category for which this restriction applies.
- `RESTRICTION_TYPE` (VARCHAR2) – The type of this restriction.
- `LOS_UNITS` (NUMBER) – The length of stay for this restriction.  Used for Minimum length of stay, soft close, etc.
- `BEGIN_DATE` (DATE) – The beginning date of this restriction.
- `END_DATE` (DATE) – The ending date of this restriction.
- `DAY1` (VARCHAR2) – A flag indicating whether or not this restriction should apply on Sunday. Y/N.
- `DAY2` (VARCHAR2) – A flag indicating whether or not this restriction should apply on Monday. Y/N.
- `DAY3` (VARCHAR2) – A flag indicating whether or not this restriction should apply on Tuesday. Y/N.
- `DAY4` (VARCHAR2) – A flag indicating whether or not this restriction should apply on Wednesday. Y/N.
- `DAY5` (VARCHAR2) – A flag indicating whether or not this restriction should apply on Thursday. Y/N.
- `DAY6` (VARCHAR2) – A flag indicating whether or not this restriction should apply on Friday. Y/N.
- `SEASON_CODE` (VARCHAR2) – The Season Code during which the restrictions are valid.
- `RATE_CLASS` (VARCHAR2) – The rate class for which this restriction applies.
- `RATE_CATEGORY` (VARCHAR2) – The rate category for which this restriction applies.
- `RATE_TIER` (VARCHAR2) – The rate tier for which this restriction applies.
- `ROOM_CLASS` (VARCHAR2) – The room class for which this restriction applies.
- `YIELD_CREATED_YN` (VARCHAR2) – Yield managment restriction Y/N.
- `LOS1_YN` (VARCHAR2) – Is it open for LOS 1 night stay? stores Y/ N.
- `LOS2_YN` (VARCHAR2) – Is it open for LOS 2 night stay? stores Y/ N.
- `LOS3_YN` (VARCHAR2) – Is it open for LOS 3 night stay? stores Y/ N.
- `LOS4_YN` (VARCHAR2) – Is it open for LOS 4 night stay? stores Y/ N.
- `LOS5_YN` (VARCHAR2) – Is it open for LOS 5 night stay? stores Y/ N.
- `LOS6_YN` (VARCHAR2) – Is it open for LOS 6 night stay? stores Y/ N.
- `LOS7_YN` (VARCHAR2) – Is it open for LOS 7 night stay? stores Y/ N.
- `ALLOTMENT_HEADER_ID` (NUMBER) – Business block ID.
- `CLEAR_PREVIOUS_YN` (VARCHAR2) – Clear the previous restrictions for that date Y/N.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `INSERT_DATE` (DATE) – The date the record was created.
- `GDS_ON_REQUEST` (VARCHAR2)
- `GDS_HOST` (VARCHAR2)
- `YIELDABILITY` (VARCHAR2) – Stores the condition for a rate code yield status. Possible values: [Y]ieldable, [N]on Yieldable, [S]tay Pattern.
- `TRIGGER_RESTRICTION_TYPE` (VARCHAR2) – Indicates the Restriction Type trggering this log entry.
- `GUID` (RAW) – Unique Row Identifier.
- `DAY7` (VARCHAR2) – A flag indicating whether or not this restriction should apply on Saturday. Y/N.

## Synonyms
- opera (weight 4.789999999999991)