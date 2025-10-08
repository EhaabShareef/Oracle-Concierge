# OPERA.RESORT$_MARKETING_CITIES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `MARKETING_CITY` (VARCHAR2) **NOT NULL** – City name
- `REGION_CODE` (VARCHAR2) **NOT NULL** – Region the city is located in
- `DISTANCE` (NUMBER) – Distance from the property to the city
- `DISTANCE_TYPE` (VARCHAR2) – Type of distance (miles, kilometers)
- `DIRECTION` (VARCHAR2) – Directions to the city from the property
- `DRIVING_TIME` (CHAR) – Driving time from the property to the city
- `INSERT_USER` (NUMBER) – The user that created the record
- `INSERT_DATE` (DATE) – The date the record was created
- `CITY_DESCRIPTION` (VARCHAR2) – City Description
- `UPDATE_DATE` (DATE) – The date the record was modified
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `DISPLAY_SEQ` (NUMBER) – Order in which the property specific marketing cities should be displayed.

## Synonyms
- opera (weight 4.789999999999991)