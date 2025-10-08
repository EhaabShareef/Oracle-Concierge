# OPERA.ATTRACTION_TEMPLATE

## Columns
- `ATTRACTION_CLASS` (VARCHAR2) – The class of attraction to which this attraction is a member. (IE: Museums, parks, etc)
- `ATTRACTION_TYPE` (VARCHAR2) – Type of attraction
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `DIRECTIONS` (VARCHAR2) – Internal
- `NAME` (VARCHAR2) – The name of this attraction.
- `ADDRESS1` (VARCHAR2) – The first line of street address for this attraction.
- `ADDRESS2` (VARCHAR2) – The second line of street address for this attraction.
- `ADDRESS3` (VARCHAR2) – The third line of street address for this attraction.
- `ADDRESS4` (VARCHAR2) – The fourth line of street address for this attraction.
- `CITY` (VARCHAR2) – The city in which this attraction is located.
- `STATE` (VARCHAR2) – The state in which this attraction is located.
- `ZIP_CODE` (VARCHAR2) – The postal code for the address of this attraction.
- `HOURS_OPERATION` (VARCHAR2) – The hours of operation for this attraction.
- `GENERAL_DIRECTIONS` (VARCHAR2) – The general directions to this attraction.
- `REGION` (VARCHAR2) – The region in which this attraction is located.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `LATLONG_X_POSITION` (NUMBER) – The latitude of this attraction in geo-coded format.
- `LATLONG_Y_POSITION` (NUMBER) – The longitude of this attraction in geo-coded format.
- `COORDINATE_SUPPLIER` (VARCHAR2) – Who supplied the geo-coded coordinates for this attraction.
- `DISTANCE` (NUMBER) – Distance from property
- `DISTANCE_TYPE` (VARCHAR2) – Distance measured in (miles, kilometers, etc.)
- `DRIVING_TIME` (VARCHAR2) – Length of time from property to attraction
- `DIRECTION` (VARCHAR2) – Internal
- `PRICE_RANGE` (VARCHAR2) – Price range of the attraction
- `ORDER_BY` (NUMBER) – Display Sequence.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `WEBSITE` (VARCHAR2) – Identifies the website URL of the transportation provider.
- `ATTRACTION_CODE` (VARCHAR2) **NOT NULL** – The unique identifier for this attraction. The primary key to this table.

## Synonyms
- opera (weight 4.789999999999991)