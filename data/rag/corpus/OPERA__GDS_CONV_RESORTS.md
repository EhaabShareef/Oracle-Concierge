# OPERA.GDS_CONV_RESORTS

## Columns
- `GDS_HOST` (VARCHAR2) **NOT NULL**
- `RESORT` (VARCHAR2) **NOT NULL**
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Channel conversion chain code.
- `GDS_RESORT` (VARCHAR2) **NOT NULL**
- `BEGIN_DATE` (DATE) **NOT NULL**
- `END_DATE` (DATE)
- `INSERT_DATE` (DATE) **NOT NULL**
- `INSERT_USER` (NUMBER) **NOT NULL**
- `UPDATE_DATE` (DATE) **NOT NULL**
- `UPDATE_USER` (NUMBER) **NOT NULL**
- `ACTIVATE_YN` (VARCHAR2)
- `CITY_CODE` (VARCHAR2)
- `RESORT_CHAIN_ID` (VARCHAR2)
- `MAX_ROOM_LIMIT` (NUMBER) – Maximum room limit for the reservation.
- `ADS_ARI_ENABLE` (VARCHAR2) – Ads Ari Enabled.
- `PREVAILING_YN` (VARCHAR2) – Indicator for prevailing rates usability
- `BR_URL` (VARCHAR2) – Destination URL used for sending Booking Request message, used by EQC interface.
- `INITIAL_UPLOAD` (VARCHAR2) – Initial upload for booking limit message for channel.
- `BOOKING_LIMIT` (NUMBER) – Booking Limit used for ADS interface for booking limit upload.
- `DEFAULT_RATE_CODE` (VARCHAR2) – Default rate code to be used to calculate the total revenue.
- `LOW_REV_THRESHOLD1` (NUMBER) – First lower revenue threshold.
- `HIGH_REV_THRESHOLD1` (NUMBER) – First higher revenue threshold.
- `DEFAULT_RATE_CODE1` (VARCHAR2) – First default rate code to be used.
- `LOW_REV_THRESHOLD2` (NUMBER) – Second lower revenue threshold.
- `HIGH_REV_THRESHOLD2` (NUMBER) – Second higher revenue threshold.
- `DEFAULT_RATE_CODE2` (VARCHAR2) – Second default rate code to be used.
- `LOW_REV_THRESHOLD3` (NUMBER) – Third lower revenue threshold.
- `HIGH_REV_THRESHOLD3` (NUMBER) – Third higher revenue threshold.
- `DEFAULT_RATE_CODE3` (VARCHAR2) – Third default rate code to be used.
- `ADD_ON_LICENSE` (VARCHAR2) – Add-on license code associated with this channel property conversion.
- `ASP_CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `AR_URL` (VARCHAR2) – Destination URL used for sending Availibility and Rate update messages, used by EQC interface.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.GDS_CONV_RATE_CODES.GDS_HOST **constraint** OPERA.GDS_CONV_RESORTS.GDS_HOST (confidence 0.9)
- OPERA.GDS_CONV_RATE_CODES.RESORT **constraint** OPERA.GDS_CONV_RESORTS.RESORT (confidence 0.9)
- OPERA.GDS_CONV_ROOM_CATEGORIES.GDS_HOST **constraint** OPERA.GDS_CONV_RESORTS.GDS_HOST (confidence 0.9)
- OPERA.GDS_CONV_ROOM_CATEGORIES.RESORT **constraint** OPERA.GDS_CONV_RESORTS.RESORT (confidence 0.9)
- OPERA.GDS_CONV_RESORTS.GDS_HOST **constraint** OPERA.GDS_HOSTS.GDS_HOST (confidence 0.9)
- OPERA.GDS_CONV_RESORTS.ASP_CHAIN_CODE **constraint** OPERA.GDS_HOSTS.CHAIN_CODE (confidence 0.9)