# OPERA.RESORT_ATTRACTION

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `ATTRACTION_CODE` (VARCHAR2) **NOT NULL** – The attraction that is located near this property.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `DIRECTIONS` (VARCHAR2) – The directions to the attraction from the property.
- `DIRECTION` (VARCHAR2) – The compass direction to the attraction from the property (I.E: North, South, etc)
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `ATTRACTION_TYPE` (VARCHAR2) – The type of attraction this is.
- `ATTRACTION_CLASS` (VARCHAR2) – Future use
- `GENERAL_DIRECTIONS` (VARCHAR2) – Direction to the attraction from the property
- `CITY` (VARCHAR2) – City of the attraction
- `STATE` (VARCHAR2) – State of the attraction
- `ZIP_CODE` (VARCHAR2) – Zip code of the attraction
- `HOURS_OPERATION` (VARCHAR2) – Hours of operation for the attraction
- `REGION` (VARCHAR2) – Region of the attraction
- `LATLONG_X_POSITION` (NUMBER) – Latitude of the attraction
- `LATLONG_Y_POSITION` (NUMBER) – Longitude of the attraction
- `COORDINATE_SUPPLIER` (VARCHAR2) – Future use
- `NAME` (VARCHAR2) – Name of the attraction
- `ADDRESS1` (VARCHAR2) – Address line 1 of the attraction
- `ADDRESS2` (VARCHAR2) – Address line 2 of the attraction
- `ADDRESS3` (VARCHAR2) – Address line 3 of the attraction
- `ADDRESS4` (VARCHAR2) – Address line 4 of the attraction
- `PRICE_RANGE` (VARCHAR2) – Price range of the attraction
- `ORDER_BY` (NUMBER) – Display Sequence.
- `DRIVING_TIME` (VARCHAR2) – The driving time from the property to the attraction
- `DISTANCE` (NUMBER) – The distance to the attraction from the property
- `WEBSITE` (VARCHAR2) – Identifies the website URL of the transportation provider.
- `DISTANCE_TYPE` (VARCHAR2) – The distance unit of measure. (I.E: Miles, Kilometers, etc)

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESORT_ATTRACTION.RESORT **constraint** OPERA.RESORT.RESORT (confidence 0.9)