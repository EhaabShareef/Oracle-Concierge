# OPERA.ALLOTMENT_RESTRICTIONS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that this record belongs to.
- `ALLOTMENT_HEADER_ID` (NUMBER) **NOT NULL** – Foreign Key Link to ALLOTMENT_HEADER table.
- `RATE_CLASS` (VARCHAR2) – Rate Class this Restriction applies to.
- `RATE_TIER` (VARCHAR2) – Rate Tier this Restriction applies to.
- `BEGIN_DATE` (DATE) **NOT NULL** – The starting date for this restriction.
- `END_DATE` (DATE) **NOT NULL** – The end date for this restriction.
- `DAY2` (VARCHAR2) **NOT NULL** – A flag indicating whether or not this restriction should apply on Monday. Y/N.
- `DAY3` (VARCHAR2) **NOT NULL** – A flag indicating whether or not this restriction should apply on Tuesday. Y/N.
- `DAY4` (VARCHAR2) **NOT NULL** – A flag indicating whether or not this restriction should apply on Wednesday. Y/N.
- `DAY5` (VARCHAR2) **NOT NULL** – A flag indicating whether or not this restriction should apply on Thursday. Y/N.
- `DAY6` (VARCHAR2) **NOT NULL** – A flag indicating whether or not this restriction should apply on Friday. Y/N.
- `DAY7` (VARCHAR2) **NOT NULL** – A flag indicating whether or not this restriction should apply on Saturday. Y/N.
- `SEASON_CODE` (VARCHAR2) – Season Code.
- `ROOM_CLASS` (VARCHAR2) – Room Class this Restriction applies to.
- `YIELD_CREATED_YN` (VARCHAR2) – Yield management restriction Y/N.
- `LOS1_YN` (VARCHAR2) – Is it open for LOS 1 night stay? stores Y, N.
- `LOS2_YN` (VARCHAR2) – Is it open for LOS 2 nights stay? stores Y, N.
- `LOS3_YN` (VARCHAR2) – Is it open for LOS 3 nights stay? stores Y, N.
- `LOS4_YN` (VARCHAR2) – Is it open for LOS 4 nights stay? stores Y, N.
- `LOS5_YN` (VARCHAR2) – Is it open for LOS 5 nights stay? stores Y, N.
- `LOS6_YN` (VARCHAR2) – Is it open for LOS 6 nights stay? stores Y, N.
- `LOS7_YN` (VARCHAR2) – Is it open for LOS 7 nights stay? stores Y, N.
- `CLEAR_PREVIOUS_YN` (VARCHAR2)
- `BUSINESS_DATE_APPLIED` (DATE)
- `DAY_SEQ` (NUMBER) **NOT NULL** – Internal ID.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `RESTRICTION_TYPE` (VARCHAR2) **NOT NULL** – The type of this restriction.
- `RATE_CODE` (VARCHAR2) – Rate Code this Restriction applies to.
- `ALLOTMENT_RESTRICTION_ID` (NUMBER) **NOT NULL** – The primary key for this table.
- `ROOM_CATEGORY` (VARCHAR2) – The room category for which this restriction applies.
- `LOS_UNITS` (NUMBER) – The length of stay for this restriction.  Used for Minimum length of stay, soft close, etc.
- `DAY1` (VARCHAR2) **NOT NULL** – A flag indicating whether or not this restriction should apply on Sunday. Y/N.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ALLOTMENT_RESTRICTIONS.RESORT **constraint** OPERA.ALLOTMENT$HEADER.RESORT (confidence 0.9)
- OPERA.ALLOTMENT_RESTRICTIONS.ALLOTMENT_HEADER_ID **constraint** OPERA.ALLOTMENT$HEADER.ALLOTMENT_HEADER_ID (confidence 0.9)
- OPERA.ALLOTMENT_RESTRICTIONS.RESORT **constraint** OPERA.RESORT.RESORT (confidence 0.9)