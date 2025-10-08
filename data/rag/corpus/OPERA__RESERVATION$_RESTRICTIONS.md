# OPERA.RESERVATION$_RESTRICTIONS

## Columns
- `RESERVATION_RESTRICTION_ID` (NUMBER) **NOT NULL** – The primary key for this table.
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `RATE_CODE` (VARCHAR2) – The rate code for which this restriction applies.
- `ROOM_CATEGORY` (VARCHAR2) – The room category for which this restriction applies.
- `RESTRICTION_TYPE` (VARCHAR2) **NOT NULL** – The type of this restriction
- `LOS_UNITS` (NUMBER) – The length of stay for this restriction.  Used for Minimum length of stay, soft close, etc.
- `BEGIN_DATE` (DATE) **NOT NULL** – The beginning date of this restriction.
- `END_DATE` (DATE) **NOT NULL** – The ending date of this restriction.
- `DAY1` (VARCHAR2) **NOT NULL** – A flag indicating whether or not this restriction should apply on Sunday. Y/N
- `DAY2` (VARCHAR2) **NOT NULL** – A flag indicating whether or not this restriction should apply on Monday. Y/N
- `DAY3` (VARCHAR2) **NOT NULL** – A flag indicating whether or not this restriction should apply on Tuesday. Y/N
- `DAY4` (VARCHAR2) **NOT NULL** – A flag indicating whether or not this restriction should apply on Wednesday. Y/N
- `DAY5` (VARCHAR2) **NOT NULL** – A flag indicating whether or not this restriction should apply on Thursday. Y/N
- `DAY6` (VARCHAR2) **NOT NULL** – A flag indicating whether or not this restriction should apply on Friday. Y/N
- `DAY7` (VARCHAR2) **NOT NULL** – A flag indicating whether or not this restriction should apply on Saturday. Y/N
- `SEASON_CODE` (VARCHAR2) – The Season Code during which the restrictions are valid
- `RATE_CLASS` (VARCHAR2) – The rate class for which this restriction applies.
- `RATE_CATEGORY` (VARCHAR2) – The rate category for which this restriction applies.
- `RATE_TIER` (VARCHAR2) – The rate tier for which this restriction applies
- `ROOM_CLASS` (VARCHAR2) – The room class for which this restriction applies.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `HURDLE_RATE` (NUMBER) – Not used
- `YIELD_CREATED_YN` (VARCHAR2) – Yield managment restriction Y/N
- `LOS1_YN` (VARCHAR2) – Not used
- `LOS2_YN` (VARCHAR2) – Not used
- `LOS3_YN` (VARCHAR2) – Not used
- `LOS4_YN` (VARCHAR2) – Not used
- `LOS5_YN` (VARCHAR2) – Not used
- `LOS6_YN` (VARCHAR2) – Not used
- `LOS7_YN` (VARCHAR2) – Not used
- `ALLOTMENT_HEADER_ID` (NUMBER) – Allotment_header_id
- `CLEAR_PREVIOUS_YN` (VARCHAR2) – Clear the previous restrictions for that date Y/N
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `BUSINESS_DATE_APPLIED` (DATE) – Hotel date the restriction is applied for
- `DAY_SEQ` (NUMBER) **NOT NULL** – Internal id
- `GDS_ON_REQUEST` (VARCHAR2)
- `GDS_HOST` (VARCHAR2)
- `YIELDABILITY` (VARCHAR2) – Stores the condition for a rate code yield status. Possible values: [Y]ieldable, [N]on Yieldable, [S]tay Pattern.
- `TRIGGER_RESTRICTION_TYPE` (VARCHAR2) – not used, only created for view compatibility.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESERVATION$_RESTRICTIONS.RESORT **constraint** OPERA.RESORT.RESORT (confidence 0.9)