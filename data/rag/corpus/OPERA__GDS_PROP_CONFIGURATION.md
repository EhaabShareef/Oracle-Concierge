# OPERA.GDS_PROP_CONFIGURATION

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Resort.
- `UNIT_TYPE` (VARCHAR2) – Unit of measure. Values are Mile or KM or Block.
- `YEAR_BUILT` (NUMBER) – Year the resort is built.
- `TAX_ID` (VARCHAR2) – TaxID.
- `HOTELSHORTNAME` (VARCHAR2) – ShortName of the resort.
- `BRANDCODE` (VARCHAR2) – Brand code of the resort.
- `HOTELSEGMENT` (VARCHAR2) – Segment the resort belongs to.
- `HOTELLANGUAGES` (VARCHAR2) – Resort languages.
- `HOTELCATEGORY` (VARCHAR2) – Resort category.
- `HOTELSTATUS` (VARCHAR2) – Resort bookable status: Values are BOOKABLE or NONBOOKABLE.
- `START_DATE` (DATE) – Close season start date
- `END_DATE` (DATE) – Close season end date
- `YEAR_RENOVATED` (NUMBER) – Resort renovation year.
- `INSERT_DATE` (DATE) **NOT NULL** – Insert date.
- `INSERT_USER` (NUMBER) **NOT NULL** – Insert user.
- `UPDATE_DATE` (DATE) **NOT NULL** – Update date.
- `UPDATE_USER` (NUMBER) **NOT NULL** – Update user.
- `TIMEZONE_OFFSET` (VARCHAR2) – TimeZone Offset of the Property. The value should be GMT offset.
- `AMENITY_TYPE` (VARCHAR2) – Amenity Type sent to Pegasus. Should be one of the values:'HOTEL AMENITIES', 'BUSINESS SERVICES', 'MEAL PLANS'
- `INITIAL_UPLOAD_YN` (VARCHAR2) – Flag to indicate if initial upload done.
- `AREA_CODE` (VARCHAR2) – Area code of the property telephone.
- `PHONE_NUMBER` (VARCHAR2) – Property telephone number.
- `COUNTRY_ACCESS_CODE` (VARCHAR2) – Country access code of the resort.
- `HOTELSTATUSCODE` (VARCHAR2) – Resort status code: Values are 1 = Open,3 = PreOpening,5 = Test,6 = Inactive.

## Synonyms
- opera (weight 4.789999999999991)