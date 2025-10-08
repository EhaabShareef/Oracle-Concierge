# OPERA.REVENUE$TYPES_TRX

## Columns
- `REV_TYPE_TRX_ID` (NUMBER) **NOT NULL** – Primary Key
- `REV_TYPE` (VARCHAR2) **NOT NULL** – Revenue Type
- `RESORT` (VARCHAR2) **NOT NULL** – Transaction Code Property
- `TRX_CODE` (VARCHAR2) **NOT NULL** – Transaction Code
- `EVENT_TYPE` (VARCHAR2) – Comma delimited list of Event Types.
- `INSERT_DATE` (DATE)
- `INSERT_USER` (NUMBER)
- `UPDATE_DATE` (DATE)
- `UPDATE_USER` (NUMBER)
- `CATERING_ONLY_YN` (VARCHAR2) – Catering only Revenue.
- `SVC_TRX_CODE` (VARCHAR2) – Service Charge Transaction Code
- `SVC_PCT` (NUMBER) – Service Charge Percentage.
- `SVC_CALCULATION_RULE` (VARCHAR2) – Service Charge is calculate [NET] or [GROSS] ?
- `LOCATION` (VARCHAR2) – Comma delimited list of Rooms or Meetingroom types.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.REVENUE$TYPES_TRX.RESORT **constraint** OPERA.TRX$_CODES.RESORT (confidence 0.9)
- OPERA.REVENUE$TYPES_TRX.TRX_CODE **constraint** OPERA.TRX$_CODES.TRX_CODE (confidence 0.9)