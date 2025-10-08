# OPERA.STAGE_PROFILE_MEMBERSHIPS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `RESORT_NAME_ID` (VARCHAR2) **NOT NULL**
- `MEMBERSHIP_TYPE` (VARCHAR2) **NOT NULL**
- `MEMBERSHIP_CARD_NO` (VARCHAR2) **NOT NULL**
- `MEMBERSHIP_LEVEL` (VARCHAR2)
- `MEMBERSHIPCATEGORYCODE` (VARCHAR2)
- `EXPIRATION_DATE` (DATE)
- `JOINED_DATE` (DATE)
- `VALID_YN` (VARCHAR2)
- `ERROR_DESC` (VARCHAR2)
- `RESORT_REGISTERED` (VARCHAR2)
- `ENROLLMENT_CODE` (VARCHAR2) – Enrolled under which enrollment code.
- `NAME_ON_CARD` (VARCHAR2)
- `MEMBERSHIP_STATUS` (VARCHAR2)
- `ORDER_BY` (NUMBER)
- `INACTIVE_DATE` (DATE)
- `POINT_INDICATOR` (VARCHAR2) – Points Indicator Used in the EIS Module.
- `ENROLLMENT_SOURCE` (VARCHAR2) – Source from where the enrollment is done.
- `ENROLLED_AT` (VARCHAR2) – Resort/CRO where enrollment is done.
- `DEVICE_CODE` (VARCHAR2) – Device encoded string
- `DEVICE_DISABLE_DATE` (DATE) – Acts flag to determine if device is disabled or enabled.
- `UPDATE_EXISTING_MEMBERSHIP_YN` (VARCHAR2) – Indicate if existing information for primary membership should be overwritten with incoming information.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.STAGE_PROFILE_MEMBERSHIPS.RESORT **constraint** OPERA.STAGE_PROFILES.RESORT (confidence 0.9)
- OPERA.STAGE_PROFILE_MEMBERSHIPS.RESORT_NAME_ID **constraint** OPERA.STAGE_PROFILES.RESORT_NAME_ID (confidence 0.9)