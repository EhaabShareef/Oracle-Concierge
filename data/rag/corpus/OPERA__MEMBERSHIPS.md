# OPERA.MEMBERSHIPS

> Transaction table.

## Columns
- `MEMBERSHIP_ID` (NUMBER) **NOT NULL** – Primary Key for this table.
- `NAME_ID` (NUMBER) **NOT NULL** – Reference to the name that owns this record.
- `MEMBERSHIP_TYPE` (VARCHAR2) **NOT NULL** – Type of the Membership.
- `MEMBERSHIP_CARD_NO` (VARCHAR2) **NOT NULL** – Membership Card Number.
- `MEMBERSHIP_LEVEL` (VARCHAR2) – Level of this Membership Type.
- `NAME_ON_CARD` (VARCHAR2) **NOT NULL** – Name as appeared on the Membership Card.
- `COMMENTS` (VARCHAR2) – Used by EIS Module.
- `JOINED_DATE` (DATE) – Used by EIS Module.
- `EXPIRATION_DATE` (DATE) – Expiration date of the Card.
- `CREDIT_LIMIT` (NUMBER) – Used in the EIS Module.
- `PRIMARY_AIRLINE_PARTNER` (VARCHAR2) – Used in the EIS Module.
- `POINT_INDICATOR` (VARCHAR2) – Used in the EIS Module.
- `CURRENT_POINTS` (NUMBER) – Used in the EIS Module.
- `MEMBER_INDICATOR` (VARCHAR2) – Used in the EIS Module.
- `MEMBER_SUBTYPE` (VARCHAR2) – Used in the EIS Module.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `INSERT_USER` (NUMBER) – The user that created the record
- `INSERT_DATE` (DATE) – The date the record was created
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `PROCESS_EXPIRATION_DATE` (DATE) – Used in the EIS Module.
- `ENROLLMENT_CODE` (VARCHAR2)
- `GRACE_PERIOD_INDICATOR` (VARCHAR2)
- `MEMBERSHIP_STATUS` (VARCHAR2)
- `TRACK_DATA` (VARCHAR2) – Stores key track information for a universal card that may be different than the membership number.
- `EARNING_PREFERENCE` (VARCHAR2) – Points or miles earning preference.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `ENROLLMENT_SOURCE` (VARCHAR2) – Source from where the enrollment is done.
- `ENROLLED_AT` (VARCHAR2) – Resort/CRO where enrollment is done.
- `RANK_VALUE` (NUMBER) – Current membership ranking value for this profile, possible values: 1-10.
- `DEVICE_CODE` (VARCHAR2) – Encoded string on the device.
- `DEVICE_DISABLE_DATE` (DATE) – Date when device was disabled.
- `PARTNER_MEMBERSHIP_ID` (NUMBER) – Membership ID that accrues Miles.
- `MBRPREF_CHANGED_DATE` (DATE) – Last Date Earning Preference was changed.
- `EXCLUDE_FROM_BATCH` (VARCHAR2) – Flag to determine member actions to include in the fulfillment extract
- `ORDER_BY` (NUMBER) – The display sequence of the membership cards held by this profile, if there are multiple membership cards.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MEMBERSHIPS.PARTNER_MEMBERSHIP_ID **constraint** OPERA.MEMBERSHIPS.MEMBERSHIP_ID (confidence 0.9)
- OPERA.MEMBERSHIP_EXTRACTS.MEMBERSHIP_ID **constraint** OPERA.MEMBERSHIPS.MEMBERSHIP_ID (confidence 0.9)
- OPERA.MEMBERSHIP_HISTORY.MEMBERSHIP_ID **constraint** OPERA.MEMBERSHIPS.MEMBERSHIP_ID (confidence 0.9)
- OPERA.MEMBERSHIPS.MEMBERSHIP_TYPE **constraint** OPERA.MEMBERSHIP_TYPES.MEMBERSHIP_TYPE (confidence 0.9)
- OPERA.MEMBERSHIPS.CHAIN_CODE **constraint** OPERA.MEMBERSHIP_TYPES.CHAIN_CODE (confidence 0.9)
- OPERA.MEMBERSHIPS.NAME_ID **constraint** OPERA.NAME.NAME_ID (confidence 0.9)
- OPERA.RESERVATION_MEMBERSHIPS.PARTNER_MEMBERSHIP_ID **constraint** OPERA.MEMBERSHIPS.MEMBERSHIP_ID (confidence 0.9)