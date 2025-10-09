# OPERA.RESORT_TRANSPORTATION

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `TRANSPORT_CODE` (VARCHAR2) **NOT NULL** – Code of the transportation
- `PHONE` (VARCHAR2) – Phone number to contact the transporation
- `DISTANCE` (NUMBER) – Distance to the transportation
- `DISTANCE_TYPE` (VARCHAR2) – Type of distance to the transportation
- `DESCRIPTION` (VARCHAR2) – Description of the transportation
- `COMMENTS` (VARCHAR2) – Comments for the transportation
- `ORDER_BY` (NUMBER) – Display sequence
- `PRICE_RANGE` (VARCHAR2) – Price range of the transportation
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `WEBSITE` (VARCHAR2) – Identifies the website URL of the transportation provider.
- `SHOW_LAMP_YN` (VARCHAR2) – Indicates whether to show a lamp for reservations with this arrival method.
- `LABEL` (VARCHAR2) – Single Character Identification for Transport to refer from Airport setup.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESORT_TRANSPORTATION_PREFS.RESORT **constraint** OPERA.RESORT_TRANSPORTATION.RESORT (confidence 0.9)
- OPERA.RESORT_TRANSPORTATION_PREFS.TRANSPORT_CODE **constraint** OPERA.RESORT_TRANSPORTATION.TRANSPORT_CODE (confidence 0.9)
- OPERA.RESORT_TRANSPORTATION.RESORT **constraint** OPERA.RESORT.RESORT (confidence 0.9)