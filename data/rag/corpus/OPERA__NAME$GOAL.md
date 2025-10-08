# OPERA.NAME$GOAL

## Columns
- `GOAL_ID` (NUMBER) **NOT NULL** – Primary Key
- `NAME_ID` (NUMBER) – Employee ID
- `GOAL_TYPE` (VARCHAR2) **NOT NULL** – Goal Types
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `ARRIVAL_GOAL_YN` (VARCHAR2) – Arrival Goal if Y
- `PRODUCTION_STARTDATE` (DATE) – Production Period Start
- `PRODUCTION_ENDDATE` (DATE) – Production Period End Date
- `ARRIVAL_STARTDATE` (DATE) – Arrival Period Start
- `ARRIVAL_ENDDATE` (DATE) – Arrival Period End Date
- `MARKET_CODE` (VARCHAR2) – Market Code
- `ROOM_NIGHTS` (NUMBER) – Number of Room Nights per period
- `ROOM_REVENUE` (NUMBER) – Room Revenue per period
- `ROOM_AVG_RATE` (NUMBER) – Average Room Rate per Period
- `CATERING_COVERS` (NUMBER) – Catering Covers per period
- `CATERING_FB_REVENUE` (NUMBER) – Food/Beverage Revenue per period
- `CATERING_AVG_CHECK` (NUMBER) – Average Guestcheck per period
- `CATERING_OTHER_REVENUE` (NUMBER) – Other Revenue per period
- `ACT_TYPE` (VARCHAR2) – Activity Type
- `ACT_NUMBER` (NUMBER) – Number of Activities
- `LAPTOP_CHANGE` (NUMBER) – Laptop change indicator
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `PERIOD_TYPE` (VARCHAR2) – Fiscal or Calendar
- `PERIOD_CODE` (VARCHAR2) – Period Code the Budget belongs to
- `BUDGET_TYPE` (VARCHAR2) – Budget Type: MARKET, TRXCODE, GROUP, empty for Total Type
- `YEAR_ID` (NUMBER) – Period Year ID
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP chain code.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.NAME$GOAL.RESORT **constraint** OPERA.RESORT$ACTIVITY_TYPES.RESORT (confidence 0.9)
- OPERA.NAME$GOAL.CHAIN_CODE **constraint** OPERA.RESORT$ACTIVITY_TYPES.CHAIN_CODE (confidence 0.9)
- OPERA.NAME$GOAL_DETAILS.NGOAL_GOAL_ID **constraint** OPERA.NAME$GOAL.GOAL_ID (confidence 0.9)
- OPERA.NAME$GOAL_REVTYPES.GOAL_ID **constraint** OPERA.NAME$GOAL.GOAL_ID (confidence 0.9)
- OPERA.NAME$GOAL.ACT_TYPE **constraint** OPERA.RESORT$ACTIVITY_TYPES.ACTIVITY_TYPE (confidence 0.9)
- OPERA.NAME$GOAL.NAME_ID **constraint** OPERA.NAME.NAME_ID (confidence 0.9)