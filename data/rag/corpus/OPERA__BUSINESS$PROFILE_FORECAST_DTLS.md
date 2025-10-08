# OPERA.BUSINESS$PROFILE_FORECAST_DTLS

## Columns
- `PROFILE_ID` (NUMBER) **NOT NULL** – Business Profile ID
- `FORECAST_TYPE` (VARCHAR2) **NOT NULL** – Forecast Type
- `PERIOD` (VARCHAR2) – Forecast Period
- `ROOM_NIGHTS` (NUMBER) – Number of Room Nights
- `ROOM_REVENUE` (NUMBER) – Room Revenue
- `ROOM_AVGRATE` (NUMBER) – Average Room Rate
- `FB_REVENUE` (NUMBER) – F&B Revenue
- `OTHER_REVENUE` (NUMBER) – Other Revenue
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `PERIOD_CODE` (VARCHAR2) **NOT NULL** – Period Code
- `PERIOD_START` (DATE) – Period Start Date
- `PERIOD_END` (DATE) – Period End Date
- `LAPTOP_CHANGE` (NUMBER) – Laptop Change Indicator
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.
- `RESORT` (VARCHAR2) – Property this record belongs to, if empty then it is applies to all properties.
- `FORECAST_SPLIT_MODE` (VARCHAR2) – Specifies the forecast split mode. Possible values are: GROUP, NON-GROUP and blank.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.BUSINESS$PROFILE_FORECAST_DTLS.PROFILE_ID **constraint** OPERA.BUSINESS$PROFILE.PROFILE_ID (confidence 0.9)