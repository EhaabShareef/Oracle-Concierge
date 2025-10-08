# OPERA.MARKETING_CITIES_TEMPLATE

## Columns
- `MARKETING_CITY` (VARCHAR2) **NOT NULL** – City name
- `DISTANCE_TYPE` (VARCHAR2) – Type of distance for marketing city
- `DIRECTION` (VARCHAR2) – Directions to this city.
- `DRIVING_TIME` (CHAR) – Driving time to the city
- `INSERT_USER` (NUMBER) – The user that created the record
- `INSERT_DATE` (DATE) – The date the record was created
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `DISTANCE` (NUMBER) – Distance from the property to the city
- `CITY_DESCRIPTION` (VARCHAR2) – City Description.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code.
- `DISPLAY_SEQ` (NUMBER) – Order in which the template marketing cities should be displayed.
- `REGION_CODE` (VARCHAR2) **NOT NULL** – Region of the marketing city

## Synonyms
- opera (weight 4.789999999999991)