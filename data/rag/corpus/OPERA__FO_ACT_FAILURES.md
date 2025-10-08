# OPERA.FO_ACT_FAILURES

## Columns
- `APP_USERNAME` (VARCHAR2) – Application User Name
- `APP_PASSWORD` (VARCHAR2) – Application User's Password
- `RESORT` (VARCHAR2) – Property to which the message belongs
- `EVENT_ID` (VARCHAR2) – Internal Event Id
- `COMMAND` (VARCHAR2) – Activity Code
- `ROOM_NUM` (VARCHAR2) – Room Number
- `LINE_NUM` (VARCHAR2) – Line Number
- `REGISTER` (VARCHAR2) – Resv. Name Id
- `REGISTER2` (VARCHAR2) – Sharer Resv Name Id.
- `RESULT` (VARCHAR2)
- `GUEST_NUM` (VARCHAR2) – Guest Name Id.
- `PARAM1` (VARCHAR2) – Value 1
- `PARAM2` (VARCHAR2) – Value 2
- `PARAM3` (VARCHAR2) – Value 3
- `PARAM7` (VARCHAR2) – Value 7
- `P_STATION` (VARCHAR2) – Workstation
- `LOGIN_NAME` (VARCHAR2)
- `FAILURE_REASON` (VARCHAR2)
- `INSERT_TS` (TIMESTAMP(6)) – systimestamp when the record was inserted.
- `PARAM5` (VARCHAR2) – Value 5
- `PARAM6` (VARCHAR2) – Value 6
- `PARAM4` (VARCHAR2) – Value 4
- `LOGGED_IN_RESORT` (VARCHAR2) – Logged in property when the failure occurred.
- `REQUEUE_RESV_NAME_ID` (NUMBER) – Stores the Reservation Name ID that was being processed when the failure occured.

## Synonyms
- opera (weight 4.789999999999991)