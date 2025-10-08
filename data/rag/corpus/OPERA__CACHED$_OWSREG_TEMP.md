# OPERA.CACHED$_OWSREG_TEMP

## Columns
- `CHANNEL_CODE` (VARCHAR2) **NOT NULL** – Channel Source code
- `RESORT` (VARCHAR2) **NOT NULL** – Resort
- `ARRIVAL_DATE` (DATE) **NOT NULL** – Arrival Date
- `NIGHTS` (NUMBER) **NOT NULL**
- `ADULTS` (NUMBER) **NOT NULL** – No of people
- `CHILDREN` (NUMBER) **NOT NULL** – No of children
- `CHILDREN1` (NUMBER) **NOT NULL** – No of children1
- `CHILDREN2` (NUMBER) **NOT NULL** – No of children2
- `CHILDREN3` (NUMBER) **NOT NULL** – No of children3
- `LAST_UPDATE_USER` (NUMBER)
- `LAST_UPDATE_TIME` (TIMESTAMP(6)) – Last update user
- `V1` (VARCHAR2) – Future Use
- `V2` (VARCHAR2) – Future Use
- `N1` (NUMBER) – Future Use
- `D1` (DATE) – Future Use
- `RESULT_SET` (ANYDATASET) – Future Use
- `SEARCH_CODE` (VARCHAR2) **NOT NULL** – Search criteria values used by regional availbility request based on search type
- `SEARCH_TYPE` (VARCHAR2) **NOT NULL** – List of properties form input request
- `PROPERTY_LIST` (VARCHAR2) **NOT NULL**
- `NO_ROOMS` (NUMBER) **NOT NULL** – No of rooms requested
- `MAX_RATE` (NUMBER) **NOT NULL** – Maximum Rate Amount Rate Requested
- `MIN_RATE` (NUMBER) **NOT NULL** – Minimum Rate Amount Rate Requested
- `CURRENCY_CODE` (VARCHAR2) **NOT NULL** – Currency Code
- `RATE_CALC_METHOD` (VARCHAR2) **NOT NULL** – Rate calculation method requested in the request to calculate rates
- `MATCH_QUALIFIER` (VARCHAR2) **NOT NULL** – Match Qualified used for the request
- `RATE_CODE_LIST` (VARCHAR2) **NOT NULL** – RateCodes List requested in the request
- `QUALIFIED_LIST` (VARCHAR2) **NOT NULL** – Qualified Codes requested in the request
- `QUALIFIED_TYPES` (VARCHAR2) **NOT NULL** – Qualified Types requested in the request
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ChainCode requested in the request
- `REGION_CODE` (VARCHAR2) **NOT NULL** – Region Code requested in the request
- `CITY_CODE` (VARCHAR2) **NOT NULL** – City Code requested in the request
- `STATE_CODE` (VARCHAR2) **NOT NULL** – State Code requested in the request
- `COUNTRY_CODE` (VARCHAR2) **NOT NULL** – Country Code requested in the request
- `LANGUAGE_CODE` (VARCHAR2) **NOT NULL** – Language Code requested in the request
- `COMMISSION_CODE` (VARCHAR2) **NOT NULL** – Commission Code requested in the request
- `PRODUCT_TAB` (ANYDATASET) – Dataset stores all product information
- `RATE_PKG_TAX_TAB` (ANYDATASET) – Dataset stores for rates, packages, taxes information
- `DAILY_TAX_TAB` (ANYDATASET) – Dataset stores for package information for each day
- `RETURN_VALUE` (NUMBER) – Return value for the request success or fail
- `PROP_AMT_TAB` (ANYDATASET)
- `AVAIL_ROOM_TYPES` (VARCHAR2) **NOT NULL** – List of available room types
- `RATESTAY_TAB` (ANYDATASET) – Dataset stores all rate room information with price
- `DAILY_PKG_TAB` (ANYDATASET)
- `DAILY_TOT_TAB` (ANYDATASET) – Dataset stores for total including rates,packages,taxes information for each day

## Synonyms
- opera (weight 4.789999999999991)