# OPERA.RESORT$ACTIVITY_TYPES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `ACTIVITY_TYPE` (VARCHAR2) **NOT NULL** – Activity Type.
- `DESCRIPTION` (VARCHAR2) – Activity Type Description.
- `CENTRAL_YN` (VARCHAR2) – Central Activity Type.
- `ORDER_BY` (NUMBER) – Display Order.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `SURVEY_TEMPLATE_ID` (NUMBER) – Link to a Survey Template associated with this Activity Type.
- `SEND_METHOD` (VARCHAR2) – Default method for sending a Request Type.
- `URL` (VARCHAR2) – URL (universal resource locator) for web-enabled requests.
- `TYPE_CODE` (VARCHAR2) – Indicates the Type code for a request. Will contain 'RQ' for Request Activity Types.
- `REQUEST_ID` (NUMBER) – Reference to a request definition attached to current type.
- `ATTACH_TEMPLATE_ID` (NUMBER) – References a request template attached to current type.
- `ACTIVITY_CLASS` (VARCHAR2) – Activity classes linked to the activity type.
- `MINUTES_BEFORE_ALERT` (NUMBER) – Number of minutes before the activity start time, when the alert will be raised. (Default value)
- `INTERNAL_YN` (VARCHAR2) – Identifies the activity type as local to not get transported via OXI.
- `WEB_PROPOSAL_YN` (VARCHAR2) – Allows the creation of webProposals for this activity type without a Business Block.
- `AUTO_ICAL_YN` (VARCHAR2) – Enable iCalendar functionality for auto generated activities.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `ALERT_ON_CREATION_YN` (VARCHAR2) – This flag indicates if an alert will be generated at the time of activity creation.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.NAME$GOAL.RESORT **constraint** OPERA.RESORT$ACTIVITY_TYPES.RESORT (confidence 0.9)
- OPERA.NAME$GOAL.CHAIN_CODE **constraint** OPERA.RESORT$ACTIVITY_TYPES.CHAIN_CODE (confidence 0.9)
- OPERA.NAME$GOAL.ACT_TYPE **constraint** OPERA.RESORT$ACTIVITY_TYPES.ACTIVITY_TYPE (confidence 0.9)