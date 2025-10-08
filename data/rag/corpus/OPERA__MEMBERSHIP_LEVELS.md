# OPERA.MEMBERSHIP_LEVELS

> Setup table

## Columns
- `MEMBERSHIP_TYPE` (VARCHAR2) **NOT NULL** – Membership Type for which this Membership Level is related to.
- `MEMBERSHIP_LEVEL` (VARCHAR2) **NOT NULL** – Membership Level.
- `LABEL` (VARCHAR2) – Used in EIS Module.
- `DESCRIPTION` (VARCHAR2) – Description of the Membership Level.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `MAX_DOWNGRADE_LEVEL` (VARCHAR2) – Used in EIS Module.
- `FULFILLMENT_YN` (VARCHAR2)
- `CARD_VALID_YEARS` (NUMBER) – Number of years card will be valid for this level.
- `NO_OF_TRX` (NUMBER) – Number of transaction(s) for each stay. Value will be 2 in case of double dipping otherwise it will be null or 1.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `DISPLAY_COLOR` (VARCHAR2) – Display Color for this Membership Level.
- `VIP_STATUS` (VARCHAR2) – VIP Status associated with this Membership Level.
- `CHANGES_RESTRICTED_YN` (VARCHAR2) – Indicates whether a change to this level is restricted once a guest attains this level.
- `ROOM_ASSIGNMENT_VALUE` (NUMBER) – Room assignment value.
- `MEMBERSHIP_LEVEL_RANK` (NUMBER) – The sequence of membership levels starting with 1 (The starting level) and increasing to the highest level.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MEMBERSHIP_LEVELS.MEMBERSHIP_TYPE **constraint** OPERA.MEMBERSHIP_TYPES.MEMBERSHIP_TYPE (confidence 0.9)
- OPERA.MEMBERSHIP_LEVELS.CHAIN_CODE **constraint** OPERA.MEMBERSHIP_TYPES.CHAIN_CODE (confidence 0.9)
- OPERA.ENROLLMENT_PAYMENT_METHODS.MEMBERSHIP_TYPE **constraint** OPERA.MEMBERSHIP_LEVELS.MEMBERSHIP_TYPE (confidence 0.9)
- OPERA.ENROLLMENT_PAYMENT_METHODS.MEMBERSHIP_LEVEL **constraint** OPERA.MEMBERSHIP_LEVELS.MEMBERSHIP_LEVEL (confidence 0.9)
- OPERA.ENROLLMENT_PAYMENT_METHODS.CHAIN_CODE **constraint** OPERA.MEMBERSHIP_LEVELS.CHAIN_CODE (confidence 0.9)
- OPERA.MEMBERSHIP_LEVEL_RULES.MEMBERSHIP_TYPE **constraint** OPERA.MEMBERSHIP_LEVELS.MEMBERSHIP_TYPE (confidence 0.9)
- OPERA.MEMBERSHIP_LEVEL_RULES.MEMBERSHIP_LEVEL **constraint** OPERA.MEMBERSHIP_LEVELS.MEMBERSHIP_LEVEL (confidence 0.9)
- OPERA.MEMBERSHIP_LEVEL_RULES.CHAIN_CODE **constraint** OPERA.MEMBERSHIP_LEVELS.CHAIN_CODE (confidence 0.9)